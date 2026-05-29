'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap, Globe, Lock, ChevronRight, ExternalLink, Twitter, MessageCircle, FileText, Github, Check, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { WalletButton } from '@/components/wallet-button'
import { GradientText, FloatingElement, StaggerContainer, staggerItem } from '@/components/ui/animated'
import { PROTOCOL_STATS, CHAINS, formatCurrency, formatNumber } from '@/lib/mock-data'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-3">
                <div className="relative h-8 w-8">
                  <img 
                    src="https://docs.concrete.xyz/img/concrete-mark.png" 
                    alt="Concrete" 
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <span className="font-semibold text-lg">Concrete Bridge</span>
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Features
                </Link>
                <Link href="#architecture" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Architecture
                </Link>
                <Link href="#security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Security
                </Link>
                <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  FAQ
                </Link>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <WalletButton />
              <Button asChild>
                <Link href="/app">
                  Launch App
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-4">
              <Link href="#features" className="block text-sm py-2" onClick={() => setMobileMenuOpen(false)}>Features</Link>
              <Link href="#architecture" className="block text-sm py-2" onClick={() => setMobileMenuOpen(false)}>Architecture</Link>
              <Link href="#security" className="block text-sm py-2" onClick={() => setMobileMenuOpen(false)}>Security</Link>
              <Link href="#faq" className="block text-sm py-2" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
              <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                <ThemeToggle />
                <WalletButton />
              </div>
              <Button asChild className="w-full">
                <Link href="/app">Launch App</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeIn} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Protocol Live on Base
              </span>
            </motion.div>

            <motion.h1
              variants={fadeIn}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              <span className="text-balance">Bridge Yield Positions</span>
              <br />
              <GradientText>Across Chains</GradientText>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground mb-8 text-pretty"
            >
              Lock vault positions on Base and mint omnichain liquidity anywhere. 
              Preserve your yield exposure while accessing cross-chain opportunities.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/app">
                  Launch App
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <a href="https://docs.concrete.xyz" target="_blank" rel="noopener noreferrer">
                  View Documentation
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Bridge Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-20"
          >
            <BridgeVisualization />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Total Value Locked', value: formatCurrency(PROTOCOL_STATS.tvl) },
              { label: 'Assets Bridged', value: formatCurrency(PROTOCOL_STATS.totalBridged) },
              { label: 'Yield Earned', value: formatCurrency(PROTOCOL_STATS.totalYieldEarned) },
              { label: 'Active Positions', value: formatNumber(PROTOCOL_STATS.activePositions) },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-card border border-border">
                <p className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeIn} className="text-3xl sm:text-4xl font-bold mb-4">
              What is Concrete Bridge
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A cross-chain yield position bridge that makes your vault positions portable across chains
              through wrapped omnichain assets.
            </motion.p>
          </motion.div>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Globe,
                title: 'Omnichain Vault Architecture',
                description: 'Your vault positions become portable across Base, Ethereum, Arbitrum, and Optimism through wrapped representations.',
              },
              {
                icon: Shield,
                title: 'Yield Preservation',
                description: 'Your original yield exposure is preserved even when bridging. Continue earning while accessing cross-chain liquidity.',
              },
              {
                icon: Lock,
                title: 'Secure Position Custody',
                description: 'Original vault positions are locked in audited custody contracts while wrapped assets represent your ownership.',
              },
              {
                icon: Zap,
                title: 'Cross-chain Messaging',
                description: 'Industry-leading messaging protocols ensure reliable and secure communication between chains.',
              },
              {
                icon: Check,
                title: 'Wrapped Position Assets',
                description: 'Receive ERC20 or NFT representations of your vault positions, tradeable on any destination chain.',
              },
              {
                icon: ArrowRight,
                title: 'Instant Redemption',
                description: 'Redeem your wrapped assets back to the original vault position anytime through the reverse bridge flow.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Supported Chains */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeIn} className="text-3xl sm:text-4xl font-bold mb-4">
              Supported Chains
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground">
              Bridge your yield positions across the leading L2 networks
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {CHAINS.map((chain, i) => (
              <motion.div
                key={chain.id}
                variants={staggerItem}
                className="p-6 rounded-2xl bg-card border border-border text-center hover:border-primary/50 transition-all hover:scale-105"
              >
                <div
                  className="h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: chain.color + '20' }}
                >
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                    style={{ backgroundColor: chain.color }}
                  >
                    {chain.name[0]}
                  </div>
                </div>
                <h3 className="font-semibold">{chain.name}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeIn} className="text-3xl sm:text-4xl font-bold mb-4">
              How It Works
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A secure, multi-step process that preserves your yield while enabling cross-chain liquidity
            </motion.p>
          </motion.div>

          <ArchitectureDiagram />
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Security & Audits
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Concrete Bridge is built with security-first principles. Our smart contracts 
                have been audited by leading security firms and we employ multiple layers of protection.
              </p>
              <ul className="space-y-4">
                {[
                  'Multi-sig custody for locked positions',
                  'Formal verification of critical contracts',
                  'Continuous monitoring and incident response',
                  'Bug bounty program with competitive rewards',
                  'Time-locked upgrades with governance',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <Check className="h-4 w-4 text-emerald-500" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
                <Shield className="h-32 w-32 text-primary/50" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeIn} className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </motion.h2>
          </motion.div>

          <StaggerContainer className="space-y-4">
            {[
              {
                q: 'What happens to my yield when I bridge?',
                a: 'Your yield continues to accrue on the original vault position. The wrapped asset represents your ownership and you can redeem it anytime to claim accumulated yield.',
              },
              {
                q: 'Which vaults are supported?',
                a: 'We support major yield vaults including Morpho, Pendle, and native Concrete vaults. More integrations are being added regularly.',
              },
              {
                q: 'How long does bridging take?',
                a: 'Bridge transactions typically complete within 2-5 minutes depending on network congestion and the specific chains involved.',
              },
              {
                q: 'What are the fees?',
                a: 'Bridge fees vary based on gas costs and cross-chain messaging fees. You can see the exact fee breakdown before confirming any transaction.',
              },
              {
                q: 'Can I redeem my wrapped asset on any chain?',
                a: 'Wrapped assets can be redeemed by bridging back to the source chain where the original vault position is locked.',
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-12 text-center overflow-hidden"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to Bridge Your Yield?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                Start bridging your vault positions across chains and unlock omnichain liquidity.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/app">
                    Launch App
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <WalletButton />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <img 
                  src="https://docs.concrete.xyz/img/concrete-mark.png" 
                  alt="Concrete" 
                  className="h-8 w-8"
                />
                <span className="font-semibold">Concrete Bridge</span>
              </Link>
              <p className="text-sm text-muted-foreground">
                Cross-chain yield position bridge for DeFi.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Protocol</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/app" className="hover:text-foreground transition-colors">App</Link></li>
                <li><a href="https://docs.concrete.xyz" className="hover:text-foreground transition-colors">Docs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Governance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://x.com/ConcreteXYZ" target="_blank" rel="noopener" className="hover:text-foreground transition-colors flex items-center gap-2"><Twitter className="h-4 w-4" /> Twitter</a></li>
                <li><a href="https://discord.gg/concretexyz" target="_blank" rel="noopener" className="hover:text-foreground transition-colors flex items-center gap-2"><MessageCircle className="h-4 w-4" /> Discord</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors flex items-center gap-2"><Github className="h-4 w-4" /> GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Concrete Protocol. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://x.com/ConcreteXYZ" target="_blank" rel="noopener" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://discord.gg/concretexyz" target="_blank" rel="noopener" className="text-muted-foreground hover:text-foreground transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function BridgeVisualization() {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="relative rounded-3xl bg-card border border-border p-8 overflow-hidden">
        {/* Animated background lines */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <svg className="w-full h-full" viewBox="0 0 800 400">
            <motion.path
              d="M 100 200 Q 400 100 700 200"
              stroke="url(#gradient1)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
            />
            <motion.path
              d="M 100 200 Q 400 300 700 200"
              stroke="url(#gradient2)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatType: 'loop' }}
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="1" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
                <stop offset="50%" stopColor="#60A5FA" stopOpacity="1" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative flex items-center justify-between">
          {/* Source Chain */}
          <FloatingElement delay={0} className="flex flex-col items-center">
            <div className="h-20 w-20 rounded-2xl bg-[#0052FF]/10 border border-[#0052FF]/30 flex items-center justify-center mb-3">
              <div className="h-12 w-12 rounded-xl bg-[#0052FF] flex items-center justify-center text-white font-bold text-xl">
                B
              </div>
            </div>
            <span className="text-sm font-medium">Base</span>
            <span className="text-xs text-muted-foreground">Source Chain</span>
          </FloatingElement>

          {/* Bridge Arrow */}
          <div className="flex-1 flex items-center justify-center">
            <motion.div
              className="flex items-center gap-2"
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <div className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
              <div className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
            </motion.div>
          </div>

          {/* Destination Chains */}
          <div className="flex flex-col gap-3">
            {[
              { name: 'Ethereum', color: '#627EEA', letter: 'E' },
              { name: 'Arbitrum', color: '#12AAFF', letter: 'A' },
              { name: 'Optimism', color: '#FF0420', letter: 'O' },
            ].map((chain, i) => (
              <FloatingElement key={chain.name} delay={i * 0.2} className="flex items-center gap-3">
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: chain.color }}
                >
                  {chain.letter}
                </div>
                <span className="text-sm font-medium hidden sm:block">{chain.name}</span>
              </FloatingElement>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ArchitectureDiagram() {
  const steps = [
    { title: 'User Deposit', description: 'Deposit assets into yield vault', icon: '1' },
    { title: 'Position NFT', description: 'Receive vault position NFT', icon: '2' },
    { title: 'Lock Position', description: 'Lock NFT in custody contract', icon: '3' },
    { title: 'Cross-chain Message', description: 'Send verification message', icon: '4' },
    { title: 'Mint Wrapped Asset', description: 'Receive wrapped token', icon: '5' },
    { title: 'Omnichain Liquidity', description: 'Use across any chain', icon: '6' },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="relative p-6 rounded-2xl bg-card border border-border"
        >
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">
              {step.icon}
            </div>
            <div>
              <h3 className="font-semibold mb-1">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          </div>
          {i < steps.length - 1 && (
            <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2">
              <ChevronRight className="h-6 w-6 text-muted-foreground/50" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}
