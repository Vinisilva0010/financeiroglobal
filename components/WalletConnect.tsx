import { useState, useEffect } from 'react'
import { Button } from './Button'
import { ethers } from 'ethers'

// Contrato USDT na Ethereum Mainnet
const USDT_CONTRACT_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7'

// ABI mínimo do USDT (apenas a função balanceOf)
const USDT_ABI = [
  'function balanceOf(address owner) view returns (uint256)'
]

// Contrato USDT na Sepolia Testnet (para testes)
const USDT_TESTNET_CONTRACT_ADDRESS = '0xaA8E23Fb1079EA71e0a56F48a2aA51851D8433D0'

interface WalletState {
  address: string | null
  balance: string | null
  network: string | null
  loading: boolean
  error: string | null
}

export function WalletConnect() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    balance: null,
    network: null,
    loading: false,
    error: null
  })

  // Verificar se carteira está conectada ao recarregar a página
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum)
          const accounts = await provider.listAccounts()
          
          if (accounts.length > 0) {
            await connectWallet()
          }
        } catch (error) {
          console.error('Erro ao verificar conexão:', error)
        }
      }
    }

    checkConnection()
  }, [])

  const connectWallet = async () => {
    if (typeof window === 'undefined' || !window.ethereum) {
      setWallet(prev => ({
        ...prev,
        error: 'MetaMask não encontrada. Por favor, instale a extensão.'
      }))
      return
    }

    setWallet(prev => ({ ...prev, loading: true, error: null }))

    try {
      // Solicita acesso à carteira
      await window.ethereum.request({ method: 'eth_requestAccounts' })
      
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const userAddress = await signer.getAddress()
      
      // Obter rede conectada
      const network = await provider.getNetwork()
      const networkName = network.name === 'mainnet' ? 'Ethereum Mainnet' : 
                         network.name === 'sepolia' ? 'Sepolia Testnet' :
                         network.name || 'Unknown'

      // Determinar endereço do contrato USDT
      const contractAddress = networkName === 'Sepolia Testnet' 
        ? USDT_TESTNET_CONTRACT_ADDRESS 
        : USDT_CONTRACT_ADDRESS

      // Obter saldo USDT
      const contract = new ethers.Contract(contractAddress, USDT_ABI, provider)
      const balance = await contract.balanceOf(userAddress)
      
      // USDT tem 6 casas decimais
      const formattedBalance = ethers.formatUnits(balance, 6)

      setWallet({
        address: userAddress,
        balance: formattedBalance,
        network: networkName,
        loading: false,
        error: null
      })

      // Salvar no localStorage
      localStorage.setItem('walletAddress', userAddress)
    } catch (error: any) {
      setWallet(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Erro ao conectar a carteira'
      }))
    }
  }

  const disconnectWallet = () => {
    setWallet({
      address: null,
      balance: null,
      network: null,
      loading: false,
      error: null
    })
    localStorage.removeItem('walletAddress')
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Endereço copiado!')
    } catch (error) {
      console.error('Erro ao copiar:', error)
    }
  }

  if (wallet.address) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <span>👛</span> Carteira Conectada
          </h3>
          <Button
            variant="secondary"
            onClick={disconnectWallet}
            className="text-sm"
          >
            Desconectar
          </Button>
        </div>

        <div className="space-y-4">
          {/* Endereço */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Endereço:</span>
              <button
                onClick={() => copyToClipboard(wallet.address!)}
                className="text-xs text-primary-600 hover:underline"
              >
                Copiar
              </button>
            </div>
            <p className="font-mono text-sm text-gray-800 break-all">
              {wallet.address}
            </p>
          </div>

          {/* Rede */}
          <div className="bg-gray-50 rounded-lg p-4">
            <span className="text-sm font-medium text-gray-600 block mb-2">
              Rede:
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {wallet.network}
            </span>
          </div>

          {/* Saldo USDT */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
            <span className="text-sm font-medium text-gray-600 block mb-2">
              Saldo USDT:
            </span>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-green-700">
                {parseFloat(wallet.balance!).toLocaleString('pt-BR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}
              </span>
              <span className="text-green-600 font-semibold">USDT</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
          💡 Certifique-se de estar conectado à rede correta para ver seu saldo
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <span>👛</span> Conectar Carteira Web3
      </h3>

      <p className="text-sm text-gray-600 mb-4">
        Conecte sua carteira MetaMask para acessar seus ativos e fazer transações
      </p>

      {wallet.error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
          {wallet.error}
        </div>
      )}

      <Button
        variant="primary"
        onClick={connectWallet}
        fullWidth
        disabled={wallet.loading}
        className="py-3"
      >
        {wallet.loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block animate-spin">⏳</span>
            Conectando...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <span>🦊</span>
            Conectar MetaMask
          </span>
        )}
      </Button>

      <p className="text-xs text-gray-500 mt-4 text-center">
        Não tem MetaMask?{' '}
        <a
          href="https://metamask.io/download/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:underline"
        >
          Instalar agora
        </a>
      </p>
    </div>
  )
}

// Tipagem para window.ethereum
declare global {
  interface Window {
    ethereum?: any
  }
}

