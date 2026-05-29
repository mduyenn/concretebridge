'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { 
  PROTOCOL_STATS, 
  CHAIN_DISTRIBUTION, 
  BRIDGE_VOLUME, 
  APY_HISTORY,
  MOCK_VAULTS,
  formatCurrency 
} from '@/lib/mock-data'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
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

export default function AnalyticsPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">Protocol metrics and performance data</p>
      </motion.div>

      {/* Protocol Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Protocol TVL"
          value={formatCurrency(PROTOCOL_STATS.tvl)}
          change="+15.2%"
          positive
        />
        <StatCard
          title="Total Bridged"
          value={formatCurrency(PROTOCOL_STATS.totalBridged)}
          change="+8.7%"
          positive
        />
        <StatCard
          title="Active Positions"
          value={PROTOCOL_STATS.activePositions.toLocaleString()}
          change="+12.3%"
          positive
        />
        <StatCard
          title="Supported Chains"
          value={PROTOCOL_STATS.supportedChains.toString()}
          subtitle="networks"
        />
      </motion.div>

      {/* Charts Row 1 */}
      <motion.div variants={itemVariants} className="grid lg:grid-cols-2 gap-6">
        {/* Bridge Volume */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Bridge Volume
            </CardTitle>
            <CardDescription>Weekly bridge transaction volume</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={BRIDGE_VOLUME}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis 
                    dataKey="date" 
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: 'currentColor' }}
                  />
                  <YAxis 
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: 'currentColor' }}
                    tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [formatCurrency(value), 'Volume']}
                  />
                  <Bar 
                    dataKey="volume" 
                    fill="hsl(var(--primary))" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Chain Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5" />
              Chain Distribution
            </CardTitle>
            <CardDescription>TVL distribution across chains</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CHAIN_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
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
                    formatter={(value: number) => [`${value}%`, 'Share']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {CHAIN_DISTRIBUTION.map((chain) => (
                <div key={chain.name} className="flex items-center gap-2">
                  <div 
                    className="h-3 w-3 rounded-full shrink-0" 
                    style={{ backgroundColor: chain.color }}
                  />
                  <span className="text-sm text-muted-foreground truncate">{chain.name}</span>
                  <span className="text-sm font-medium ml-auto">{chain.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* APY Comparison Chart */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              APY Comparison
            </CardTitle>
            <CardDescription>Historical APY performance across vaults</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={APY_HISTORY}>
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
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="usdc" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6' }}
                    name="USDC Vault"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="eth" 
                    stroke="#627EEA" 
                    strokeWidth={2}
                    dot={{ fill: '#627EEA' }}
                    name="ETH Vault"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="btc" 
                    stroke="#F7931A" 
                    strokeWidth={2}
                    dot={{ fill: '#F7931A' }}
                    name="BTC Vault"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="pendle" 
                    stroke="#8B5CF6" 
                    strokeWidth={2}
                    dot={{ fill: '#8B5CF6' }}
                    name="Pendle Vault"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Top Vaults */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Top Vaults by TVL</CardTitle>
            <CardDescription>Highest value locked vaults in the protocol</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_VAULTS.sort((a, b) => b.tvl - a.tvl).map((vault, index) => (
                <div 
                  key={vault.id} 
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                >
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg font-bold">
                    #{index + 1}
                  </div>
                  <div className="flex items-center gap-3 flex-1">
                    <div className="h-10 w-10 rounded-xl bg-card flex items-center justify-center text-lg">
                      {vault.icon}
                    </div>
                    <div>
                      <p className="font-medium">{vault.name}</p>
                      <p className="text-sm text-muted-foreground">{vault.strategy}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(vault.tvl)}</p>
                    <p className="text-sm text-emerald-500">{vault.apy}% APY</p>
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
}

function StatCard({ title, value, change, subtitle, positive }: StatCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        {change && (
          <div className={`flex items-center gap-1 text-sm ${positive ? 'text-emerald-500' : 'text-red-500'}`}>
            {positive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            {change}
          </div>
        )}
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  )
}
