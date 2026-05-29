// Mock blockchain data for demo mode
export const MOCK_WALLET = {
  address: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD61',
  ensName: 'concrete.eth',
  balance: '12.4521',
}

export const CHAINS = [
  {
    id: 8453,
    name: 'Base',
    icon: '/chains/base.svg',
    color: '#0052FF',
    rpcUrl: 'https://mainnet.base.org',
  },
  {
    id: 1,
    name: 'Ethereum',
    icon: '/chains/ethereum.svg',
    color: '#627EEA',
    rpcUrl: 'https://eth.llamarpc.com',
  },
  {
    id: 42161,
    name: 'Arbitrum',
    icon: '/chains/arbitrum.svg',
    color: '#12AAFF',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
  },
  {
    id: 10,
    name: 'Optimism',
    icon: '/chains/optimism.svg',
    color: '#FF0420',
    rpcUrl: 'https://mainnet.optimism.io',
  },
] as const

export const TESTNETS = [
  {
    id: 84532,
    name: 'Base Sepolia',
    icon: '/chains/base.svg',
    color: '#0052FF',
  },
  {
    id: 11155420,
    name: 'Optimism Sepolia',
    icon: '/chains/optimism.svg',
    color: '#FF0420',
  },
  {
    id: 421614,
    name: 'Arbitrum Sepolia',
    icon: '/chains/arbitrum.svg',
    color: '#12AAFF',
  },
]

export const MOCK_VAULTS = [
  {
    id: 'vault-1',
    name: 'USDC Yield Vault',
    symbol: 'cvUSDC',
    chain: CHAINS[0],
    apy: 8.45,
    tvl: 45_234_567,
    positionValue: 125_432.56,
    yieldAccrued: 2_341.23,
    health: 98,
    status: 'active' as const,
    icon: '💵',
    underlying: 'USDC',
    strategy: 'Morpho Blue Lending',
  },
  {
    id: 'vault-2',
    name: 'ETH Yield Vault',
    symbol: 'cvETH',
    chain: CHAINS[0],
    apy: 5.23,
    tvl: 123_456_789,
    positionValue: 45_678.90,
    yieldAccrued: 892.45,
    health: 95,
    status: 'active' as const,
    icon: '⟠',
    underlying: 'ETH',
    strategy: 'Eigenlayer Restaking',
  },
  {
    id: 'vault-3',
    name: 'BTC Strategy Vault',
    symbol: 'cvBTC',
    chain: CHAINS[0],
    apy: 4.12,
    tvl: 89_234_123,
    positionValue: 234_567.89,
    yieldAccrued: 5_432.10,
    health: 99,
    status: 'active' as const,
    icon: '₿',
    underlying: 'WBTC',
    strategy: 'Delta Neutral Strategy',
  },
  {
    id: 'vault-4',
    name: 'Pendle Yield Vault',
    symbol: 'cvPENDLE',
    chain: CHAINS[0],
    apy: 18.76,
    tvl: 34_567_890,
    positionValue: 12_345.67,
    yieldAccrued: 1_234.56,
    health: 92,
    status: 'bridging' as const,
    icon: '🔮',
    underlying: 'PENDLE',
    strategy: 'PT/YT Farming',
  },
]

export const MOCK_WRAPPED_ASSETS = [
  {
    id: 'wrapped-1',
    name: 'Wrapped cvUSDC',
    symbol: 'wcvUSDC',
    sourceChain: CHAINS[0],
    destinationChain: CHAINS[1],
    underlyingVault: MOCK_VAULTS[0],
    nav: 125_432.56,
    apy: 8.45,
    yieldAccrued: 234.56,
    bridgeHealth: 100,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'wrapped-2',
    name: 'Wrapped cvETH',
    symbol: 'wcvETH',
    sourceChain: CHAINS[0],
    destinationChain: CHAINS[2],
    underlyingVault: MOCK_VAULTS[1],
    nav: 45_678.90,
    apy: 5.23,
    yieldAccrued: 89.45,
    bridgeHealth: 98,
    createdAt: new Date('2024-02-20'),
  },
]

