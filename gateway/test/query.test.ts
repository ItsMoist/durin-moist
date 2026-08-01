import { describe, expect, test } from 'bun:test'

import { handleQuery } from '../src/ccip-read/query'
import type { Env } from '../src/env'

const env: Env = {
  DRPC_API_KEY: 'unused',
  SIGNER_PRIVATE_KEY:
    '0x59c6995e998f97a5a0044976f0945389dc9e86dae88c7a8412f4603b6b78690d',
}

describe('handleQuery', () => {
  test('returns an empty result for an unsupported target chain', async () => {
    const result = await handleQuery({
      dnsEncodedName: '0x05616c696365076578616d706c650365746800',
      encodedResolveCall:
        '0x3b3b57de0000000000000000000000000000000000000000000000000000000000000000',
      targetChainId: 0n,
      targetRegistryAddress: '0x0000000000000000000000000000000000000000',
      env,
    })

    expect(result).toBe('0x')
  })
})
