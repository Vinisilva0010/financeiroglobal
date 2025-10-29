# Web3 Integration - MetaMask & WalletConnect

Este projeto inclui integração completa com carteiras Web3 usando **ethers.js**.

## 🚀 Recursos Implementados

### ✅ Funcionalidades

- ✅ Conexão com MetaMask
- ✅ Exibição de endereço da carteira
- ✅ Busca de saldo USDT na rede Ethereum
- ✅ Suporte para Mainnet e Testnet (Sepolia)
- ✅ Interface intuitiva e responsiva
- ✅ Persistência de conexão (mantém conectado após reload)
- ✅ Copiar endereço para clipboard
- ✅ Detecção automática de rede

### 📦 Bibliotecas Utilizadas

- **ethers.js v6** - Biblioteca para interagir com a blockchain Ethereum

## 🔧 Como Usar

### 1. Instalar MetaMask

Se você ainda não tem a MetaMask instalada:

1. Acesse [metamask.io](https://metamask.io/)
2. Baixe e instale a extensão no seu navegador
3. Crie uma nova carteira ou importe uma existente

### 2. Usar a Plataforma

#### **Para Usar na Mainnet:**
1. Conecte sua carteira MetaMask
2. Certifique-se de estar na rede **Ethereum Mainnet**
3. O componente buscará automaticamente seu saldo USDT

#### **Para Testar na Testnet (Recomendado para testes):**
1. Conecte sua carteira MetaMask
2. Adicione a rede **Sepolia Testnet** se ainda não tiver
   - Network Name: Sepolia
   - RPC URL: https://rpc.sepolia.org
   - Chain ID: 11155111
   - Currency Symbol: ETH
3. Obtenha ETH de teste em [Sepolia Faucet](https://sepoliafaucet.com/)
4. O componente detectará automaticamente e buscará USDT na testnet

### 3. Interagir com o Componente

O componente `WalletConnect` está integrado na página do Dashboard:

- **Antes de conectar**: Mostra botão para conectar MetaMask
- **Após conectar**: Exibe:
  - Endereço completo da carteira (com botão copiar)
  - Rede conectada (Mainnet/Sepolia)
  - Saldo USDT formatado
  - Botão para desconectar

## 📋 Endereços de Contratos

### Ethereum Mainnet
- **USDT**: `0xdAC17F958D2ee523a2206206994597C13D831ec7`
- **USDC**: `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48`
- **DAI**: `0x6B175474E89094C44Da98b954EedeAC495271d0F`

### Sepolia Testnet
- **USDT**: `0xaA8E23Fb1079EA71e0a56F48a2aA51851D8433D0`
- **USDC**: `0x6f14C02fE1F783112c6Fe5dC1Fe6CA838C1E8f3d`
- **DAI**: `0x3e622317f8C93f7328350cF0B56d9eD4C620C5d6`

## 🎯 Arquitetura

### Componente: `components/WalletConnect.tsx`

```typescript
// Funcionalidades principais:
- connectWallet() - Conecta com MetaMask
- disconnectWallet() - Desconecta carteira
- Busca automática de saldo USDT
- Detecção de rede (Mainnet/Testnet)
- Formatação de endereço e saldo
```

### Configuração: `lib/web3.ts`

```typescript
// Inclui:
- Endereços de contratos
- ABI dos tokens ERC-20
- Funções utilitárias
- Helpers para formatação
```

## 🔐 Segurança

### ✅ Boas Práticas Implementadas

- ✅ Conexão via solicitação explícita do usuário
- ✅ Verificação de existência da MetaMask
- ✅ Tratamento de erros robusto
- ✅ Não armazena chaves privadas
- ✅ Endereços só são copiados com ação explícita do usuário

### ⚠️ Avisos Importantes

- **NUNCA** compartilhe sua seed phrase
- **SEMPRE** verifique a rede antes de fazer transações
- **ATENÇÃO** com contratos maliciosos
- Use **Sepolia Testnet** para testes

## 📚 Próximos Passos (Futuro)

### WalletConnect Support

Para adicionar suporte ao WalletConnect:

```bash
npm install @web3modal/ethers
```

- Implementar seleção de carteira
- Suportar múltiplos provedores
- Adicionar QR Code para mobile wallets

### Funcionalidades Adicionais

- [ ] Enviar tokens (transferência)
- [ ] Trocar tokens (swap)
- [ ] Histórico de transações
- [ ] Múltiplas redes (Polygon, BSC)
- [ ] NFTs support

## 🐛 Troubleshooting

### "MetaMask não encontrada"
- Instale a extensão MetaMask no navegador
- Recarregue a página

### Saldo aparece como 0
- Verifique se está na rede correta
- Confirme que tem USDT na carteira
- Na testnet, pegue tokens de teste

### Erro ao conectar
- Desconecte e reconecte a carteira
- Limpe o cache do navegador
- Verifique permissões da MetaMask

## 📖 Referências

- [Ethers.js Documentation](https://docs.ethers.org/v6/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Sepolia Testnet](https://sepolia.dev/)
- [USDT Contract](https://etherscan.io/token/0xdac17f958d2ee523a2206206994597c13d831ec7)

