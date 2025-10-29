import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { auth } from '@/lib/firebase'
import { onAuthStateChanged } from 'firebase/auth'

interface InvestmentData {
  totalBalance: number
  totalInvested: number
  totalEarnings: number
  profitPercentage: number
  positions: Position[]
  history: Transaction[]
  suggestions: Suggestion[]
}

interface Position {
  id: string
  asset: string
  symbol: string
  amount: number
  currentValue: number
  initialValue: number
  profitLoss: number
  profitPercentage: number
  icon: string
  color: string
}

interface Transaction {
  id: string
  type: 'deposit' | 'withdrawal' | 'auto_compound'
  amount: number
  asset: string
  date: string
  status: 'completed' | 'pending'
}

interface Suggestion {
  asset: string
  symbol: string
  currentPercent: number
  recommendedPercent: number
  reason: string
  icon: string
}

export default function InvestmentsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [showWithdrawal, setShowWithdrawal] = useState(false)

  // Mock data
  const [data] = useState<InvestmentData>({
    totalBalance: 12457.83,
    totalInvested: 10000.00,
    totalEarnings: 2457.83,
    profitPercentage: 24.58,
    positions: [
      {
        id: '1',
        asset: 'USD Coin',
        symbol: 'USDC',
        amount: 5000,
        currentValue: 5050,
        initialValue: 5000,
        profitLoss: 50,
        profitPercentage: 1.0,
        icon: '💵',
        color: 'blue'
      },
      {
        id: '2',
        asset: 'Tether USD',
        symbol: 'USDT',
        amount: 3500,
        currentValue: 3505.25,
        initialValue: 3500,
        profitLoss: 5.25,
        profitPercentage: 0.15,
        icon: '💰',
        color: 'green'
      },
      {
        id: '3',
        asset: 'Dai Stablecoin',
        symbol: 'DAI',
        amount: 2000,
        currentValue: 2008.45,
        initialValue: 2000,
        profitLoss: 8.45,
        profitPercentage: 0.42,
        icon: '💎',
        color: 'purple'
      },
      {
        id: '4',
        asset: 'Ethereum',
        symbol: 'ETH',
        amount: 1.5,
        currentValue: 2894.13,
        initialValue: 2500,
        profitLoss: 394.13,
        profitPercentage: 15.77,
        icon: 'Ξ',
        color: 'orange'
      }
    ],
    history: [
      { id: '1', type: 'deposit', amount: 5000, asset: 'USDC', date: '2024-01-15', status: 'completed' },
      { id: '2', type: 'auto_compound', amount: 50, asset: 'USDC', date: '2024-01-14', status: 'completed' },
      { id: '3', type: 'deposit', amount: 3500, asset: 'USDT', date: '2024-01-12', status: 'completed' },
      { id: '4', type: 'auto_compound', amount: 23.45, asset: 'DAI', date: '2024-01-11', status: 'completed' },
      { id: '5', type: 'deposit', amount: 1.5, asset: 'ETH', date: '2024-01-10', status: 'completed' }
    ],
    suggestions: [
      {
        asset: 'USD Coin',
        symbol: 'USDC',
        currentPercent: 40.5,
        recommendedPercent: 35,
        reason: 'Reduzir para manter diversificação',
        icon: '💵'
      },
      {
        asset: 'Ethereum',
        symbol: 'ETH',
        currentPercent: 23.2,
        recommendedPercent: 30,
        reason: 'Aumentar para potencial de crescimento',
        icon: 'Ξ'
      }
    ]
  })

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser)
        setLoading(false)
      } else {
        router.push('/login')
      }
    })

    return () => unsubscribe()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>Micro-investimentos - Plataforma Financeira</title>
        <meta name="description" content="Gerencie seus micro-investimentos" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.push('/dashboard')}
                  className="text-primary-600 hover:text-primary-700"
                >
                  ← Voltar
                </button>
                <h1 className="text-2xl font-bold text-gradient">Micro-investimentos</h1>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
              <div className="text-sm opacity-90 mb-1">Saldo Total</div>
              <div className="text-3xl font-bold">${data.totalBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
              <div className="text-sm opacity-90 mb-1">Total Investido</div>
              <div className="text-3xl font-bold">${data.totalInvested.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
              <div className="text-sm opacity-90 mb-1">Lucro Total</div>
              <div className="text-3xl font-bold">${data.totalEarnings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
              <div className="text-sm opacity-90 mb-1">Rentabilidade</div>
              <div className="text-3xl font-bold">+{data.profitPercentage.toFixed(2)}%</div>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📈 Performance do Portfolio</h3>
            <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center">
                <div className="text-5xl mb-4">📊</div>
                <p className="text-gray-600 font-medium">Gráfico de Performance</p>
                <p className="text-sm text-gray-500 mt-2">Em produção, será integrado com Chart.js ou Recharts</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Positions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">💼 Suas Posições</h3>
                <button
                  onClick={() => setShowWithdrawal(true)}
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                >
                  Sacar
                </button>
              </div>

              <div className="space-y-4">
                {data.positions.map((position) => (
                  <div key={position.id} className="border-2 border-gray-100 rounded-lg p-4 hover:border-primary-200 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{position.icon}</div>
                        <div>
                          <h4 className="font-bold text-gray-800">{position.asset}</h4>
                          <p className="text-sm text-gray-500">{position.symbol}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-800">${position.currentValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        <p className={`text-sm ${position.profitPercentage >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {position.profitPercentage >= 0 ? '+' : ''}{position.profitPercentage.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        {position.amount.toFixed(2)} {position.symbol}
                      </span>
                      <span className={`font-medium ${position.profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {position.profitLoss >= 0 ? '+' : ''}${position.profitLoss.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>🤖</span> Sugestões de IA
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Baseado em análise de mercado e seu perfil de investimento
              </p>

              <div className="space-y-4">
                {data.suggestions.map((suggestion, index) => (
                  <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-2xl">{suggestion.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{suggestion.asset}</h4>
                        <p className="text-xs text-gray-500">{suggestion.symbol}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{suggestion.reason}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Atual: {suggestion.currentPercent}%</span>
                      <span className="text-blue-600 font-bold">Recomendado: {suggestion.recommendedPercent}%</span>
                    </div>
                    <button className="mt-3 w-full bg-primary-600 text-white px-3 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                      Ajustar Automaticamente
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* History */}
          <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">📜 Histórico de Transações</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Tipo</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Ativo</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Valor</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Data</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.history.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          transaction.type === 'deposit' ? 'bg-green-100 text-green-800' :
                          transaction.type === 'withdrawal' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {transaction.type === 'deposit' ? '💵 Depósito' :
                           transaction.type === 'withdrawal' ? '📤 Saque' :
                           '🔄 Auto-Compound'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">{transaction.asset}</td>
                      <td className="py-3 px-4 text-sm text-gray-700 text-right">
                        {transaction.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} {transaction.asset}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{transaction.date}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          ✅ {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Withdrawal Modal */}
        {showWithdrawal && (
          <WithdrawalModal
            onClose={() => setShowWithdrawal(false)}
            balance={data.totalBalance}
          />
        )}
      </main>
    </>
  )
}

function WithdrawalModal({ onClose, balance }: { onClose: () => void, balance: number }) {
  const [amount, setAmount] = useState('')
  const [withdrawing, setWithdrawing] = useState(false)

  const handleWithdraw = async () => {
    if (!amount || parseFloat(amount) <= 0 || parseFloat(amount) > balance) {
      return
    }

    setWithdrawing(true)
    // Simular saque
    await new Promise(resolve => setTimeout(resolve, 2000))
    setWithdrawing(false)
    alert(`Saque de $${amount} processado! (simulado)`)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">💸 Sacar para Carteira</h3>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Valor a Sacar (USD)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                $
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="input-field pl-8"
                placeholder="0.00"
                step="0.01"
                max={balance}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Saldo disponível: ${balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              ⚠️ Você precisa ter uma carteira conectada para sacar
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            disabled={withdrawing}
          >
            Cancelar
          </button>
          <button
            onClick={handleWithdraw}
            disabled={withdrawing || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > balance}
            className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {withdrawing ? 'Processando...' : 'Sacar'}
          </button>
        </div>
      </div>
    </div>
  )
}

