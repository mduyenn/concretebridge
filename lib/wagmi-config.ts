'use client'

import { http, createConfig } from 'wagmi'
import { base, mainnet, arbitrum, optimism, baseSepolia, optimismSepolia, arbitrumSepolia } from 'wagmi/chains'
import { connectorsForWallets } from '@rainbow-me/rainbowkit'
import {
  metaMaskWallet,
  coinbaseWallet,
  walletConnectWallet,
  rabbyWallet,
} from '@rainbow-me/rainbowkit/wallets'

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Recommended',
      wallets: [metaMaskWallet, rabbyWallet, coinbaseWallet, walletConnectWallet],
    },
  ],
  {
    appName: 'Concrete Bridge',
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo',
  }
)

export const config = createConfig({
  connectors,
  chains: [base, mainnet, arbitrum, optimism, baseSepolia, optimismSepolia, arbitrumSepolia],
  transports: {
    [base.id]: http(),
    [mainnet.id]: http(),
    [arbitrum.id]: http(),
    [optimism.id]: http(),
    [baseSepolia.id]: http(),
    [optimismSepolia.id]: http(),
    [arbitrumSepolia.id]: http(),
  },
  ssr: true,
})