export const MOCK_ACTIVITY = [
  {
    id: 'tx-1',
    type: 'deposit' as const,
    vault: MOCK_VAULTS[0],
    amount: 50_000,
    chain: CHAINS[0],
    txHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    timestamp: new Date('2024-03-01T10:30:00'),
    status: 'confirmed' as const,
  },
  {
    id: 'tx-2',
    type: 'bridge' as const,
    vault: MOCK_VAULTS[0],
    amount: 25_000,
    sourceChain: CHAINS[0],
    destChain: CHAINS[1],
    txHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    timestamp: new Date('2024-03-02T14:15:00'),
    status: 'confirmed' as const,
  },
  {
    id: 'tx-3',
    type: 'mint' as const,
    asset: MOCK_WRAPPED_ASSETS[0],
    amount: 25_000,
    chain: CHAINS[1],
    txHash: '0x7890abcdef1234567890abcdef1234567890abcdef1234567890abcdef123456',
    timestamp: new Date('2024-03-02T14:20:00'),
    status: 'confirmed' as const,
  },
  {
    id: 'tx-4',
    type: 'bridge' as const,
    vault: MOCK_VAULTS[1],
    amount: 15_000,
    sourceChain: CHAINS[0],
    destChain: CHAINS[2],
    txHash: '0xdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abc',
    timestamp: new Date('2024-03-03T09:45:00'),
    status: 'pending' as const,
  },
  {
    id: 'tx-5',
    type: 'redeem' as const,
    asset: MOCK_WRAPPED_ASSETS[1],
    amount: 5_000,
    chain: CHAINS[2],
    txHash: '0x567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234',
    timestamp: new Date('2024-03-04T16:00:00'),
    status: 'confirmed' as const,
  },
]

export const PROTOCOL_STATS = {
  tvl: 254_678_901,
  totalBridged: 89_234_567,
  totalYieldEarned: 12_345_678,
  activePositions: 4_523,
  supportedChains: 4,
  totalVaults: 12,
}

export const APY_HISTORY = [
  { date: 'Jan', usdc: 7.2, eth: 4.8, btc: 3.9, pendle: 15.2 },
  { date: 'Feb', usdc: 7.8, eth: 5.1, btc: 4.0, pendle: 16.8 },
  { date: 'Mar', usdc: 8.1, eth: 5.0, btc: 4.1, pendle: 17.5 },
  { date: 'Apr', usdc: 8.4, eth: 5.2, btc: 4.0, pendle: 18.2 },
  { date: 'May', usdc: 8.2, eth: 5.1, btc: 4.2, pendle: 18.0 },
  { date: 'Jun', usdc: 8.5, eth: 5.2, btc: 4.1, pendle: 18.8 },
]

export const CHAIN_DISTRIBUTION = [
  { name: 'Base', value: 45, color: '#0052FF' },
  { name: 'Ethereum', value: 30, color: '#627EEA' },
  { name: 'Arbitrum', value: 15, color: '#12AAFF' },
  { name: 'Optimism', value: 10, color: '#FF0420' },
]

export const BRIDGE_VOLUME = [
  { date: 'Week 1', volume: 12_345_678 },
  { date: 'Week 2', volume: 15_678_901 },
  { date: 'Week 3', volume: 18_234_567 },
  { date: 'Week 4', volume: 22_456_789 },
  { date: 'Week 5', volume: 19_876_543 },
  { date: 'Week 6', volume: 25_123_456 },
]

export function formatCurrency(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(2)}K`
  }
  return `$${value.toFixed(2)}`
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}

export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function shortenTxHash(hash: string): string {
  return `${hash.slice(0, 10)}...${hash.slice(-8)}`
}
