# Sistema de Análise de IA - Remessas

Sistema completo de análise inteligente de remessas com detecção de fraude e recomendação de rotas.

## 🤖 Funcionalidades Implementadas

### ✅ Análise de Valores Elevados

O sistema alerta automaticamente sobre valores elevados:

- **Valores > $50,000**: 🚨 Alerta CRÍTICO
  - Exige validação extra
  - Documentação adicional obrigatória
  - Status: Risco ALTO

- **Valores > $10,000**: ⚠️ Atenção
  - Validação extra recomendada
  - Documentos podem ser solicitados
  - Status: Risco MÉDIO

- **Valores < $10,000**: ✅ Normal
  - Processamento padrão
  - Status: Risco BAIXO

### ✅ Verificação de Países de Risco

Lista hardcoded de países classificados como alto risco:

```typescript
const HIGH_RISK_COUNTRIES = [
  'Afeganistão', 'Coreia do Norte', 'Irã', 'Iraque', 'Líbia',
  'Síria', 'Sudão', 'Somália', 'Venezuela', 'Cuba'
]
```

**Comportamento:**
- País de origem em lista → 🚨 POSSÍVEL FRAUDE
- País de destino em lista → 🚨 Requer aprovação manual
- Ambos em lista → Risco ALTO

### ✅ Recomendação de Rotas

Sistema simula comparação de 3 rotas diferentes:

#### **Rota 1: Blockchain Direto** ⚡
- Taxa: 0.5%
- Tempo: 5-30 minutos
- Recomendação: Maior velocidade

#### **Rota 2: DEX Swap** 💰
- Taxa: 0.3%
- Tempo: 15-45 minutos
- Recomendação: Melhor taxa (menor custo)

#### **Rota 3: Multi-Protocol** ⚖️
- Taxa: 0.4%
- Tempo: 10-30 minutos
- Recomendação: Balanceado (melhor custo-benefício)

**Ordenação automática por menor custo total**

### ✅ Detecção de Padrões Suspeitos

Função `checkFraudPattern()` verifica:

- Endereços em blacklist conhecida
- Valores redondos suspeitos (>$10k)
- Valores abaixo de limites regulatórios (circumvention)
- Padrões comuns de fraude

### ✅ Análise de IA com Histórico

Função `getAIRecommendation()` analisa:

- Número de transações do usuário
- Valor médio das transações
- Consistência com perfil do usuário
- Recomendações personalizadas

## 📊 Fluxo do Sistema

### 1. Usuário Preenche Formulário
- Valor, carteira destino, mensagem, investimento %

### 2. Clique em "Analisar e Enviar"
- Sistema dispara análise de IA

### 3. Análise de Risco
```
- Verifica valor → Alerta se elevado
- Verifica país origem → Alerta se risco
- Verifica país destino → Alerta se risco
- Verifica padrões suspeitos → Alerta se detectado
```

### 4. Comparação de Rotas
```
- Calcula 3 rotas diferentes
- Ordena por menor custo
- Seleciona melhor opção
```

### 5. Modal de Análise
- Exibe resultado completo
- Mostra nível de risco
- Lista alertas
- Apresenta rotas recomendadas
- Calcula tempo e taxa estimados

### 6. Decisão do Usuário
- **Cancelar**: Volta ao formulário
- **Confirmar**: Processa a remessa

## 🎨 Interface do Modal

### Nível de Risco
```
🟢 Risco BAIXO - Operação segura
🟡 Risco MÉDIO - Verificação recomendada
🔴 Risco ALTO - Requer atenção imediata
```

### Alertas
- Lista todos os alertas identificados
- Ícones visuais para cada tipo
- Descrição clara do risco

### Rotas Recomendadas
- Cards com melhor rota destacada
- Comparação lado a lado
- Melhor opção marcada com badge
- Taxa, tempo e recomendação

### Resumo
- Tempo estimado
- Taxa estimada
- Status da IA (Aprovado/Verificação/Requer Aprovação)

## 🔍 Exemplos de Análise

### Exemplo 1: Valor Elevado
```json
{
  "amount": 25000,
  "riskLevel": "medium",
  "warnings": [
    "⚠️ ATENÇÃO: Valores elevados (>$10k) requerem validação extra"
  ],
  "recommendations": [...]
}
```

### Exemplo 2: País de Risco
```json
{
  "destinationCountry": "Irã",
  "riskLevel": "high",
  "warnings": [
    "🚨 POSSÍVEL FRAUDE: País de destino 'Irã' está em lista de alto risco"
  ]
}
```

### Exemplo 3: Valor Muito Alto
```json
{
  "amount": 75000,
  "riskLevel": "high",
  "warnings": [
    "🚨 ALERTA CRÍTICO: Valores muito elevados (>$50k) exigem validação extra"
  ]
}
```

## 📁 Arquivos

### `services/remittanceAnalysis.ts`
- `analyzeRemittance()` - Função principal de análise
- `generateRouteRecommendations()` - Gera rotas
- `checkFraudPattern()` - Detecta padrões suspeitos
- `getAIRecommendation()` - Recomendação com histórico
- `getAIFeedback()` - Feedback formatado

### `components/RemittanceAnalysis.tsx`
- Modal de exibição da análise
- Interface visual completa
- Botões de ação (Confirmar/Cancelar)

### `components/RemittanceForm.tsx` (Atualizado)
- Integração com análise
- Botão "Analisar e Enviar"
- Estado de análise
- Modal condicional

## 🚀 Como Testar

### Teste 1: Valor Normal
1. Valor: `500`
2. Resultado: Risco BAIXO, sem alertas

### Teste 2: Valor Elevado
1. Valor: `15000`
2. Resultado: Risco MÉDIO, alerta de validação extra

### Teste 3: Valor Muito Alto
1. Valor: `75000`
2. Resultado: Risco ALTO, alerta crítico

### Teste 4: País de Risco
1. País: "Irã" ou "Coreia do Norte"
2. Resultado: Risco ALTO, alerta de fraude

## 🔐 Nota sobre IA Real

A análise atual é **simulada localmente**. Na versão final:

- ✅ IA real integrada (OpenAI/Claude)
- ✅ Machine Learning com histórico
- ✅ Dados em tempo real de blacklists
- ✅ Análise comportamental avançada
- ✅ Recomendações baseadas em ML
- ✅ Detecção de fraudes com alta precisão

O modal inclui aviso claro de que a análise é simulada e que na versão final será feita por IA integrada.

## 📖 Referências

- [Fraud Detection Patterns](https://en.wikipedia.org/wiki/Fraud_detection)
- [AML (Anti-Money Laundering)](https://en.wikipedia.org/wiki/Anti-money_laundering)
- [Risk Assessment](https://en.wikipedia.org/wiki/Risk_assessment)

