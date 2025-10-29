import Head from 'next/head'
import { useState } from 'react'
import { ethers } from 'ethers'
import { Button } from '@/components/Button'

export default function Web3Demo() {
  const [status, setStatus] = useState<string>('')
  const [error, setError] = useState<string>('')

  const demonstrateConnection = async () => {
    setStatus('Iniciando...')
    setError('')

    try {
      // 1. Verificar MetaMask
      if (typeof window === 'undefined' || !window.ethereum) {
        throw new Error('MetaMask não encontrada')
      }

      setStatus('MetaMask detectada ✓')

      // 2. Solicitar conexão
      await window.ethereum.request({ method: 'eth_requestAccounts' })
      setStatus('Conexão solicitada ✓')

      // 3. Criar provider
      const provider = new ethers.BrowserProvider(window.ethereum)
      setStatus('Provider criado ✓')

      // 4. Obter signer
      const signer = await provider.getSigner()
      const address = await signer.getAddress()
      setStatus(`Endereço obtido: ${address.slice(0, 10)}... ✓`)

      // 5. Obter rede
      const network = await provider.getNetwork()
      setStatus(`Rede: ${network.name} (Chain ID: ${network.chainId}) ✓`)

      // 6. Obter saldo ETH
      const balance = await provider.getBalance(address)
      const balanceInEth = ethers.formatEther(balance)
      setStatus(`Saldo ETH: ${balanceInEth} ETH ✓`)

      // 7. Obter informações de um contrato USDT
      const USDT_ADDRESS = network.name === 'mainnet' 
        ? '0xdAC17F958D2ee523a2206206994597C13D831ec7'
        : '0xaA8E23Fb1079EA71e0a56F48a2aA51851D8433D0'

      const USDT_ABI = ['function balanceOf(address owner) view returns (uint256)']
      const contract = new ethers.Contract(USDT_ADDRESS, USDT_ABI, provider)
      
      const usdtBalance = await contract.balanceOf(address)
      const usdtFormatted = ethers.formatUnits(usdtBalance, 6)
      
      setStatus(`✅ Concluído!\n\nRESUMO:\n- Endereço: ${address}\n- Rede: ${network.name}\n- Saldo ETH: ${balanceInEth}\n- Saldo USDT: ${usdtFormatted}`)

    } catch (err: any) {
      setError(err.message)
      setStatus('')
    }
  }

  return (
    <>
      <Head>
        <title>Web3 Demo - Plataforma Financeira</title>
        <meta name="description" content="Demonstração da integração Web3" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-4xl font-bold mb-4 text-gradient">
              Web3 Integration Demo
            </h1>
            <p className="text-gray-600 mb-8">
              Demonstração completa da integração com ethers.js e MetaMask
            </p>

            <div className="space-y-6">
              {/* Botão de ação */}
              <Button
                variant="primary"
                onClick={demonstrateConnection}
                fullWidth
                className="text-lg py-4"
              >
                🚀 Executar Demonstração
              </Button>

              {/* Status */}
              {status && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Status:</h3>
                  <pre className="text-sm text-blue-800 whitespace-pre-wrap font-mono">
                    {status}
                  </pre>
                </div>
              )}

              {/* Erro */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-semibold text-red-900 mb-2">Erro:</h3>
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Informações */}
              <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <h2 className="text-xl font-bold text-gray-800">
                  📋 O que esta demo faz:
                </h2>
                <ul className="space-y-2 text-gray-600">
                  <li>✓ Verifica se MetaMask está instalada</li>
                  <li>✓ Solicita conexão com a carteira</li>
                  <li>✓ Cria um provider ethers.js</li>
                  <li>✓ Obtém o endereço da carteira</li>
                  <li>✓ Detecta a rede conectada</li>
                  <li>✓ Busca o saldo de ETH</li>
                  <li>✓ Busca o saldo de USDT no contrato</li>
                </ul>
              </div>

              {/* Código de exemplo */}
              <div className="bg-gray-900 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-4">
                  💻 Código de Exemplo:
                </h3>
                <pre className="text-green-400 text-sm overflow-x-auto">
{`import { ethers } from 'ethers'

// Conectar MetaMask
await window.ethereum.request({ method: 'eth_requestAccounts' })

// Criar provider
const provider = new ethers.BrowserProvider(window.ethereum)

// Obter signer e endereço
const signer = await provider.getSigner()
const address = await signer.getAddress()

// Obter saldo ETH
const balance = await provider.getBalance(address)
const balanceInEth = ethers.formatEther(balance)

// Interagir com contrato USDT
const USDT_ADDRESS = '0xdAC17F958D2ee...'
const USDT_ABI = ['function balanceOf(address) view returns (uint256)']
const contract = new ethers.Contract(USDT_ADDRESS, USDT_ABI, provider)
const usdtBalance = await contract.balanceOf(address)
const usdtFormatted = ethers.formatUnits(usdtBalance, 6)`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

// Tipagem para window.ethereum
declare global {
  interface Window {
    ethereum?: any
  }
}

