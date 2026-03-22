// import React from 'react'
import ReactDOM from 'react-dom/client'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createAppKit } from '@reown/appkit/react'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { Toaster } from "react-hot-toast";
import { networks, projectId } from './wagmi'
import './index.css'
import App from './App.tsx'

const queryClient = new QueryClient()

// 1. Create Wagmi Adapter
const wagmiAdapter = new WagmiAdapter({
  networks: [...networks],
  projectId,
  ssr: true
})

// 2. Create AppKit
createAppKit({
  adapters: [wagmiAdapter],
  networks: [...networks],
  projectId,
  features: {
    analytics: true // Optional - default to your Cloud configuration
  }
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <>
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <App />
        <Toaster />
      </QueryClientProvider>
    </WagmiProvider>
  </>,
)
