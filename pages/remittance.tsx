import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { RemittanceForm } from '@/components/RemittanceForm'
import { Button } from '@/components/Button'
import { auth } from '@/lib/firebase'
import { onAuthStateChanged } from 'firebase/auth'

export default function RemittancePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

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
        <title>Enviar Remessa - Plataforma Financeira</title>
        <meta name="description" content="Envie remessas internacionais via blockchain" />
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
                <h1 className="text-2xl font-bold text-gradient">Enviar Remessa</h1>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <RemittanceForm 
            onSuccess={() => {
              // Opcional: redirecionar ou atualizar dados
              console.log('Remessa enviada com sucesso!')
            }}
          />

          {/* Informações Adicionais */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
              <span>💡</span> Como Funciona?
            </h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start gap-2">
                <span className="font-bold">1.</span>
                <span>Digite o valor que deseja enviar em USD</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold">2.</span>
                <span>Cole o endereço da carteira de destino</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold">3.</span>
                <span>Escolha o percentual para micro-investimento (opcional)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold">4.</span>
                <span>Adicione uma mensagem personalizada (opcional)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold">5.</span>
                <span>Confirme a transação - sua remessa será processada</span>
              </li>
            </ul>
          </div>

          {/* Vantagens */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow p-4">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-semibold text-gray-800 mb-1">Rápido</h4>
              <p className="text-sm text-gray-600">
                Transações confirmadas em minutos
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <div className="text-3xl mb-2">💸</div>
              <h4 className="font-semibold text-gray-800 mb-1">Baixas Taxas</h4>
              <p className="text-sm text-gray-600">
                Apenas 0.5% de taxa de serviço
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <div className="text-3xl mb-2">🌍</div>
              <h4 className="font-semibold text-gray-800 mb-1">Global</h4>
              <p className="text-sm text-gray-600">
                Envie para qualquer lugar do mundo
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

