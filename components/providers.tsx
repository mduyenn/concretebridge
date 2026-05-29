'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { RainbowKitProvider, darkTheme, lightTheme } from '@rainbow-me/rainbowkit'
import { ThemeProvider, useTheme } from 'next-themes'
import { config } from '@/lib/wagmi-config'
import { useState, createContext, useContext, useEffect } from 'react'

import '@rainbow-me/rainbowkit/styles.css'

const queryClient = new QueryClient()

// Demo mode context
interface DemoModeContextType {
  isDemoMode: boolean
  setIsDemoMode: (value: boolean) => void
}

const DemoModeContext = createContext<DemoModeContextType>({
  isDemoMode: true,
  setIsDemoMode: () => {},
})

export function useDemoMode() {
  return useContext(DemoModeContext)
}

function RainbowKitWrapper({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <RainbowKitProvider
      theme={resolvedTheme === 'dark' ? darkTheme({
        accentColor: '#3B82F6',
        accentColorForeground: 'white',
        borderRadius: 'large',
        fontStack: 'system',
      }) : lightTheme({
        accentColor: '#3B82F6',
        accentColorForeground: 'white',
        borderRadius: 'large',
        fontStack: 'system',
      })}
      modalSize="compact"
    >
      {children}
    </RainbowKitProvider>
  )
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('concrete-demo-mode')
    if (stored !== null) {
      setIsDemoMode(stored === 'true')
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('concrete-demo-mode', String(isDemoMode))
  }, [isDemoMode])

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <DemoModeContext.Provider value={{ isDemoMode, setIsDemoMode }}>
            <RainbowKitWrapper>
              {children}
            </RainbowKitWrapper>
          </DemoModeContext.Provider>
        </QueryClientProvider>
      </WagmiProvider>
    </ThemeProvider>
  )
}
