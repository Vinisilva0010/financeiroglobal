import { RemittanceAnalysis } from '@/services/remittanceAnalysis'
import { Button } from './Button'

interface RemittanceAnalysisProps {
  analysis: RemittanceAnalysis
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
}

export function RemittanceAnalysis({
  analysis,
  onConfirm,
  onCancel,
  loading = false
}: RemittanceAnalysisProps) {
  const getRiskColor = () => {
    switch (analysis.riskLevel) {
      case 'high':
        return 'bg-red-50 border-red-500 text-red-900'
      case 'medium':
        return 'bg-yellow-50 border-yellow-500 text-yellow-900'
      case 'low':
        return 'bg-green-50 border-green-500 text-green-900'
    }
  }

  const getRiskIcon = () => {
    switch (analysis.riskLevel) {
      case 'high':
        return '🚨'
      case 'medium':
        return '⚠️'
      case 'low':
        return '✅'
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-blue-600 text-white p-6 rounded-t-2xl">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <span>🤖</span> Análise de IA - Recomendações
          </h3>
          <p className="text-blue-100 text-sm mt-2">
            A análise foi realizada por uma IA integrada simulada. Na versão final, a IA real será utilizada.
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Nível de Risco */}
          <div className={`border-2 rounded-lg p-4 ${getRiskColor()}`}>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-lg flex items-center gap-2">
                  <span className="text-2xl">{getRiskIcon()}</span>
                  Nível de Risco: {analysis.riskLevel.toUpperCase()}
                </h4>
                <p className="text-sm mt-1">
                  {analysis.riskLevel === 'high' && 'Requer atenção imediata'}
                  {analysis.riskLevel === 'medium' && 'Verificação recomendada'}
                  {analysis.riskLevel === 'low' && 'Operação segura'}
                </p>
              </div>
            </div>
          </div>

          {/* Alertas */}
          {analysis.warnings.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                <span>⚠️</span> Alertas Identificados
              </h4>
              <ul className="space-y-2">
                {analysis.warnings.map((warning, index) => (
                  <li key={index} className="text-sm text-red-800 flex items-start gap-2">
                    <span className="flex-shrink-0">•</span>
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Recomendações de Rotas */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
              <span>🛣️</span> Rotas Recomendadas (Menor Custo)
            </h4>
            <div className="space-y-3">
              {analysis.recommendations.map((route, index) => (
                <div
                  key={route.routeId}
                  className={`bg-white rounded-lg p-4 border-2 ${
                    index === 0 ? 'border-primary-500 shadow-md' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {index === 0 && (
                        <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
                          MELHOR
                        </span>
                      )}
                      <h5 className="font-semibold text-gray-800">{route.method}</h5>
                    </div>
                    <span className="text-sm font-bold text-primary-600">
                      ${route.totalCost.toFixed(2)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                    <div>
                      <span className="font-medium">Taxa: </span>
                      <span>${route.fee.toFixed(2)} ({(route.fee / route.totalCost * 100).toFixed(2)}%)</span>
                    </div>
                    <div>
                      <span className="font-medium">Tempo: </span>
                      <span>{route.estimatedTime}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {route.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Resumo */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-bold text-gray-800 mb-3">📊 Resumo da Análise</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Tempo estimado:</span>
                <span className="font-semibold">{analysis.estimatedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxa estimada:</span>
                <span className="font-semibold">${analysis.estimatedFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-300 pt-2">
                <span className="font-bold text-gray-800">Status IA:</span>
                <span className="font-bold text-green-600">
                  {analysis.riskLevel === 'low' ? '✓ Aprovado' : analysis.riskLevel === 'medium' ? '⚠ Verificação' : '⚠ Requer Aprovação'}
                </span>
              </div>
            </div>
          </div>

          {/* Nota sobre IA */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-xs text-purple-800 flex items-start gap-2">
              <span className="text-lg">🤖</span>
              <span>
                <strong>Nota:</strong> Esta análise é simulada localmente. Na versão final, será feita por IA integrada
                que analisará padrões de fraude, histórico do usuário, e recomendará a melhor rota de transferência
                baseada em machine learning e dados em tempo real.
              </span>
            </p>
          </div>

          {/* Botões */}
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={onCancel}
              disabled={loading}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={onConfirm}
              disabled={loading}
              className="flex-1"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block animate-spin">⏳</span>
                  Processando...
                </span>
              ) : (
                'Confirmar e Enviar'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

