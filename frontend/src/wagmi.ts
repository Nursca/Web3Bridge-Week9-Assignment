import { mainnet, sepolia, liskSepolia } from '@reown/appkit/networks'

// Get projectId at https://cloud.reown.com
export const projectId = import.meta.env.VITE_REOWN_PROJECT_ID || "REOWN_PROJECT_ID_PLACEHOLDER"

export const networks = [liskSepolia, sepolia, mainnet] as const
