import Head from 'next/head'
import { useState } from 'react'
import { useRouter } from 'next/router'
import { Button } from '@/components/Button'
import { auth } from '@/lib/firebase'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'

const COUNTRIES = [
  'Brasil', 'Estados Unidos', 'Argentina', 'Chile', 'Colômbia', 'México',
  'Portugal', 'Espanha', 'Alemanha', 'França', 'Itália', 'Reino Unido',
  'Canadá', 'Japão', 'China', 'Índia', 'Austrália', 'África do Sul',
  'Outro'
]

export default function Signup() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    country: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      console.log('Criando usuário...', formData.email)
      
      // Criar usuário no Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      )

      console.log('Usuário criado:', userCredential.user)

      // Atualizar perfil com nome
      await updateProfile(userCredential.user, {
        displayName: formData.name
      })

      // Salvar país no localStorage
      localStorage.setItem('userCountry', formData.country)

      // Redirecionar para dashboard
      console.log('Redirecionando para dashboard...')
      router.push('/dashboard')
    } catch (err: any) {
      console.error('Erro no cadastro:', err)
      console.error('Código do erro:', err.code)
      console.error('Mensagem do erro:', err.message)
      
      setError(getErrorMessage(err.code))
      setLoading(false)
    }
  }

  const getErrorMessage = (code: string) => {
    console.log('Obtendo mensagem de erro para código:', code)
    
    switch (code) {
      case 'auth/email-already-in-use':
        return 'Este e-mail já está em uso'
      case 'auth/invalid-email':
        return 'E-mail inválido'
      case 'auth/weak-password':
        return 'Senha muito fraca (mínimo 6 caracteres)'
      case 'auth/network-request-failed':
        return 'Erro de conexão. Verifique sua internet'
      case 'auth/too-many-requests':
        return 'Muitas tentativas. Aguarde um momento'
      case 'auth/configuration-not-found':
        return '⚠️ AUTHENTICATION NÃO HABILITADO NO FIREBASE! Acesse o console do Firebase e habilite Authentication > Sign-in method > Email/Password'
      default:
        return `Erro ao criar conta: ${code}. Verifique o console do Firebase.`
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <Head>
        <title>Cadastro - Plataforma Financeira</title>
        <meta name="description" content="Crie sua conta e comece a usar a plataforma" />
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
              Crie sua Conta
            </h1>
            <p className="text-gray-600">
              Comece a usar a plataforma em menos de 2 minutos
            </p>
          </div>

          {/* Signup Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Seu nome completo"
                  required
                />
              </div>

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
                  placeholder="Mínimo 8 caracteres"
                  minLength={8}
                  required
                />
              </div>

              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                  País
                </label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Selecione seu país</option>
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                  Eu concordo com os{' '}
                  <a href="#" className="text-primary-600 hover:underline">
                    Termos de Serviço
                  </a>{' '}
                  e{' '}
                  <a href="#" className="text-primary-600 hover:underline">
                    Política de Privacidade
                  </a>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                className="text-lg py-3"
                disabled={loading}
              >
                {loading ? 'Criando conta...' : 'Criar Conta'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              Já tem uma conta?{' '}
              <button
                onClick={() => router.push('/login')}
                className="text-primary-600 hover:underline font-medium"
              >
                Fazer login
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

