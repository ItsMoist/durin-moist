import { type Address, type Hex, defineChain, zeroAddress } from 'viem'

export const arcMainnet = defineChain({
  id: 5042,
  name: 'Arc',
  nativeCurrency: { name: 'USDC', symbol: 'USDC', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.mainnet.arc.io'] },
  },
})

export const hyperEvm = defineChain({
  id: 999,
  name: 'HyperEVM',
  nativeCurrency: { name: 'HYPE', symbol: 'HYPE', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.hyperliquid.xyz/evm'] },
  },
})

export const robinhoodMainnet = defineChain({
  id: 4663,
  name: 'Robinhood',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.mainnet.chain.robinhood.com'] },
  },
  blockExplorers: {
    default: {
      name: 'Blockscout',
      url: 'https://robinhoodchain.blockscout.com',
    },
  },
})

export const MOISTLY_CUSTOM_CHAINS = [
  arcMainnet,
  hyperEvm,
  robinhoodMainnet,
] as const

export type EnsNameRecord = {
  name: string
  node: Hex
  registryOwner: Address
  wrapperOwner: Address
  resolver: Address
  baseRegistrarOwner?: Address
}

const ENS_GRAVEYARD: Address = '0xDa021A2C1C2F99574D861Ef8c6fA745851BEB7F6'
const ACTIVE_NFT_DELEGATE_SAFE: Address =
  '0x390aFa951EF526bbb36Fb7489Fb2FABB846ebCC8'

export const MOISTLY_ENS_CONFIG = {
  contracts: {
    ensRegistry: '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e' as Address,
    baseRegistrar: '0x57f1887a8BF19b14fC0dF6Fd9B2acc9Af147eA85' as Address,
    nameWrapper: '0xd4416b13d2b3a9abae7acd5d6c2bbdbe25686401' as Address,
    graveyard: ENS_GRAVEYARD,
  },
  safe: {
    label: 'active_nft_delegate_proxy',
    address: ACTIVE_NFT_DELEGATE_SAFE,
    singleton: '0x41675C099F32341bf84BFc5382aF534df5C7461a' as Address,
    threshold: 2,
    owners: [
      '0x1b4C289c4f6e0565f1E432654254485c490679e9' as Address,
      '0x75e732608Bc17B23D01f01728562Ee844196DCC3' as Address,
    ],
  },
  names: {
    root: {
      name: 'itsmoist.eth',
      node: '0x4cd58be5866c1a933b0cff063580b9e6f1a8a8a527c3f75a13c415cc0529a11f',
      registryOwner: ENS_GRAVEYARD,
      baseRegistrarOwner: ENS_GRAVEYARD,
      wrapperOwner: zeroAddress,
      resolver: zeroAddress,
    } satisfies EnsNameRecord,
    wet: {
      name: 'wet.itsmoist.eth',
      node: '0x465dfdc0036a25f4270deadd5bfec9c4672f028e7f8cc62af14f4dd619fd20ca',
      registryOwner: ENS_GRAVEYARD,
      wrapperOwner: zeroAddress,
      resolver: zeroAddress,
    } satisfies EnsNameRecord,
    wetmoist: {
      name: 'wetmoist.wet.itsmoist.eth',
      node: '0xc74be548c902446b4496e08d16067b24261c8d8876894a0881410cb1f64d2bc9',
      registryOwner: ENS_GRAVEYARD,
      wrapperOwner: ACTIVE_NFT_DELEGATE_SAFE,
      resolver: zeroAddress,
    } satisfies EnsNameRecord,
  },
} as const
