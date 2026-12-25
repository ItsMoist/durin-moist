import { describe, expect, test } from 'bun:test'
import { namehash } from 'viem/ens'

import { MOISTLY_CUSTOM_CHAINS, MOISTLY_ENS_CONFIG } from '../src/config/ens'

describe('MOISTLY_ENS_CONFIG', () => {
  test('pins verified namehashes for itsmoist.eth hierarchy', () => {
    for (const entry of Object.values(MOISTLY_ENS_CONFIG.names)) {
      expect(namehash(entry.name)).toBe(entry.node)
    }
  })

  test('tracks 2-of-2 Safe as wetmoist.wet.itsmoist.eth NameWrapper owner', () => {
    expect(MOISTLY_ENS_CONFIG.names.wetmoist.wrapperOwner).toBe(
      MOISTLY_ENS_CONFIG.safe.address
    )
    expect(MOISTLY_ENS_CONFIG.safe.threshold).toBe(2)
    expect(MOISTLY_ENS_CONFIG.safe.owners).toHaveLength(2)
  })

  test('includes Arc, HyperEVM, and Robinhood custom mainnet chains', () => {
    expect(MOISTLY_CUSTOM_CHAINS.map((c) => c.id)).toEqual([5042, 999, 4663])
  })
})
