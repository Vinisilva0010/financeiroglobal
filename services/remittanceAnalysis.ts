// Serviço de Análise de Remessas com IA Mock
// Simula análise inteligente de remessas internacionais

export interface RemittanceAnalysis {
  riskLevel: 'low' | 'medium' | 'high'
  warnings: string[]
  recommendations: RouteRecommendation[]
  estimatedFee: number
  estimatedTime: string
}

export interface RouteRecommendation {
  routeId: string
  method: string
  totalCost: number
  fee: number
  exchangeRate: number
  estimatedTime: string
  recommendation: string
}

export interface RemittanceCheck {
  amount: number
  originCountry?: string
  destinationCountry?: string
  destinationWallet: string
}

// Lista de países classificados como risco alto (hardcoded)
const HIGH_RISK_COUNTRIES = [
  'Afeganistão', 'Coreia do Norte', 'Irã', 'Iraque', 'Líbia',
  'Síria', 'Sudão', 'Somália', 'Venezuela', 'Cuba'
]

// Limites para valores elevados
const HIGH_VALUE_THRESHOLD = 10000 // USD
const VERY_HIGH_VALUE_THRESHOLD = 50000 // USD

/**
 * Analisa uma remessa e gera recomendações
 */
export async function analyzeRemittance(
  data: RemittanceCheck
): Promise<RemittanceAnalysis> {
  const warnings: string[] = []
  let riskLevel: 'low' | 'medium' | 'high' = 'low'

  // 1. Verificar valor elevado
  if (data.amount >= VERY_HIGH_VALUE_THRESHOLD) {
    warnings.push(
      '🚨 ALERTA CRÍTICO: Valores muito elevados (>$50k) exigem validação extra e documentação adicional'
    )
    riskLevel = 'high'
  } else if (data.amount >= HIGH_VALUE_THRESHOLD) {
    warnings.push(
      '⚠️ ATENÇÃO: Valores elevados (>$10k) requerem validação extra. Documentos adicionais podem ser solicitados.'
    )
    riskLevel = 'medium'
  }

  // 2. Verificar países de risco
  if (data.originCountry && HIGH_RISK_COUNTRIES.includes(data.originCountry)) {
    warnings.push(
      `🚨 POSSÍVEL FRAUDE: País de origem "${data.originCountry}" está em lista de alto risco. Transação será verificada com rigor.`
    )
    riskLevel = riskLevel === 'high' ? 'high' : 'high'
  }

  if (data.destinationCountry && HIGH_RISK_COUNTRIES.includes(data.destinationCountry)) {
    warnings.push(
      `🚨 POSSÍVEL FRAUDE: País de destino "${data.destinationCountry}" está em lista de alto risco. Transação requer aprovação manual.`
    )
    riskLevel = 'high'
  }

  // 3. Gerar recomendações de rotas
  const recommendations = generateRouteRecommendations(data)

  // 4. Calcular taxa estimada baseada na rota recomendada
  const bestRoute = recommendations[0]
  const estimatedFee = bestRoute.totalCost - data.amount

  // 5. Estimar tempo baseado no nível de risco
  const estimatedTime = riskLevel === 'high' 
    ? '2-5 dias úteis (requer verificação)' 
    : riskLevel === 'medium'
    ? '1-3 dias úteis'
    : 'Instantâneo - 2 horas'

  return {
    riskLevel,
    warnings,
    recommendations,
    estimatedFee,
    estimatedTime
  }
}

/**
 * Gera recomendações de rotas baseadas no valor e destino
 */
