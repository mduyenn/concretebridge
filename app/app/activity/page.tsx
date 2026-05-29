'use client'

import { motion } from 'framer-motion'
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity as ActivityIcon, 
  Coins, 
  ArrowLeftRight,
  ExternalLink,
  Filter,
  Search
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ChainBadge } from '@/components/chain-icon'
import { PulseIndicator } from '@/components/ui/animated'
import { MOCK_ACTIVITY, formatCurrency, shortenTxHash } from '@/lib/mock-data'
import { format, formatDistanceToNow } from 'date-fns'
import { useState } from 'react'
import { cn } from '@/lib/utils'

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

const activityTypes = [
  { value: 'all', label: 'All' },
  { value: 'deposit', label: 'Deposits' },
  { value: 'bridge', label: 'Bridges' },
  { value: 'mint', label: 'Mints' },
  { value: 'redeem', label: 'Redeems' },
]

export default function ActivityPage() {
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredActivity = MOCK_ACTIVITY.filter(activity => {
    if (filter !== 'all' && activity.type !== filter) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        activity.txHash.toLowerCase().includes(query) ||
        activity.type.toLowerCase().includes(query)
      )
    }
    return true
  })

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">Activity</h1>
        <p className="text-muted-foreground">Track your transactions and events</p>
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by transaction hash..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {activityTypes.map((type) => (
            <Button
              key={type.value}
              variant={filter === type.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(type.value)}
              className="whitespace-nowrap"
            >
              {type.label}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Activity Timeline */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {filteredActivity.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={cn(
                      'h-10 w-10 rounded-xl flex items-center justify-center shrink-0',
                      activity.type === 'deposit' && 'bg-emerald-500/10 text-emerald-500',
                      activity.type === 'bridge' && 'bg-blue-500/10 text-blue-500',
                      activity.type === 'mint' && 'bg-purple-500/10 text-purple-500',
                      activity.type === 'redeem' && 'bg-amber-500/10 text-amber-500',
                    )}>
                      {activity.type === 'deposit' && <ArrowDownRight className="h-5 w-5" />}
                      {activity.type === 'bridge' && <ArrowLeftRight className="h-5 w-5" />}
                      {activity.type === 'mint' && <Coins className="h-5 w-5" />}
                      {activity.type === 'redeem' && <ArrowUpRight className="h-5 w-5" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-medium capitalize">{activity.type}</p>
                          <p className="text-sm text-muted-foreground">
                            {activity.type === 'bridge' && 'sourceChain' in activity && 'destChain' in activity ? (
                              <span className="flex items-center gap-2">
                                <ChainBadge chain={activity.sourceChain} size="sm" showName={false} />
                                <span>{activity.sourceChain.name}</span>
                                <ArrowLeftRight className="h-3 w-3" />
                                <span>{activity.destChain.name}</span>
                                <ChainBadge chain={activity.destChain} size="sm" showName={false} />
                              </span>
                            ) : 'chain' in activity ? (
                              <span className="flex items-center gap-2">
                                <ChainBadge chain={activity.chain} size="sm" showName={false} />
                                {activity.chain.name}
                              </span>
                            ) : null}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-medium">{formatCurrency(activity.amount)}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                          </p>
                        </div>
                      </div>

                      {/* Transaction Details */}
                      <div className="mt-3 flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2">
                          <PulseIndicator 
                            status={activity.status === 'confirmed' ? 'active' : 'pending'} 
                          />
                          <Badge 
                            variant={activity.status === 'confirmed' ? 'default' : 'secondary'}
                            className="capitalize"
                          >
                            {activity.status}
                          </Badge>
                        </div>
                        <code className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                          {shortenTxHash(activity.txHash)}
                        </code>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-auto p-0 text-muted-foreground hover:text-foreground"
                        >
                          <ExternalLink className="h-3 w-3 mr-1" />
                          View on Explorer
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Empty State */}
      {filteredActivity.length === 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="py-12 text-center">
              <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <ActivityIcon className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No Activity Found</h3>
              <p className="text-muted-foreground">
                {searchQuery ? 'No transactions match your search' : 'No transactions yet'}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Summary Stats */}
      <motion.div variants={itemVariants} className="grid sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Deposits</p>
            <p className="text-2xl font-bold">{MOCK_ACTIVITY.filter(a => a.type === 'deposit').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Bridge Transactions</p>
            <p className="text-2xl font-bold">{MOCK_ACTIVITY.filter(a => a.type === 'bridge').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Assets Minted</p>
            <p className="text-2xl font-bold">{MOCK_ACTIVITY.filter(a => a.type === 'mint').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Redemptions</p>
            <p className="text-2xl font-bold">{MOCK_ACTIVITY.filter(a => a.type === 'redeem').length}</p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
