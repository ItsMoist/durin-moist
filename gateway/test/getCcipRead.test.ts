import { describe, expect, test } from 'bun:test'
import {
  decodeAbiParameters,
  encodeFunctionData,
  isAddressEqual,
  keccak256,
  parseAbiParameters,
  recoverAddress,
  toHex,
} from 'viem'
import { privateKeyToAccount } from 'viem/accounts'

import { getCcipRead } from '../src/handlers/getCcipRead'
import { resolverAbi } from '../src/ccip-read/utils'
import type { Env } from '../src/env'

const signerPrivateKey =
  '0x59c6995e998f97a5a0044976f0945389dc9e86dae88c7a8412f4603b6b78690d'
const sender = '0x1111111111111111111111111111111111111111'
const registry = '0x2222222222222222222222222222222222222222'
const dnsName = '0x05616c696365076578616d706c650365746800'
const recordCall = encodeFunctionData({
  abi: resolverAbi,
  functionName: 'text',
  args: [
    '0xb3d4f2c6e5d9343ab0367f5f2291e6d1f51b76a8f159d251b8bd59cd60360a93',
    'url',
  ],
})
const stuffedCall = encodeFunctionData({
  abi: resolverAbi,
  functionName: 'stuffedResolveCall',
  args: [dnsName, recordCall, 8453n, registry],
})
const env: Env = {
  DRPC_API_KEY: 'unused-in-unit-test',
  SIGNER_PRIVATE_KEY: signerPrivateKey,
}

function request(params: Record<string, string>) {
  return {
    param: () => params,
  } as never
}

describe('getCcipRead', () => {
  test('rejects malformed CCIP-read parameters', async () => {
    const response = await getCcipRead(
      request({ sender: 'not-an-address', data: 'not-hex' }),
      env
    )

    expect(response.status).toBe(400)
  })

  test('decodes the request, queries L2, and signs a verifiable response', async () => {
    const l2Result = toHex('https://alice.example')
    let capturedArgs: unknown

    const response = await getCcipRead(
      request({ sender, data: stuffedCall }),
      env,
      async (args) => {
        capturedArgs = args
        return l2Result
      }
    )

    expect(response.status).toBe(200)
    expect(capturedArgs).toMatchObject({
      dnsEncodedName: dnsName,
      encodedResolveCall: recordCall,
      targetChainId: 8453n,
      targetRegistryAddress: registry,
    })

    const body = (await response.json()) as { data: `0x${string}` }
    const [result, expires, signature] = decodeAbiParameters(
      parseAbiParameters('bytes result, uint64 expires, bytes signature'),
      body.data
    )
    const messageHash = keccak256(
      new Uint8Array([
        ...new Uint8Array([0x19, 0x00]),
        ...hexBytes(sender),
        ...uint64Bytes(expires),
        ...hexBytes(keccak256(stuffedCall)),
        ...hexBytes(keccak256(result)),
      ])
    )
    const recovered = await recoverAddress({
      hash: messageHash,
      signature,
    })

    expect(result).toBe(l2Result)
    expect(expires).toBeGreaterThan(BigInt(Math.floor(Date.now() / 1000)))
    expect(
      isAddressEqual(recovered, privateKeyToAccount(signerPrivateKey).address)
    ).toBe(true)
  })
})

function hexBytes(value: `0x${string}`): Uint8Array {
  return Uint8Array.from(Buffer.from(value.slice(2), 'hex'))
}

function uint64Bytes(value: bigint): Uint8Array {
  const bytes = new Uint8Array(8)
  new DataView(bytes.buffer).setBigUint64(0, value)
  return bytes
}
