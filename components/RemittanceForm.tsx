import { useState } from 'react'
import { Button } from './Button'
import { auth } from '@/lib/firebase'
import { createRemittance, simulateWeb3Transfer } from '@/services/remittance'
import { analyzeRemittance } from '@/services/remittanceAnalysis'
import { RemittanceAnalysis as RemittanceAnalysisType } from '@/services/remittanceAnalysis'
import { RemittanceAnalysis } from './RemittanceAnalysis'
import { ethers } from 'ethers'

interface RemittanceFormProps {
  onSuccess?: () => void
}

export function RemittanceForm({ onSuccess }: RemittanceFormProps) {
  const [formData, setFormData] = useState({
    amount: '',
    destinationWallet: '',
    message: '',
    investmentPercentage: '0'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [transactionHash, setTransactionHash] = useState('')
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [analysis, setAnalysis] = useState<RemittanceAnalysisType | null>(null)
  const [analyzing, setAnalyzing] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateEthereumAddress = (address: string): boolean => {
    try {
      return ethers.isAddress(address)
    } catch {
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Validações
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setError('Valor inválido')
      return
    }

    if (!formData.destinationWallet || !validateEthereumAddress(formData.destinationWallet)) {
      setError('Endereço de carteira inválido')
      return
    }

    const investmentPercentage = parseInt(formData.investmentPercentage)
    if (investmentPercentage < 0 || investmentPercentage > 100) {
      setError('Percentual de investimento inválido')
      return
    }

    // Primeiro, fazer análise de IA
    setAnalyzing(true)
    try {
      const analysisResult = await analyzeRemittance({
        amount: parseFloat(formData.amount),
        destinationWallet: formData.destinationWallet,
        originCountry: typeof window !== 'undefined' ? localStorage.getItem('userCountry') || undefined : undefined
      })
      
      setAnalysis(analysisResult)
      setShowAnalysis(true)
      setAnalyzing(false)
    } catch (err: any) {
      setError('Erro ao analisar remessa')
      setAnalyzing(false)
    }
  }

  const handleConfirmRemittance = async () => {
    if (!analysis) return

    setShowAnalysis(false)
    setLoading(true)

    try {
      const user = auth.currentUser
      if (!user) {
        throw new Error('Usuário não autenticado')
      }

      const amount = parseFloat(formData.amount)
      const investmentPercent = parseInt(formData.investmentPercentage)

      // Obter rede conectada (se houver)
      let network = 'ethereum'
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum)
          const networkInfo = await provider.getNetwork()
          network = networkInfo.name
        } catch (err) {
          console.warn('Não foi possível detectar rede:', err)
        }
      }

      // Simular transferência Web3
      const transferResult = await simulateWeb3Transfer(
        amount,
        formData.destinationWallet,
        network
      )

      if (!transferResult.success) {
        throw new Error(transferResult.error || 'Erro na transferência')
      }

      // Registrar no Firestore
      const remittanceId = await createRemittance({
        userId: user.uid,
        userEmail: user.email || '',
        amount,
        destinationWallet: formData.destinationWallet,
        message: formData.message || undefined,
        investmentPercentage: investmentPercent,
        network,
        transactionHash: transferResult.transactionHash
      })

      setTransactionHash(transferResult.transactionHash!)
      setSuccess(true)

      // Resetar formulário
      setFormData({
        amount: '',
        destinationWallet: '',
        message: '',
        investmentPercentage: '0'
      })

      // Callback de sucesso
      if (onSuccess) {
        onSuccess()
      }

      // Ocultar mensagem de sucesso após 5 segundos
      setTimeout(() => {
        setSuccess(false)
        setTransactionHash('')
      }, 5000)

    } catch (err: any) {
      setError(err.message || 'Erro ao processar remessa')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Remessa Enviada com Sucesso!
          </h3>
          <p className="text-gray-600 mb-4">
            Sua transferência foi processada e registrada
          </p>
          {transactionHash && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-xs text-gray-600 mb-2">Hash da Transação:</p>
              <p className="font-mono text-sm text-gray-800 break-all">
                {transactionHash}
              </p>
            </div>
          )}
          <Button
            variant="primary"
            onClick={() => {
              setSuccess(false)
              setTransactionHash('')
            }}
            fullWidth
          >
            Nova Remessa
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
        <span>💸</span> Enviar Remessa
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Envie dinheiro para qualquer endereço blockchain
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Valor */}
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
            Valor a Enviar (USD)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
              $
            </span>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className="input-field pl-8"
              placeholder="0.00"
              step="0.01"
              min="0.01"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Valor mínimo: $1.00
          </p>
        </div>

        {/* Carteira de Destino */}
        <div>
          <label htmlFor="destinationWallet" className="block text-sm font-medium text-gray-700 mb-2">
            Carteira de Destino
          </label>
          <input
            type="text"
            id="destinationWallet"
            name="destinationWallet"
            value={formData.destinationWallet}
            onChange={handleChange}
            className="input-field font-mono"
            placeholder="0x..."
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Endereço Ethereum válido
          </p>
        </div>

        {/* Mensagem Opcional */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Mensagem (Opcional)
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="input-field h-24 resize-none"
            placeholder="Adicione uma mensagem para o destinatário..."
            maxLength={200}
          />
          <p className="text-xs text-gray-500 mt-1">
            {formData.message.length}/200 caracteres
          </p>
        </div>

        {/* Percentual de Micro-investimento */}
        <div>
          <label htmlFor="investmentPercentage" className="block text-sm font-medium text-gray-700 mb-2">
            Micro-investimento
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              id="investmentPercentage"
              name="investmentPercentage"
              value={formData.investmentPercentage}
              onChange={handleChange}
              min="0"
              max="100"
              step="5"
              className="flex-1"
            />
            <span className="text-2xl font-bold text-primary-600 w-16 text-right">
              {formData.investmentPercentage}%
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Investir automaticamente uma porcentagem do valor
          </p>
          <div className="mt-2 flex gap-2">
            {[0, 10, 25, 50, 100].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setFormData({ ...formData, investmentPercentage: val.toString() })}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  formData.investmentPercentage === val.toString()
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {val}%
              </button>
            ))}
          </div>
        </div>

        {/* Resumo */}
        {formData.amount && parseFloat(formData.amount) > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Resumo da Remessa</h4>
            <div className="space-y-1 text-sm text-blue-800">
              <div className="flex justify-between">
                <span>Valor total:</span>
                <span className="font-bold">${parseFloat(formData.amount || '0').toFixed(2)}</span>
              </div>
              {formData.investmentPercentage !== '0' && (
                <div className="flex justify-between">
                  <span>Para investimento ({formData.investmentPercentage}%):</span>
                  <span className="font-semibold">
                    ${(parseFloat(formData.amount || '0') * (parseInt(formData.investmentPercentage) / 100)).toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-blue-200 pt-1 mt-1">
                <span>Enviado ao destinatário:</span>
                <span className="font-bold">
                  ${(parseFloat(formData.amount || '0') * (1 - parseInt(formData.investmentPercentage) / 100)).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Botão Enviar */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={loading || analyzing}
          className="py-3 text-lg"
        >
          {analyzing ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block animate-spin">⏳</span>
              Analisando com IA...
            </span>
          ) : loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block animate-spin">⏳</span>
              Processando...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <span>🤖</span>
              Analisar e Enviar Remessa
            </span>
          )}
        </Button>
      </form>

      {/* Informações de Segurança */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-start gap-2 text-xs text-gray-600">
          <span>🔒</span>
          <p>
            <strong>Importante:</strong> Esta é uma simulação. Em produção, a transação será executada na blockchain.
            Certifique-se de verificar o endereço de destino antes de confirmar.
          </p>
        </div>
      </div>

      {/* Modal de Análise de IA */}
      {showAnalysis && analysis && (
        <RemittanceAnalysis
          analysis={analysis}
          onConfirm={handleConfirmRemittance}
          onCancel={() => {
            setShowAnalysis(false)
            setAnalysis(null)
          }}
          loading={loading}
        />
      )}
    </div>
  )
}

// Tipagem para window.ethereum
declare global {
  interface Window {
    ethereum?: any
  }
}

