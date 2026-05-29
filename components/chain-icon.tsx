'use client'

import { cn } from '@/lib/utils'

interface ChainIconProps {
  chain: 'base' | 'ethereum' | 'arbitrum' | 'optimism'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const chainColors = {
  base: '#0052FF',
  ethereum: '#627EEA',
  arbitrum: '#12AAFF',
  optimism: '#FF0420',
}

const sizes = {
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
}

export function ChainIcon({ chain, size = 'md', className }: ChainIconProps) {
  const color = chainColors[chain]
  const sizeClass = sizes[size]

  return (
    <div
      className={cn(
        sizeClass,
        'rounded-full flex items-center justify-center text-white font-bold text-xs',
        className
      )}
      style={{ backgroundColor: color }}
    >
      {chain === 'base' && (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3/5 h-3/5">
          <circle cx="12" cy="12" r="10" fill="currentColor" />
        </svg>
      )}
      {chain === 'ethereum' && (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3/5 h-3/5">
          <path d="M12 2L4 12l8 4 8-4-8-10zM12 22l-8-6 8 4 8-4-8 6z" />
        </svg>
      )}
      {chain === 'arbitrum' && (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3/5 h-3/5">
          <path d="M12 2L2 19h20L12 2z" />
        </svg>
      )}
      {chain === 'optimism' && (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3/5 h-3/5">
          <circle cx="12" cy="12" r="8" fill="currentColor" />
        </svg>
      )}
    </div>
  )
}

interface ChainBadgeProps {
  chain: {
    name: string
    color: string
  }
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showName?: boolean
}

export function ChainBadge({ chain, size = 'md', className, showName = true }: ChainBadgeProps) {
  const sizeClass = sizes[size]

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div
        className={cn(sizeClass, 'rounded-full flex items-center justify-center')}
        style={{ backgroundColor: chain.color }}
      >
        <span className="text-white font-bold text-[8px]">
          {chain.name.slice(0, 1)}
        </span>
      </div>
      {showName && (
        <span className="text-sm font-medium">{chain.name}</span>
      )}
    </div>
  )
}
