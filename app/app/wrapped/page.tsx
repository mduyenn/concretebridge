'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeftRight, ExternalLink, MoreHorizontal, Eye, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChainBadge } from '@/components/chain-icon'
import { PulseIndicator } from '@/components/ui/animated'
import { MOCK_WRAPPED_ASSETS, formatCurrency } from '@/lib/mock-data'
import { format } from 'date-fns'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function WrappedAssetsPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Wrapped Assets</h1>
          <p className="text-muted-foreground">Your omnichain wrapped vault positions</p>
        </div>
        <Button asChild>
          <Link href="/app/bridge">
            <ArrowLeftRight className="h-4 w-4 mr-2" />
            Bridge New Position
          </Link>
        </Button>
      </motion.div>

      {/* Wrapped Assets Grid */}
      <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6">
        {MOCK_WRAPPED_ASSETS.map((asset) => (
          <Card key={asset.id} className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-xl">
                    {asset.underlyingVault.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{asset.name}</CardTitle>
                    <CardDescription>{asset.symbol}</CardDescription>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem className="gap-2 cursor-pointer">
                      <Eye className="h-4 w-4" />
                      View Position
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2 cursor-pointer">
                      <RefreshCw className="h-4 w-4" />
                      Redeem
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2 cursor-pointer">
                      <ExternalLink className="h-4 w-4" />
                      View on Explorer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Chain Flow */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-2">
                  <ChainBadge chain={asset.sourceChain} size="sm" showName={false} />
                  <span className="text-sm">{asset.sourceChain.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-border" />
                  <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                  <div className="w-8 h-px bg-border" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{asset.destinationChain.name}</span>
                  <ChainBadge chain={asset.destinationChain} size="sm" showName={false} />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">NAV</p>
                  <p className="text-lg font-semibold">{formatCurrency(asset.nav)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">APY</p>
                  <p className="text-lg font-semibold text-emerald-500">{asset.apy}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Yield Accrued</p>
                  <p className="text-lg font-semibold text-emerald-500">+{formatCurrency(asset.yieldAccrued)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bridge Health</p>
                  <div className="flex items-center gap-2">
                    <PulseIndicator status={asset.bridgeHealth >= 95 ? 'active' : 'pending'} />
                    <span className="text-lg font-semibold">{asset.bridgeHealth}%</span>
                  </div>
                </div>
              </div>

              {/* Underlying Vault */}
              <div className="p-3 rounded-lg border border-border">
                <p className="text-xs text-muted-foreground mb-2">Underlying Vault</p>
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-primary/10 flex items-center justify-center text-sm">
                    {asset.underlyingVault.icon}
                  </div>
                  <span className="font-medium">{asset.underlyingVault.name}</span>
                  <Badge variant="secondary" className="ml-auto">
                    {asset.underlyingVault.strategy}
                  </Badge>
                </div>
              </div>

              {/* Created Date */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Created</span>
                <span>{format(asset.createdAt, 'MMM d, yyyy')}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  Transfer
                </Button>
                <Button className="flex-1">
                  Redeem
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Empty State (if no wrapped assets) */}
      {MOCK_WRAPPED_ASSETS.length === 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="py-12 text-center">
              <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <ArrowLeftRight className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No Wrapped Assets</h3>
              <p className="text-muted-foreground mb-4">
                Bridge your vault positions to create wrapped omnichain assets
              </p>
              <Button asChild>
                <Link href="/app/bridge">Bridge Position</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
