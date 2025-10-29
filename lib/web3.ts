// Web3 Configuration File
// Endereços de contratos USDT

export const CONTRACTS = {
  // Ethereum Mainnet
  MAINNET: {
    USDT: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    USDC: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    DAI: '0x6B175474E89094C44Da98b954EedeAC495271d0F'
  },
  
  // Sepolia Testnet
  SEPOLIA: {
    USDT: '0xaA8E23Fb1079EA71e0a56F48a2aA51851D8433D0',
    USDC: '0x6f14C02fE1F783112c6Fe5dC1Fe6CA838C1E8f3d',
    DAI: '0x3e622317f8C93f7328350cF0B56d9eD4C620C5d6'
  }
}

// ABI básico para tokens ERC-20
export const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)'
]

// USDT específico (6 decimais, diferente do padrão 18)
export const USDT_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function decimals() view returns (uint8)'
]

// Função para obter o endereço do contrato baseado na rede
export function getContractAddress(networkName: string, token: string = 'USDT'): string | null {
  const network = networkName.toLowerCase()
  
  if (network.includes('mainnet')) {
    return CONTRACTS.MAINNET[token as keyof typeof CONTRACTS.MAINNET] || null
  } else if (network.includes('sepolia')) {
    return CONTRACTS.SEPOLIA[token as keyof typeof CONTRACTS.SEPOLIA] || null
  }
  
  return null
}

// Função para formatar endereço
export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

// Função para converter wei para ETH
export function weiToEth(wei: string): string {
  const etherValue = parseFloat(wei) / 1e18
  return etherValue.toFixed(6)
}

