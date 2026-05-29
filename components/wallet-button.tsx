'use client'

import { useState } from 'react'
import { useAccount, useDisconnect, useBalance } from 'wagmi'
import { useConnectModal } from '@rainbow-me/rainbowkit'
import { Copy, LogOut, ChevronDown, Wallet, Check, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useDemoMode } from '@/components/providers'
import { MOCK_WALLET, shortenAddress } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

interface WalletButtonProps {
  className?: string
}

export function WalletButton({ className }: WalletButtonProps) {
  const { isDemoMode, setIsDemoMode } = useDemoMode()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const { openConnectModal } = useConnectModal()
  const { data: balance } = useBalance({ address })
  const [copied, setCopied] = useState(false)

  const displayAddress = isDemoMode ? MOCK_WALLET.address : address
  const displayBalance = isDemoMode ? MOCK_WALLET.balance : balance?.formatted
  const isWalletConnected = isDemoMode || isConnected

  const handleCopy = async () => {
    if (displayAddress) {
      await navigator.clipboard.writeText(displayAddress)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDisconnect = () => {
    if (isDemoMode) {
      setIsDemoMode(false)
    } else {
      disconnect()
    }
  }

  if (!isWalletConnected) {
    return (
      <Button
        onClick={openConnectModal}
        className={cn(
          'bg-primary hover:bg-primary/90 text-primary-foreground gap-2',
          className
        )}
      >
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'gap-2 border-border/50 bg-card/50 backdrop-blur-sm',
            className
          )}
        >
          <div className="flex items-center gap-2">
            {isDemoMode && (
              <span className="flex items-center gap-1 text-xs text-amber-500 font-medium">
                <Zap className="h-3 w-3" />
                Demo
              </span>
            )}
            <span className="font-mono text-sm">
              {shortenAddress(displayAddress || '')}
            </span>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-3 py-2">
          <p className="text-xs text-muted-foreground">Balance</p>
          <p className="font-mono font-medium">
            {displayBalance ? `${parseFloat(displayBalance).toFixed(4)} ETH` : '0.0000 ETH'}
          </p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleCopy} className="gap-2 cursor-pointer">
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.div
                key="check"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Check className="h-4 w-4 text-emerald-500" />
              </motion.div>
            ) : (
              <motion.div
                key="copy"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Copy className="h-4 w-4" />
              </motion.div>
            )}
          </AnimatePresence>
          {copied ? 'Copied!' : 'Copy Address'}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleDisconnect}
          className="gap-2 cursor-pointer text-destructive focus:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