function generateRouteRecommendations(data: RemittanceCheck): RouteRecommendation[] {
  const routes: RouteRecommendation[] = []

  // Rota 1: Blockchain direto (mais rápido, taxa fixa)
  routes.push({
    routeId: 'route_1',
    method: 'Blockchain Direto',
    fee: data.amount * 0.005, // 0.5%
    exchangeRate: 1.0,
    totalCost: data.amount * 1.005,
    estimatedTime: '5-30 minutos',
    recommendation: 'Maior velocidade'
  })

  // Rota 2: Swap DEX (melhor taxa para valores altos)
  routes.push({
    routeId: 'route_2',
    method: 'DEX Swap',
    fee: data.amount * 0.003, // 0.3%
    exchangeRate: 0.998,
    totalCost: data.amount * 1.003,
    estimatedTime: '15-45 minutos',
    recommendation: 'Melhor taxa'
  })

  // Rota 3: Aggregator Multi-Protocol (otimizado)
  routes.push({
    routeId: 'route_3',
    method: 'Multi-Protocol',
    fee: data.amount * 0.004, // 0.4%
    exchangeRate: 0.999,
    totalCost: data.amount * 1.004,
    estimatedTime: '10-30 minutos',
    recommendation: 'Balanceado'
  })

  // Ordenar por melhor custo total
  routes.sort((a, b) => a.totalCost - b.totalCost)

  return routes
}

/**
 * Simula análise de IA para verificar padrões suspeitos
 */
export function checkFraudPattern(
  amount: number,
  destinationWallet: string
): { 
  isSuspicious: boolean
  reasons: string[]
} {
  const reasons: string[] = []

  // Verificar se o endereço está em lista de blacklist conhecida
  const knownBlacklist = [
    '0x0000000000000000000000000000000000000000', // Endereço zero
    '0x1111111111111111111111111111111111111111'  // Endereço suspeito
  ]

  if (knownBlacklist.includes(destinationWallet.toLowerCase())) {
    reasons.push('Endereço de destino está em lista de blacklist')
    return { isSuspicious: true, reasons }
  }

  // Verificar valores suspeitos (múltiplos de valores redondos)
  if (amount % 1000 === 0 && amount > 10000) {
    reasons.push('Valor redondo pode indicar fraude ou lavagem')
  }

  // Verificar padrões comuns de fraude
  const suspiciousAmounts = [9999, 99999, 49999, 4999]
  if (suspiciousAmounts.includes(amount)) {
    reasons.push('Valor pode estar abaixo de limites regulatórios (circumvention)')
  }

  return {
    isSuspicious: reasons.length > 0,
    reasons
  }
}

/**
 * Simula recomendação de IA baseada em histórico
 */
export function getAIRecommendation(
  amount: number,
  userHistory?: {
    totalTransactions: number
    averageAmount: number
  }
): string {
  if (!userHistory) {
    return '✅ Operação aprovada para novos usuários'
  }

  // Se o valor é muito maior que a média do usuário
  if (amount > userHistory.averageAmount * 5) {
    return '⚠️ Recomendação de IA: Valor acima da média do usuário. Aguarde aprovação adicional.'
  }

  // Se o usuário tem histórico longo e confiável
  if (userHistory.totalTransactions > 50 && userHistory.averageAmount > 1000) {
    return '✅ IA Recomenda: Usuário confiável. Aprovação instantânea recomendada.'
  }

  // Se há poucas transações mas valores altos
  if (userHistory.totalTransactions < 5 && amount > 5000) {
    return '⚠️ Recomendação de IA: Histórico limitado. Verificar identidade antes de processar.'
  }

  return '✅ IA aprovou a operação'
}

/**
 * Obtém feedback da IA sobre a remessa
 */
export function getAIFeedback(analysis: RemittanceAnalysis): string {
  const feedbackParts: string[] = []

  feedbackParts.push('🤖 Análise de IA:')

  if (analysis.riskLevel === 'high') {
    feedbackParts.push('🔴 Risco ALTO detectado')
  } else if (analysis.riskLevel === 'medium') {
    feedbackParts.push('🟡 Risco MÉDIO detectado')
  } else {
    feedbackParts.push('🟢 Risco BAIXO - Operação padrão')
  }

  if (analysis.warnings.length > 0) {
    feedbackParts.push(`⚠️ ${analysis.warnings.length} alerta(s) identificado(s)`)
  }

  if (analysis.recommendations.length > 0) {
    const best = analysis.recommendations[0]
    feedbackParts.push(`💰 Melhor rota: ${best.method} (Taxa: ${(best.fee / best.totalCost * 100).toFixed(2)}%)`)
  }

  return feedbackParts.join('\n')
}

