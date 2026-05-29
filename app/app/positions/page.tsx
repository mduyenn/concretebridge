'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  ExternalLink, 
  ArrowLeftRight,
  MoreHorizontal,
  Eye
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChainBadge } from '@/components/chain-icon'
import { PulseIndicator } from '@/components/ui/animated'
import { MOCK_VAULTS, formatCurrency } from '@/lib/mock-data'
import { Progress } from '@/components/ui/progress'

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

export default function PositionsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredVaults = MOCK_VAULTS.filter(vault =>
    vault.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vault.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
          <h1 className="text-2xl font-bold">Positions</h1>
          <p className="text-muted-foreground">Manage your vault positions across chains</p>
        </div>
        <Button asChild>
          <Link href="/app/bridge">
            <ArrowLeftRight className="h-4 w-4 mr-2" />
            Bridge Position
          </Link>
        </Button>
      </motion.div>

      {/* Search and Filters */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search positions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
        <Button variant="outline" className="gap-2">
          <ArrowUpDown className="h-4 w-4" />
          Sort
        </Button>
      </motion.div>

      {/* Positions Table */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vault</TableHead>
                    <TableHead>Chain</TableHead>
                    <TableHead className="text-right">APY</TableHead>
                    <TableHead className="text-right">Position Value</TableHead>
                    <TableHead>Health</TableHead>
                    <TableHead className="text-right">Yield Accrued</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVaults.map((vault) => (
                    <TableRow key={vault.id} className="group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg">
                            {vault.icon}
                          </div>
                          <div>
                            <p className="font-medium">{vault.name}</p>
                            <p className="text-sm text-muted-foreground">{vault.symbol}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <ChainBadge chain={vault.chain} size="sm" />
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-emerald-500 font-medium">{vault.apy}%</span>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(vault.positionValue)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 min-w-[100px]">
                          <Progress value={vault.health} className="h-2" />
                          <span className="text-sm text-muted-foreground">{vault.health}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-emerald-500">
                        +{formatCurrency(vault.yieldAccrued)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <PulseIndicator 
                            status={vault.status === 'active' ? 'active' : 'pending'} 
                          />
                          <Badge 
                            variant={vault.status === 'active' ? 'default' : 'secondary'}
                            className="capitalize"
                          >
                            {vault.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/app/positions/${vault.id}`} className="gap-2 cursor-pointer">
                                <Eye className="h-4 w-4" />
                                View Details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href="/app/bridge" className="gap-2 cursor-pointer">
                                <ArrowLeftRight className="h-4 w-4" />
                                Bridge
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 cursor-pointer">
                              <ExternalLink className="h-4 w-4" />
                              View on Explorer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Summary Cards */}
      <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Position Value</p>
            <p className="text-2xl font-bold">
              {formatCurrency(MOCK_VAULTS.reduce((acc, v) => acc + v.positionValue, 0))}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Average APY</p>
            <p className="text-2xl font-bold text-emerald-500">
              {(MOCK_VAULTS.reduce((acc, v) => acc + v.apy, 0) / MOCK_VAULTS.length).toFixed(2)}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-1">Total Yield Accrued</p>
            <p className="text-2xl font-bold text-emerald-500">
              +{formatCurrency(MOCK_VAULTS.reduce((acc, v) => acc + v.yieldAccrued, 0))}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
