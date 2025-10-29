# Sistema de Remessas - Documentação

Sistema completo para envio de remessas internacionais com integração Web3 e Firestore.

## 🎯 Funcionalidades Implementadas

### ✅ Formulário de Remessa

O formulário inclui todos os campos solicitados:

- **Valor a Enviar (USD)**: Campo numérico com validação de valor mínimo
- **Carteira de Destino**: Validação de endereço Ethereum válido
- **Mensagem Opcional**: Campo de texto com limite de 200 caracteres
- **Micro-investimento**: Slider de 0-100% com botões rápidos

### ✅ Validações

- ✅ Valor maior que zero
- ✅ Endereço Ethereum válido (usando ethers.js)
- ✅ Percentual de investimento entre 0-100%
- ✅ Mensagem com limite de caracteres
- ✅ Verificação de autenticação

### ✅ Simulação Web3

A simulação de transferência inclui:

- ✅ Geração de hash de transação fake
- ✅ Detecção automática de rede conectada
- ✅ Simulação de delay de 2 segundos
- ✅ Tratamento de erros

### ✅ Firestore Integration

O registro no Firestore salva:

- ✅ ID do usuário
- ✅ Email do usuário
- ✅ Valor da remessa
- ✅ Carteira de destino
- ✅ Mensagem (se fornecida)
- ✅ Percentual de investimento
- ✅ Status da transação
- ✅ Hash da transação
- ✅ Rede blockchain
- ✅ Timestamp

## 📁 Estrutura de Arquivos

### Serviço: `services/remittance.ts`

```typescript
// Funções principais
- createRemittance() // Registra no Firestore
- simulateWeb3Transfer() // Simula transferência
- updateRemittanceStatus() // Atualiza status
```

### Componente: `components/RemittanceForm.tsx`

```typescript
// Funcionalidades
- Validação de formulário
- Cálculo de valores
- Simulação de transferência
- Registro no Firestore
- Feedback visual
- Estados de loading/success/error
```

### Página: `pages/remittance.tsx`

- Página dedicada para envio de remessas
- Layout limpo e profissional
- Informações sobre o processo
- Integração com autenticação

## 🎨 Características Visuais

### Design

- ✅ Interface moderna e intuitiva
- ✅ Cards informativos
- ✅ Resumo dinâmico da transação
- ✅ Feedback visual de sucesso/erro
- ✅ Animações suaves
- ✅ Responsivo para mobile

### Elementos Interativos

- ✅ Slider para percentual de investimento
- ✅ Botões rápidos de seleção (%)
- ✅ Contador de caracteres
- ✅ Estado de loading com spinner
- ✅ Mensagem de sucesso com hash

## 💾 Modelo de Dados no Firestore

### Coleção: `remittances`

```typescript
{
  userId: string
  userEmail: string
  amount: number
  destinationWallet: string
  message?: string
  investmentPercentage: number
  status: 'pending' | 'completed' | 'failed'
  transactionHash?: string
  createdAt: Timestamp
  network?: string
}
```

## 🔄 Fluxo do Sistema

### 1. Preenchimento do Formulário

- Usuário preenche valor, endereço, mensagem
- Seleciona percentual de investimento
- Visualiza resumo da remessa

### 2. Validação

- Campos são validados
- Endereço Ethereum é verificado
- Valores são calculados

### 3. Simulação

- Simula transferência Web3
- Gera hash de transação fake
- Detecta rede blockchain

### 4. Registro

- Salva dados no Firestore
- Registra com status 'pending'
- Inclui hash e timestamp

### 5. Feedback

- Mostra mensagem de sucesso
- Exibe hash da transação
- Oferece opção de nova remessa

## 🚀 Como Usar

### 1. Acessar

Navegue até `/remittance` no dashboard ou clicando em "Enviar Remessa" nas ações rápidas.

### 2. Preencher Formulário

- Digite o valor em USD
- Cole o endereço da carteira de destino
- (Opcional) Adicione uma mensagem
- (Opcional) Selecione % para micro-investimento

### 3. Revisar

O resumo mostra automaticamente:
- Valor total
- Valor para investimento (se houver)
- Valor enviado ao destinatário

### 4. Enviar

Clique em "Enviar Remessa" para processar.

### 5. Confirmar

Aguarde o processamento (2 segundos de simulação) e confirme o hash da transação.

## 🔐 Segurança

### ✅ Implementado

- ✅ Validação de endereços Ethereum
- ✅ Verificação de autenticação
- ✅ Validação de valores
- ✅ Sanitização de inputs

### ⚠️ Em Produção

- ⚠️ Conectar smart contract real
- ⚠️ Implementar assinatura de transações
- ⚠️ Validar balance antes de enviar
- ⚠️ Implementar rate limiting
- ⚠️ Adicionar logs de auditoria

## 🔌 Integração Futura com Smart Contract

Para conectar a um smart contract real:

```typescript
// Substituir simulateWeb3Transfer por:
import { ethers } from 'ethers'

async function sendRemittance(amount: string, destination: string) {
  const signer = await provider.getSigner()
  const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)
  
  const tx = await contract.sendRemittance(
    destination,
    ethers.parseEther(amount),
    { value: ethers.parseEther(fee) }
  )
  
  const receipt = await tx.wait()
  return receipt.transactionHash
}
```

## 📊 Próximas Melhorias

- [ ] Histórico de remessas
- [ ] Gráficos de transações
- [ ] Exportar comprovante
- [ ] Agendamento de remessas
- [ ] Múltiplas moedas suportadas
- [ ] Conversão de moedas
- [ ] Templates de destinatários
- [ ] Favoritos

## 🐛 Troubleshooting

### "Endereço inválido"
- Certifique-se de que o endereço começa com `0x`
- Verifique se tem 42 caracteres
- Use um endereço Ethereum válido

### "Erro ao processar remessa"
- Verifique sua conexão com a internet
- Confirme que está autenticado
- Verifique se o Firestore está configurado

### Firestore não salva
- Verifique as credenciais do Firebase
- Confirme que a coleção 'remittances' existe
- Verifique as regras de segurança do Firestore

## 📖 Referências

- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [ERC-20 Tokens](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/)

