import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { Button } from '@/components/Button'
import { WalletConnect } from '@/components/WalletConnect'
import { auth } from '@/lib/firebase'
import { signOut, onAuthStateChanged } from 'firebase/auth'

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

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

  const handleLogout = async () => {
    try {
      await signOut(auth)
      localStorage.removeItem('userCountry')
      router.push('/')
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
    }
  }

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

  const userCountry = typeof window !== 'undefined' ? localStorage.getItem('userCountry') : null

  return (
    <>
      <Head>
        <title>Dashboard - Plataforma Financeira</title>
        <meta name="description" content="Painel de controle da sua conta" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gradient">Dashboard</h1>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  {user?.displayName || user?.email}
                </span>
                <Button
                  variant="secondary"
                  onClick={handleLogout}
                  className="text-sm"
                >
                  Sair
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Card */}
          <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl shadow-lg p-8 text-white mb-8">
            <h2 className="text-3xl font-bold mb-2">
              Bem-vindo, {user?.displayName || 'Usuário'}! 👋
            </h2>
            <p className="text-blue-100 text-lg">
              Gerencie suas remessas, pagamentos e investimentos em um só lugar
            </p>
          </div>

          {/* Wallet Connection */}
          <div className="mb-8">
            <WalletConnect />
          </div>

          {/* User Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">E-mail</h3>
                <span className="text-2xl">📧</span>
              </div>
              <p className="text-gray-600">{user?.email}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">País</h3>
                <span className="text-2xl">🌍</span>
              </div>
              <p className="text-gray-600">{userCountry || 'Não informado'}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Status</h3>
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-green-600 font-medium">Conta ativa</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Ações Rápidas</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={() => router.push('/remittance')}
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left"
              >
                <div className="text-2xl mb-2">💸</div>
                <h4 className="font-semibold text-gray-800">Enviar Remessa</h4>
                <p className="text-sm text-gray-600 mt-1">Envie dinheiro internacionalmente</p>
              </button>

              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left">
                <div className="text-2xl mb-2">💳</div>
                <h4 className="font-semibold text-gray-800">Fazer Pagamento</h4>
                <p className="text-sm text-gray-600 mt-1">Pagamentos globais sem fronteiras</p>
              </button>

              <button 
                onClick={() => router.push('/investments')}
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left"
              >
                <div className="text-2xl mb-2">💰</div>
                <h4 className="font-semibold text-gray-800">Investir</h4>
                <p className="text-sm text-gray-600 mt-1">Micro-investimentos com IA</p>
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-2">📊</div>
              <p className="text-3xl font-bold text-gray-800 mb-1">R$ 0,00</p>
              <p className="text-sm text-gray-600">Saldo Total</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-2">📈</div>
              <p className="text-3xl font-bold text-primary-600 mb-1">0%</p>
              <p className="text-sm text-gray-600">Rendimento</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-2">🔄</div>
              <p className="text-3xl font-bold text-gray-800 mb-1">0</p>
              <p className="text-sm text-gray-600">Transações</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-2">💵</div>
              <p className="text-3xl font-bold text-green-600 mb-1">R$ 0,00</p>
              <p className="text-sm text-gray-600">Investido</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6 mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Atividades Recentes</h3>
            <div className="text-center py-12 text-gray-500">
              <div className="text-5xl mb-4">📭</div>
              <p>Nenhuma atividade ainda</p>
              <p className="text-sm mt-2">Suas transações aparecerão aqui</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

