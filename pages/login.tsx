import Head from 'next/head'
import { useState } from 'react'
import { useRouter } from 'next/router'
import { Button } from '@/components/Button'
import { auth } from '@/lib/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'

export default function Login() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password)
      // Redirecionar para dashboard
      router.push('/dashboard')
    } catch (err: any) {
      setError(getErrorMessage(err.code))
      setLoading(false)
    }
  }

  const getErrorMessage = (code: string) => {
    switch (code) {
      case 'auth/user-not-found':
        return 'Usuário não encontrado'
      case 'auth/wrong-password':
        return 'Senha incorreta'
      case 'auth/invalid-email':
        return 'E-mail inválido'
      case 'auth/user-disabled':
        return 'Usuário desabilitado'
      default:
        return 'Erro ao fazer login. Verifique suas credenciais'
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <Head>
        <title>Login - Plataforma Financeira</title>
        <meta name="description" content="Faça login na sua conta" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-blue-50 py-12 px-4">
        <div className="max-w-md w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <button
              onClick={() => router.push('/')}
              className="text-primary-600 hover:text-primary-700 mb-4 inline-flex items-center"
            >
              ← Voltar para a página inicial
            </button>
            <h1 className="text-4xl font-bold mb-2 text-gradient">
              Bem-vindo de Volta
            </h1>
            <p className="text-gray-600">
              Faça login na sua conta
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Sua senha"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                    Lembrar-me
                  </label>
                </div>
                <a href="#" className="text-sm text-primary-600 hover:underline">
                  Esqueceu a senha?
                </a>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                className="text-lg py-3"
                disabled={loading}
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              Não tem uma conta?{' '}
              <button
                onClick={() => router.push('/signup')}
                className="text-primary-600 hover:underline font-medium"
              >
                Criar conta
              </button>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 text-sm text-gray-600 bg-white px-4 py-2 rounded-lg shadow">
              <span>🔒</span>
              <span>Dados protegidos com criptografia de ponta a ponta</span>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

