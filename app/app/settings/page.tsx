'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Sun, 
  Moon, 
  Monitor, 
  Bell, 
  Shield, 
  Gauge, 
  Wallet,
  Globe,
  Zap,
  Save
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useTheme } from 'next-themes'
import { useDemoMode } from '@/components/providers'
import { CHAINS, TESTNETS } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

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

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { isDemoMode, setIsDemoMode } = useDemoMode()
  const [slippage, setSlippage] = useState([0.5])
  const [notifications, setNotifications] = useState({
    bridgeComplete: true,
    yieldUpdates: true,
    securityAlerts: true,
    priceAlerts: false,
  })
  const [gasOptimization, setGasOptimization] = useState('balanced')

  const handleSave = () => {
    toast.success('Settings saved successfully')
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-3xl mx-auto space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your preferences and configuration</p>
      </motion.div>

      {/* Theme Settings */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="h-5 w-5" />
              Appearance
            </CardTitle>
            <CardDescription>Customize the look and feel of the app</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'light', icon: Sun, label: 'Light' },
                  { value: 'dark', icon: Moon, label: 'Dark' },
                  { value: 'system', icon: Monitor, label: 'System' },
                ].map((option) => (
                  <Button
                    key={option.value}
                    variant={theme === option.value ? 'default' : 'outline'}
                    className="w-full gap-2"
                    onClick={() => setTheme(option.value)}
                  >
                    <option.icon className="h-4 w-4" />
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Demo Mode */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Demo Mode
            </CardTitle>
            <CardDescription>Use simulated data for testing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Demo Testnet Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Simulate wallet connection with mock data
                </p>
              </div>
              <Switch
                checked={isDemoMode}
                onCheckedChange={setIsDemoMode}
              />
            </div>
            {isDemoMode && (
              <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <p className="text-sm text-amber-600 dark:text-amber-400">
                  Demo mode is active. All transactions are simulated.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>Configure your notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: 'bridgeComplete', label: 'Bridge Completions', description: 'Get notified when bridge transactions complete' },
              { key: 'yieldUpdates', label: 'Yield Updates', description: 'Daily updates on your yield earnings' },
              { key: 'securityAlerts', label: 'Security Alerts', description: 'Important security notifications' },
              { key: 'priceAlerts', label: 'Price Alerts', description: 'Alerts for significant price movements' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>{item.label}</Label>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <Switch
                  checked={notifications[item.key as keyof typeof notifications]}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, [item.key]: checked }))
                  }
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Transaction Settings */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="h-5 w-5" />
              Transaction Settings
            </CardTitle>
            <CardDescription>Configure transaction preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Slippage */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Slippage Tolerance</Label>
                <span className="text-sm font-medium">{slippage[0]}%</span>
              </div>
              <Slider
                value={slippage}
                onValueChange={setSlippage}
                max={5}
                min={0.1}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0.1%</span>
                <span>5%</span>
              </div>
            </div>

            {/* Gas Optimization */}
            <div className="space-y-2">
              <Label>Gas Optimization</Label>
              <Select value={gasOptimization} onValueChange={setGasOptimization}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fast">Fast (Higher gas)</SelectItem>
                  <SelectItem value="balanced">Balanced</SelectItem>
                  <SelectItem value="slow">Slow (Lower gas)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* RPC Configuration */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              RPC Configuration
            </CardTitle>
            <CardDescription>Custom RPC endpoints for each chain</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {CHAINS.map((chain) => (
              <div key={chain.id} className="space-y-2">
                <Label className="flex items-center gap-2">
                  <div 
                    className="h-4 w-4 rounded-full" 
                    style={{ backgroundColor: chain.color }}
                  />
                  {chain.name}
                </Label>
                <Input 
                  placeholder={chain.rpcUrl} 
                  defaultValue={chain.rpcUrl}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Security */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security
            </CardTitle>
            <CardDescription>Security and privacy settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Transaction Signing</Label>
                <p className="text-sm text-muted-foreground">
                  Require confirmation for all transactions
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-lock Wallet</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically disconnect after 30 minutes of inactivity
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save Button */}
      <motion.div variants={itemVariants}>
        <Button className="w-full" onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </motion.div>
    </motion.div>
  )
}
