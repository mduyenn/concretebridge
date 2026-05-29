'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft, 
  ArrowLeftRight, 
  ExternalLink, 
  Shield, 
  TrendingUp,
  Clock,
  AlertTriangle,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ChainBadge } from '@/components/chain-icon'
import { PulseIndicator } from '@/components/ui/animated'
import { MOCK_VAULTS, MOCK_ACTIVITY, formatCurrency, shortenTxHash } from '@/lib/mock-data'
import { format } from 'date-fns'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'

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

// Mock yield history data
const yieldHistory = [
  { date: 'Jan', yield: 150 },
  { date: 'Feb', yield: 320 },
  { date: 'Mar', yield: 480 },
  { date: 'Apr', yield: 720 },
  { date: 'May', yield: 890 },
  { date: 'Jun', yield: 1234 },
]

export default function PositionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const vault = MOCK_VAULTS.find(v => v.id === id) || MOCK_VAULTS[0]
  const relatedActivity = MOCK_ACTIVITY.filter(a => 
    'vault' in a && a.vault?.id === vault.id
  ).slice(0, 3)

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Back Button */}
      <motion.div variants={itemVariants}>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/app/positions">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Positions
          </Link>
        </Button>
      </motion.div>

      {/* Position Header */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-3xl">
            {vault.icon}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{vault.name}</h1>
            <div className="flex items-center gap-3 mt-1">
              <ChainBadge chain={vault.chain} size="sm" />
              <Badge variant="secondary">{vault.symbol}</Badge>
              <div className="flex items-center gap-1">
                <PulseIndicator status={vault.status === 'active' ? 'active' : 'pending'} />
                <span className="text-sm capitalize">{vault.status}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              View on Explorer
            </a>
          </Button>
          <Button asChild>
            <Link href="/app/bridge">
              <ArrowLeftRight className="h-4 w-4 mr-2" />
              Bridge Position
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Position Value</p>
            <p className="text-2xl font-bold">{formatCurrency(vault.positionValue)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">APY</p>
            <p className="text-2xl font-bold text-emerald-500">{vault.apy}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Yield Accrued</p>
            <p className="text-2xl font-bold text-emerald-500">+{formatCurrency(vault.yieldAccrued)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Health Factor</p>
            <div className="flex items-center gap-2">
              <Progress value={vault.health} className="h-2 flex-1" />
              <span className="text-lg font-bold">{vault.health}%</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content Grid */}
      <motion.div variants={itemVariants} className="grid lg:grid-cols-3 gap-6">
        {/* NFT Visualization */}
        <Card className="lg:row-span-2">
          <CardHeader>
            <CardTitle>Position NFT</CardTitle>
            <CardDescription>Your vault position representation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
              {/* Animated background */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000" />
              </div>
              
              <div className="relative z-10">
                <div className="text-6xl mb-4">{vault.icon}</div>
                <h3 className="font-bold text-lg">{vault.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">Position #{vault.id.split('-')[1]}</p>
                <div className="p-3 rounded-xl bg-background/80 backdrop-blur-sm">
                  <p className="text-xs text-muted-foreground">Value</p>
                  <p className="text-xl font-bold">{formatCurrency(vault.positionValue)}</p>
                </div>
              </div>
            </div>

            {/* NFT Details */}
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Token ID</span>
                <code className="bg-muted px-2 py-1 rounded text-xs">#00{vault.id.split('-')[1]}</code>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Standard</span>
                <span>ERC-721</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Chain</span>
                <ChainBadge chain={vault.chain} size="sm" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Yield History Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Yield History
            </CardTitle>
            <CardDescription>Cumulative yield earned over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={yieldHistory}>
                  <defs>
                    <linearGradient id="yieldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis 
                    dataKey="date" 
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: 'currentColor' }}
                  />
                  <YAxis 
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: 'currentColor' }}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [formatCurrency(value), 'Yield']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="yield" 
                    stroke="hsl(var(--primary))" 
                    fillOpacity={1}
                    fill="url(#yieldGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Vault Details */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Vault Details</CardTitle>
            <CardDescription>Configuration and allocation details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-sm text-muted-foreground mb-1">Underlying Asset</p>
                <p className="font-medium">{vault.underlying}</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-sm text-muted-foreground mb-1">Strategy</p>
                <p className="font-medium">{vault.strategy}</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-sm text-muted-foreground mb-1">Total Vault TVL</p>
                <p className="font-medium">{formatCurrency(vault.tvl)}</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="text-sm text-muted-foreground mb-1">Your Share</p>
                <p className="font-medium">{((vault.positionValue / vault.tvl) * 100).toFixed(4)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Transaction History */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Transaction History
            </CardTitle>
            <CardDescription>Recent activity for this position</CardDescription>
          </CardHeader>
          <CardContent>
            {relatedActivity.length > 0 ? (
              <div className="space-y-3">
                {relatedActivity.map((activity) => (
                  <div 
                    key={activity.id} 
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <PulseIndicator status={activity.status === 'confirmed' ? 'active' : 'pending'} />
                        <span className="font-medium capitalize">{activity.type}</span>
                      </div>
                      <code className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        {shortenTxHash(activity.txHash)}
                      </code>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(activity.amount)}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(activity.timestamp, 'MMM d, HH:mm')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No transactions yet</p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Actions */}
      <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-4">
        <Button variant="outline" className="h-auto py-4 flex-col gap-2">
          <RefreshCw className="h-5 w-5" />
          <span>Redeem to Source</span>
        </Button>
        <Button variant="outline" className="h-auto py-4 flex-col gap-2">
          <ArrowLeftRight className="h-5 w-5" />
          <span>Unwrap Asset</span>
        </Button>
        <Button variant="outline" className="h-auto py-4 flex-col gap-2 text-destructive hover:text-destructive">
          <AlertTriangle className="h-5 w-5" />
          <span>Emergency Exit</span>
        </Button>
      </motion.div>
    </motion.div>
  )
}
