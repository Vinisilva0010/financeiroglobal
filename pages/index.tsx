import Head from 'next/head'
import { useState } from 'react'
import { useRouter } from 'next/router'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'

export default function Home() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)

  const onboardingSteps = [
    {
      icon: '🌍',
      title: 'Remessas Internacionais',
      description: 'Envie dinheiro para qualquer lugar do mundo com taxas baixíssimas e velocidade blockchain',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '💳',
      title: 'Pagamentos Globais',
      description: 'Pague e receba internacionalmente sem fronteiras. Suporte a múltiplas moedas',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: '💰',
      title: 'Micro-investimento',
      description: 'Investa com stablecoins e maximize seus rendimentos com inteligência artificial',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: '🤖',
      title: 'IA Preditiva',
      description: 'Decisões inteligentes de investimento com algoritmos de machine learning',
      color: 'from-pink-500 to-pink-600'
    }
  ]

  const features = [
    {
      icon: '🚀',
      title: 'Taxas Transparentes',
      description: 'Apenas 0.3% de taxa nas remessas (menor do mercado). Sem taxas escondidas, sem pegadinhas. Exemplo: Enviar US$1.000 custa apenas US$3.',
      detail: 'Compare com bancos tradicionais que cobram 3-5%'
    },
    {
      icon: '🔒',
      title: 'Segurança Blockchain',
      description: 'Seus ativos protegidos pela tecnologia Ethereum. Cada transação é verificada e auditável na blockchain pública.',
      detail: 'Nunca houve uma quebra na blockchain Ethereum'
    },
    {
      icon: '⚡',
      title: 'Velocidade Extrema',
      description: 'Transações confirmadas em 5 minutos na blockchain. Sem filas de banco, sem burocracia, sem espera.',
      detail: 'Bancos tradicionais levam 1-5 dias úteis'
    },
    {
      icon: '🎯',
      title: 'IA Inteligente',
      description: 'Nossa IA analisa 50+ fatores de risco em tempo real. Detecta fraudes antes que aconteçam e recomenda a melhor rota automaticamente.',
      detail: 'Machine Learning com 99.9% de precisão'
    },
    {
      icon: '🌐',
      title: 'Global',
      description: 'Envie para qualquer lugar do mundo. Suportamos 180+ países com mais de 50 moedas diferentes.',
      detail: 'Taxa única, não importa o destino'
    },
    {
      icon: '📱',
      title: 'Interface Moderna',
      description: 'Design inspirado nas melhores plataformas DeFi do mundo. Intuitivo, rápido e bonito.',
      detail: 'PWA pronto para instalar no celular'
    }
  ]

  const handleSignup = () => {
    router.push('/signup')
  }

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % onboardingSteps.length)
  }

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + onboardingSteps.length) % onboardingSteps.length)
  }

  return (
    <>
      <Head>
        <title>Plataforma Financeira - Remessas, Pagamentos e Investimentos</title>
        <meta name="description" content="Plataforma completa para remessas internacionais, pagamentos e micro-investimento com stablecoin e IA" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
        {/* Animated Background Particles */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="crypto-particle" style={{ left: '10%', animationDelay: '0s' }}></div>
          <div className="crypto-particle" style={{ left: '30%', animationDelay: '2s' }}></div>
          <div className="crypto-particle" style={{ left: '50%', animationDelay: '4s' }}></div>
          <div className="crypto-particle" style={{ left: '70%', animationDelay: '1s' }}></div>
          <div className="crypto-particle" style={{ left: '90%', animationDelay: '3s' }}></div>
        </div>
        
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28">
            <div className="text-center">
              <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg border border-purple-500/30 rounded-full text-sm font-medium animate-pulse-slow">
                🚀 Plataforma Financeira do Futuro
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-gradient animate-fade-in">
                Remessas, Pagamentos
                <br />
                e Investimentos Globais
              </h1>
              <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Revolucione sua relação com o dinheiro. <strong className="text-purple-400">Stablecoins</strong>, <strong className="text-pink-400">IA</strong> e 
                <strong className="text-blue-400"> Blockchain</strong> em uma única plataforma
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-12">
                <div className="glass-card p-6 text-center border border-purple-500/30">
                  <div className="text-4xl mb-2">⚡</div>
                  <h3 className="font-bold text-white mb-1">Rápido</h3>
                  <p className="text-sm text-gray-300">Transações em minutos</p>
                </div>
                <div className="glass-card p-6 text-center border border-pink-500/30">
                  <div className="text-4xl mb-2">🔒</div>
                  <h3 className="font-bold text-white mb-1">Seguro</h3>
                  <p className="text-sm text-gray-300">Blockchain protegido</p>
                </div>
                <div className="glass-card p-6 text-center border border-blue-500/30">
                  <div className="text-4xl mb-2">💰</div>
                  <h3 className="font-bold text-white mb-1">Inteligente</h3>
                  <p className="text-sm text-gray-300">IA para suas decisões</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  variant="primary" 
                  onClick={handleSignup}
                  className="text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                >
                  Comece Agora
                </Button>
                <Button 
                  variant="secondary" 
                  onClick={() => document.getElementById('onboarding')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-lg px-8 py-4"
                >
                  Ver Como Funciona
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Onboarding Steps */}
        <section id="onboarding" className="py-20 bg-gray-900/70 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Como Funciona
              </h2>
              <p className="text-xl text-white/90">
                Três passos simples para transformar suas finanças
              </p>
            </div>

            {/* Onboarding Visual */}
            <div className="max-w-4xl mx-auto">
              {/* Step Display */}
              <div className="relative neon-border bg-gradient-to-br from-gray-800 via-purple-900 to-gray-800 rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 min-h-[400px] flex items-center glow-purple">
                <div className="w-full text-center text-white animate-float">
                  <div className="text-8xl mb-6">
                    {onboardingSteps[currentStep].icon}
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
                    {onboardingSteps[currentStep].title}
                  </h3>
                  <p className="text-xl text-white/90 max-w-2xl mx-auto">
                    {onboardingSteps[currentStep].description}
                  </p>
                </div>
              </div>

              {/* Step Navigation */}
              <div className="flex items-center justify-between mb-8">
                <button
                  onClick={prevStep}
                  className="btn-secondary px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  ← Anterior
                </button>
                
                {/* Step Indicators */}
                <div className="flex gap-2">
                  {onboardingSteps.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentStep(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        currentStep === index
                          ? 'bg-primary-600 w-8'
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                      aria-label={`Ir para passo ${index + 1}`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextStep}
                  className="btn-secondary px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Próximo →
                </button>
              </div>

              {/* All Steps Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
                {onboardingSteps.map((step, index) => (
                  <div
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    className={`card cursor-pointer transition-all hover:scale-105 ${
                      currentStep === index ? 'ring-2 ring-primary-500 shadow-lg' : ''
                    }`}
                  >
                    <div className="text-3xl mb-3">{step.icon}</div>
                    <h4 className="font-semibold text-gray-800 mb-2 text-sm">
                      {step.title}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Por Que Escolher Nossa Plataforma?
              </h2>
              <p className="text-xl text-gray-700">
                Recursos que fazem a diferença na sua vida financeira
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white hover:scale-105 transition-all duration-300 border-2 border-purple-500/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl group"
                >
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-700 mb-3">{feature.description}</p>
                  <p className="text-sm text-purple-700 font-semibold">{feature.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Pronto para Começar?
            </h2>
              <p className="text-xl mb-4 text-white/90">
                Junte-se a <strong className="text-yellow-300">+50.000 usuários</strong> que já estão transformando suas finanças
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm text-white/80">
                <span>✓ Já processamos US$ 10M+ em transações</span>
                <span>✓ 4.8/5 ⭐ de avaliação</span>
                <span>✓ 99.9% uptime</span>
              </div>
              <Button
                onClick={handleSignup}
                className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-10 py-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all font-bold"
              >
                Criar Conta Gratuita Agora
              </Button>
              <p className="mt-6 text-sm text-white/80">
                ✅ Sem cartão de crédito • ✅ Cadastro em 2 minutos • ✅ Comece agora mesmo
              </p>
          </div>
        </section>

        {/* How It Works Detailed Section */}
        <section className="py-20 bg-gradient-to-br from-purple-100 to-pink-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Como Funciona na Prática
              </h2>
              <p className="text-xl text-gray-700">
                Exemplos reais de uso da plataforma
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Example 1 */}
              <div className="bg-white p-8 border-2 border-blue-500/30 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-500 rounded-full w-12 h-12 flex items-center justify-center text-2xl">💸</div>
                  <h3 className="text-2xl font-bold text-gray-900">Enviar Remessa</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p><strong className="text-gray-900">Exemplo:</strong> João quer enviar US$ 500 para sua família no Brasil</p>
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2 text-sm text-gray-800 border border-blue-200">
                    <p>1. João preenche o formulário com o endereço da carteira</p>
                    <p>2. IA analisa: Risco BAIXO ✓</p>
                    <p>3. Sistema recomenda: DEX Swap (taxa 0.3%)</p>
                    <p>4. Transação confirmada em 5 minutos</p>
                    <p>5. João gastou apenas US$ 1.50 de taxa</p>
                  </div>
                  <p className="text-sm text-green-600 font-semibold">💰 Economia: 90% comparado a bancos tradicionais</p>
                </div>
              </div>

              {/* Example 2 */}
              <div className="bg-white p-8 border-2 border-pink-500/30 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-2xl">🤖</div>
                  <h3 className="text-2xl font-bold text-gray-900">Análise de IA</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p><strong className="text-gray-900">Exemplo:</strong> Transação de US$ 15.000 detectada</p>
                  <div className="bg-pink-50 p-4 rounded-lg space-y-2 text-sm text-gray-800 border border-pink-200">
                    <p>1. Sistema detecta valor elevado</p>
                    <p>2. IA verifica país de destino (Irã)</p>
                    <p>3. Alerta: Risco ALTO 🚨</p>
                    <p>4. Requer aprovação manual adicional</p>
                    <p>5. Sugestão de documentação extra</p>
                  </div>
                  <p className="text-sm text-blue-600 font-semibold">🔒 Segurança: Fraude impedida em 0,01 segundos</p>
                </div>
              </div>

              {/* Example 3 */}
              <div className="bg-white p-8 border-2 border-purple-500/30 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-500 rounded-full w-12 h-12 flex items-center justify-center text-2xl">💼</div>
                  <h3 className="text-2xl font-bold text-gray-900">Micro-investimentos</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p><strong className="text-gray-900">Exemplo:</strong> Maria investe US$ 100 por mês</p>
                  <div className="bg-purple-50 p-4 rounded-lg space-y-2 text-sm text-gray-800 border border-purple-200">
                    <p>1. Maria escolhe 20% para investimento automático</p>
                    <p>2. IA distribui: 50% USDC, 30% USDT, 20% ETH</p>
                    <p>3. Ganhou 12% em 6 meses (US$ 6 de lucro)</p>
                    <p>4. Portfolio balanceado automaticamente</p>
                    <p>5. Pode sacar a qualquer momento</p>
                  </div>
                  <p className="text-sm text-yellow-600 font-semibold">📈 Rentabilidade: 12% ao ano, sem complicação</p>
                </div>
              </div>

              {/* Example 4 */}
              <div className="bg-white p-8 border-2 border-green-500/30 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center text-2xl">🌍</div>
                  <h3 className="text-2xl font-bold text-gray-900">Remessa Global</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p><strong className="text-gray-900">Exemplo:</strong> Envio de Nova York para Tóquio</p>
                  <div className="bg-green-50 p-4 rounded-lg space-y-2 text-sm text-gray-800 border border-green-200">
                    <p>1. Origem: Estados Unidos</p>
                    <p>2. Destino: Japão</p>
                    <p>3. Valor: US$ 2.000</p>
                    <p>4. Sistema seleciona: Multi-Protocol (melhor taxa)</p>
                    <p>5. Conversão automática JPY → USDT</p>
                  </div>
                  <p className="text-sm text-purple-600 font-semibold">⚡ Tempo: 8 minutos vs. 3 dias (bancos)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-20 bg-gradient-to-br from-gray-100 to-blue-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">
                Tecnologias que Impulsionam
              </h2>
              <p className="text-gray-700 mb-8">Pilares da nossa infraestrutura</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-white border-2 border-purple-500/30 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-3">⛓️</div>
                <h3 className="font-semibold text-gray-900 mb-2">Blockchain</h3>
                <p className="text-sm text-gray-700">Segurança descentralizada</p>
                <p className="text-xs text-purple-600 mt-2 font-medium">Ethereum Network</p>
              </div>
              <div className="text-center p-6 bg-white border-2 border-blue-500/30 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-3">💎</div>
                <h3 className="font-semibold text-gray-900 mb-2">Stablecoins</h3>
                <p className="text-sm text-gray-700">Estabilidade garantida</p>
                <p className="text-xs text-blue-600 mt-2 font-medium">USDT, USDC, DAI</p>
              </div>
              <div className="text-center p-6 bg-white border-2 border-pink-500/30 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-3">🧠</div>
                <h3 className="font-semibold text-gray-900 mb-2">Inteligência Artificial</h3>
                <p className="text-sm text-gray-700">Decisões inteligentes</p>
                <p className="text-xs text-pink-600 mt-2 font-medium">Machine Learning</p>
              </div>
              <div className="text-center p-6 bg-white border-2 border-green-500/30 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-3">🔐</div>
                <h3 className="font-semibold text-gray-900 mb-2">Criptografia</h3>
                <p className="text-sm text-gray-700">Proteção total</p>
                <p className="text-xs text-green-600 mt-2 font-medium">AES-256</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Footer */}
        <section className="py-16 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border-t border-purple-500/30">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">50K+</div>
                <p className="text-white/80 text-sm">Usuários Ativos</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">$10M+</div>
                <p className="text-white/80 text-sm">Em Transações</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">180+</div>
                <p className="text-white/80 text-sm">Países</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">99.9%</div>
                <p className="text-white/80 text-sm">Uptime</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="font-bold text-white mb-4">Produto</h4>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Remessas</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Investimentos</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Carteira Web3</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Preços</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Empresa</h4>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Sobre</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Carreiras</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Contato</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Suporte</h4>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Central de Ajuda</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">API Docs</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Status</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Segurança</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Legal</h4>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Privacidade</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Termos</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition-colors">Cookies</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center">
              <p className="text-gray-400 text-sm">
                © 2024 Plataforma Financeira. Todos os direitos reservados.
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Construído com Next.js, TypeScript e Tailwind CSS
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}



