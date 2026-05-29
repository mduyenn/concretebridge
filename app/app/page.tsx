'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight, TrendingUp, Layers, Coins, MessageSquare, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  MOCK_VAULTS, 
  MOCK_ACTIVITY, 
  PROTOCOL_STATS, 
  APY_HISTORY,
  CHAIN_DISTRIBUTION,
  formatCurrency, 
  formatNumber,
  shortenTxHash 
} from '@/lib/mock-data'
import { ChainBadge } from '@/components/chain-icon'
import { PulseIndicator, StaggerContainer, staggerItem } from '@/components/ui/animated'
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Area, AreaChart } from 'recharts'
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

export default function DashboardPage() {
  const totalPositionValue = MOCK_VAULTS.reduce((acc, v) => acc + v.positionValue, 0)
  const totalYieldAccrued = MOCK_VAULTS.reduce((acc, v) => acc + v.yieldAccrued, 0)

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your cross-chain yield positions</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Portfolio Value"
          value={formatCurrency(totalPositionValue)}
          change="+12.5%"
          positive
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <StatCard
          title="Active Positions"
          value={MOCK_VAULTS.length.toString()}
          subtitle="across 4 vaults"
          icon={<Layers className="h-4 w-4" />}
        />
        <StatCard
          title="Yield Earned"
          value={formatCurrency(totalYieldAccrued)}
          change="+8.2%"
          positive
          icon={<Coins className="h-4 w-4" />}
        />
        <StatCard
          title="Cross-chain Assets"
          value="2"
          subtitle="wrapped positions"
          icon={<Activity className="h-4 w-4" />}
        />
        <StatCard
          title="Pending Messages"
          value="1"
          subtitle="bridging in progress"
          icon={<MessageSquare className="h-4 w-4" />}
        />
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid lg:grid-cols-3 gap-6">
        {/* APY Analytics */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>APY Performance</CardTitle>
            <CardDescription>Historical yield rates across your vaults</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={APY_HISTORY}>
                  <defs>
                    <linearGradient id="colorUsdc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#627EEA" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#627EEA" stopOpacity={0}/>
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
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="usdc" 
                    stroke="#3B82F6" 
                    fillOpacity={1}
                    fill="url(#colorUsdc)"
                    name="USDC Vault"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="eth" 
                    stroke="#627EEA" 
                    fillOpacity={1}
                    fill="url(#colorEth)"
                    name="ETH Vault"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Chain Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Chain Exposure</CardTitle>
            <CardDescription>Assets distribution by chain</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CHAIN_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {CHAIN_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Allocation']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {CHAIN_DISTRIBUTION.map((chain) => (
                <div key={chain.name} className="flex items-center gap-2">
                  <div 
                    className="h-3 w-3 rounded-full" 
                    style={{ backgroundColor: chain.color }}
                  />
                  <span className="text-sm text-muted-foreground">{chain.name}</span>
                  <span className="text-sm font-medium ml-auto">{chain.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Bottom Row */}
      <motion.div variants={itemVariants} className="grid lg:grid-cols-2 gap-6">
        {/* Vault Positions Summary */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Vault Positions</CardTitle>
              <CardDescription>Your active yield positions</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/app/positions">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_VAULTS.slice(0, 3).map((vault) => (
                <div 
                  key={vault.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg">
                      {vault.icon}
                    </div>
                    <div>
                      <p className="font-medium">{vault.name}</p>
                      <div className="flex items-center gap-2">
                        <ChainBadge chain={vault.chain} size="sm" showName={false} />
                        <span className="text-sm text-muted-foreground">{vault.chain.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(vault.positionValue)}</p>
                    <p className="text-sm text-emerald-500">+{vault.apy}% APY</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest transactions and events</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/app/activity">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_ACTIVITY.slice(0, 4).map((activity) => (
                <div 
                  key={activity.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                      activity.type === 'deposit' ? 'bg-emerald-500/10 text-emerald-500' :
                      activity.type === 'bridge' ? 'bg-blue-500/10 text-blue-500' :
                      activity.type === 'mint' ? 'bg-purple-500/10 text-purple-500' :
                      'bg-amber-500/10 text-amber-500'
                    }`}>
                      {activity.type === 'deposit' && <ArrowDownRight className="h-5 w-5" />}
                      {activity.type === 'bridge' && <Activity className="h-5 w-5" />}
                      {activity.type === 'mint' && <Coins className="h-5 w-5" />}
                      {activity.type === 'redeem' && <ArrowUpRight className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-medium capitalize">{activity.type}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(activity.timestamp, 'MMM d, HH:mm')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <PulseIndicator status={activity.status === 'confirmed' ? 'active' : 'pending'} />
                    <span className="text-sm capitalize">{activity.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}

interface StatCardProps {
  title: string
  value: string
  change?: string
  subtitle?: string
  positive?: boolean
  icon: React.ReactNode
}

function StatCard({ title, value, change, subtitle, positive, icon }: StatCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">{title}</span>
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            {icon}
          </div>
        </div>
        <p className="text-2xl font-bold">{value}</p>
        {change && (
          <p className={`text-sm ${positive ? 'text-emerald-500' : 'text-red-500'}`}>
            {change} from last month
          </p>
        )}
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  )
}
