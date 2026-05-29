'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowRight, 
  ArrowLeftRight, 
  Check, 
  Clock, 
  Loader2,
  Info,
  ChevronDown,
  Zap,
  Shield,
  ExternalLink
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ChainBadge } from '@/components/chain-icon'
import { CHAINS, MOCK_VAULTS, formatCurrency } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const BRIDGE_STEPS = [
  { id: 1, title: 'Approve Position', description: 'Approve vault position for bridging' },
  { id: 2, title: 'Lock Vault NFT', description: 'Lock position in custody contract' },
  { id: 3, title: 'Send Message', description: 'Initiate cross-chain message' },
  { id: 4, title: 'Mint Asset', description: 'Mint wrapped asset on destination' },
  { id: 5, title: 'Complete', description: 'Bridge transaction complete' },
]

export default function BridgePage() {
  const [sourceChain, setSourceChain] = useState(CHAINS[0])
  const [destChain, setDestChain] = useState(CHAINS[1])
  const [selectedVault, setSelectedVault] = useState(MOCK_VAULTS[0])
  const [wrapAsNFT, setWrapAsNFT] = useState(false)
  const [bridging, setBridging] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handleBridge = async () => {
    setBridging(true)
    setCurrentStep(1)

    // Simulate bridge steps
    for (let i = 1; i <= 5; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setCurrentStep(i)
    }

    setBridging(false)
    setShowSuccessModal(true)
  }

  const swapChains = () => {
    const temp = sourceChain
    setSourceChain(destChain)
    setDestChain(temp)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-6"
    >
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold">Bridge Position</h1>
        <p className="text-muted-foreground">Transfer your vault position across chains</p>
      </div>

      {/* Main Bridge Card */}
      <Card className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <CardContent className="relative pt-6 space-y-6">
          {/* Chain Selection */}
          <div className="grid gap-4">
            {/* Source Chain */}
            <div className="space-y-2">
              <Label>Source Chain</Label>
              <Select
                value={sourceChain.id.toString()}
                onValueChange={(v) => setSourceChain(CHAINS.find(c => c.id.toString() === v) || CHAINS[0])}
              >
                <SelectTrigger className="h-14">
                  <SelectValue>
                    <div className="flex items-center gap-3">
                      <div
                        className="h-8 w-8 rounded-full flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: sourceChain.color }}
                      >
                        {sourceChain.name[0]}
                      </div>
                      <span className="font-medium">{sourceChain.name}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {CHAINS.map((chain) => (
                    <SelectItem key={chain.id} value={chain.id.toString()}>
                      <div className="flex items-center gap-3">
                        <div
                          className="h-6 w-6 rounded-full flex items-center justify-center text-white font-bold text-xs"
                          style={{ backgroundColor: chain.color }}
                        >
                          {chain.name[0]}
                        </div>
                        {chain.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-2">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full h-10 w-10 bg-background z-10"
                onClick={swapChains}
              >
                <ArrowLeftRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Destination Chain */}
            <div className="space-y-2">
              <Label>Destination Chain</Label>
              <Select
                value={destChain.id.toString()}
                onValueChange={(v) => setDestChain(CHAINS.find(c => c.id.toString() === v) || CHAINS[1])}
              >
                <SelectTrigger className="h-14">
                  <SelectValue>
                    <div className="flex items-center gap-3">
                      <div
                        className="h-8 w-8 rounded-full flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: destChain.color }}
                      >
                        {destChain.name[0]}
                      </div>
                      <span className="font-medium">{destChain.name}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {CHAINS.filter(c => c.id !== sourceChain.id).map((chain) => (
                    <SelectItem key={chain.id} value={chain.id.toString()}>
                      <div className="flex items-center gap-3">
                        <div
                          className="h-6 w-6 rounded-full flex items-center justify-center text-white font-bold text-xs"
                          style={{ backgroundColor: chain.color }}
                        >
                          {chain.name[0]}
                        </div>
                        {chain.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Vault Selection */}
          <div className="space-y-2">
            <Label>Vault Position</Label>
            <Select
              value={selectedVault.id}
              onValueChange={(v) => setSelectedVault(MOCK_VAULTS.find(vault => vault.id === v) || MOCK_VAULTS[0])}
            >
              <SelectTrigger className="h-auto py-3">
                <SelectValue>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg">
                      {selectedVault.icon}
                    </div>
                    <div className="text-left">
                      <p className="font-medium">{selectedVault.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(selectedVault.positionValue)} · {selectedVault.apy}% APY
                      </p>
                    </div>
                  </div>
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {MOCK_VAULTS.map((vault) => (
                  <SelectItem key={vault.id} value={vault.id}>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        {vault.icon}
                      </div>
                      <div>
                        <p className="font-medium">{vault.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(vault.positionValue)}
                        </p>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Wrap Type Toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div className="space-y-0.5">
              <Label htmlFor="wrap-type">Wrap as NFT</Label>
              <p className="text-sm text-muted-foreground">
                {wrapAsNFT ? 'Position wrapped as ERC-721 NFT' : 'Position wrapped as ERC-20 token'}
              </p>
            </div>
            <Switch
              id="wrap-type"
              checked={wrapAsNFT}
              onCheckedChange={setWrapAsNFT}
            />
          </div>

          {/* Fee Breakdown */}
          <div className="space-y-3 p-4 rounded-xl bg-muted/50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Bridge Fee</span>
              <span>~$2.50</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Gas Estimate</span>
              <span>~$4.20</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Estimated Time</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                2-5 minutes
              </span>
            </div>
            <div className="border-t border-border pt-3 flex items-center justify-between">
              <span className="font-medium">Total Cost</span>
              <span className="font-medium">~$6.70</span>
            </div>
          </div>

          {/* Route Visualization */}
          <div className="p-4 rounded-xl border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="h-8 w-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: sourceChain.color }}
                >
                  {sourceChain.name[0]}
                </div>
                <span className="text-sm">{sourceChain.name}</span>
              </div>
              <div className="flex-1 mx-4 flex items-center">
                <div className="flex-1 h-px bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
                <motion.div
                  animate={{ x: [-20, 20, -20] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight className="h-4 w-4 text-primary mx-2" />
                </motion.div>
                <div className="flex-1 h-px bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{destChain.name}</span>
                <div
                  className="h-8 w-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: destChain.color }}
                >
                  {destChain.name[0]}
                </div>
              </div>
            </div>
          </div>

          {/* Bridge Button */}
          <Button
            className="w-full h-12 text-lg"
            onClick={handleBridge}
            disabled={bridging}
          >
            {bridging ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Bridging...
              </>
            ) : (
              <>
                <ArrowLeftRight className="h-5 w-5 mr-2" />
                Bridge Position
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Bridge Progress */}
      <AnimatePresence>
        {bridging && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Bridge Progress</CardTitle>
                <CardDescription>Your transaction is being processed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {BRIDGE_STEPS.map((step, index) => (
                    <div
                      key={step.id}
                      className={cn(
                        'flex items-center gap-4 p-3 rounded-lg transition-colors',
                        currentStep >= step.id ? 'bg-primary/10' : 'bg-muted/50'
                      )}
                    >
                      <div
                        className={cn(
                          'h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                          currentStep > step.id
                            ? 'bg-emerald-500 text-white'
                            : currentStep === step.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {currentStep > step.id ? (
                          <Check className="h-4 w-4" />
                        ) : currentStep === step.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          step.id
                        )}
                      </div>
                      <div>
                        <p className={cn(
                          'font-medium',
                          currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                        )}>
                          {step.title}
                        </p>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Yield Preserved</p>
                <p className="text-sm text-muted-foreground">
                  Your yield continues to accrue on the original vault position
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-500/5 border-emerald-500/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Shield className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <p className="font-medium">Secure Custody</p>
                <p className="text-sm text-muted-foreground">
                  Original position locked in audited smart contracts
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center">
                <Check className="h-5 w-5 text-white" />
              </div>
              Bridge Complete!
            </DialogTitle>
            <DialogDescription>
              Your vault position has been successfully bridged to {destChain.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-muted/50 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Position</span>
                <span className="font-medium">{selectedVault.name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Value</span>
                <span className="font-medium">{formatCurrency(selectedVault.positionValue)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Destination</span>
                <ChainBadge chain={destChain} size="sm" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 gap-2" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  View Transaction
                </a>
              </Button>
              <Button className="flex-1" onClick={() => setShowSuccessModal(false)}>
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
