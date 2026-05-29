'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  className?: string
  duration?: number
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
  duration = 2,
}: AnimatedCounterProps) {
  return (
    <motion.span
      className={cn('tabular-nums', className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {prefix}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration }}
        >
          {value.toLocaleString('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}
        </motion.span>
        {suffix}
      </motion.span>
    </motion.span>
  )
}

interface GlowingCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
}

export function GlowingCard({ children, className, glowColor = 'primary' }: GlowingCardProps) {
  return (
    <motion.div
      className={cn(
        'relative rounded-2xl bg-card border border-border p-6 overflow-hidden',
        'before:absolute before:inset-0 before:rounded-2xl before:opacity-0 before:transition-opacity',
        'hover:before:opacity-100',
        className
      )}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        boxShadow: glowColor === 'primary' 
          ? '0 0 0 1px rgba(59, 130, 246, 0.1)' 
          : undefined,
      }}
    >
      {children}
    </motion.div>
  )
}

interface PulseIndicatorProps {
  status: 'active' | 'pending' | 'inactive'
  className?: string
}

export function PulseIndicator({ status, className }: PulseIndicatorProps) {
  const colors = {
    active: 'bg-emerald-500',
    pending: 'bg-amber-500',
    inactive: 'bg-gray-400',
  }

  return (
    <span className={cn('relative flex h-2.5 w-2.5', className)}>
      {status !== 'inactive' && (
        <span
          className={cn(
            'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
            colors[status]
          )}
        />
      )}
      <span
        className={cn(
          'relative inline-flex rounded-full h-2.5 w-2.5',
          colors[status]
        )}
      />
    </span>
  )
}

interface GradientTextProps {
  children: React.ReactNode
  className?: string
}

export function GradientText({ children, className }: GradientTextProps) {
  return (
    <span
      className={cn(
        'bg-gradient-to-r from-primary via-blue-400 to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]',
        className
      )}
    >
      {children}
    </span>
  )
}

interface FloatingElementProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export function FloatingElement({ children, delay = 0, className }: FloatingElementProps) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: 'loop',
        delay,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}

interface StaggerContainerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
}

export function StaggerContainer({ children, className, staggerDelay = 0.1 }: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}
