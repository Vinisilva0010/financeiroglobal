# 💰 Plataforma Financeira 

Plataforma completa para remessas internacionais, pagamentos e micro-investimentos com integração Web3, Firebase Authentication e análise de IA para antifraude.

## 🚀 Funcionalidades Principais

### 🔐 Autenticação
- ✅ Cadastro de usuários com Firebase Authentication
- ✅ Login com e-mail e senha
- ✅ Logout com limpeza de sessão
- ✅ Proteção de rotas autenticadas
- ✅ Validação de formulários e tratamento de erros

### 💸 Remessas Internacionais
- ✅ Formulário de envio de remessa
- ✅ Validação de endereços Ethereum
- ✅ Campos: valor, carteira de destino, mensagem, micro-investimento
- ✅ Simulação de transações Web3
- ✅ Análise de IA para antifraude e recomendação de rotas
- ✅ Armazenamento no Firestore

### 🤖 Análise de IA Antifraude
- ✅ Detecção de valores elevados
- ✅ Verificação de países de risco (lista hardcoded)
- ✅ Sugestão de 3 rotas de transferência com taxas variadas
- ✅ Cálculo automático de custos e tempos estimados
- ✅ Modal de análise pré-envio
- ✅ Classificação de risco (Baixo/Médio/Alto)

### 👛 Carteira Web3
- ✅ Conexão com MetaMask
- ✅ Exibição de endereço da carteira
- ✅ Busca de saldo USDT na blockchain
- ✅ Suporte para Ethereum Mainnet e Sepolia Testnet
- ✅ Formatação de valores e endereços
- ✅ Detecção automática de rede

### 💼 Micro-investimentos
- ✅ Visualização de portfolio com múltiplos ativos
- ✅ Saldo total, total investido e lucros
- ✅ Rentabilidade em porcentagem
- ✅ Histórico de transações
- ✅ Sugestões de IA para rebalanceamento
- ✅ Modal de saque para carteira conectada

### 📊 Dashboard
- ✅ Painel de controle completo
- ✅ Informações do usuário
- ✅ Conexão com carteira Web3
- ✅ Estatísticas de transações
- ✅ Ações rápidas para principais funcionalidades
- ✅ Interface responsiva e moderna

## 🛠️ Tecnologias

### Frontend
- **Next.js 14** - Framework React para produção
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utility-first
- **React 18** - Biblioteca de UI

### Backend & Banco de Dados
- **Firebase Authentication** - Autenticação de usuários
- **Firestore** - Banco de dados NoSQL
- **Firebase SDK** - Integração completa

### Blockchain & Web3
- **Ethers.js v6** - Interação com blockchain Ethereum
- **MetaMask Integration** - Carteira Web3
- **USDT Contract** - Contratos de tokens

### Análise de Dados
- **Mock IA** - Sistema simulado de análise antifraude
- **ML Ready** - Preparado para integração com APIs de IA reais

## 📁 Estrutura do Projeto

```
desafio1/
├── components/              # Componentes React
│   ├── Button.tsx          # Botão reutilizável
│   ├── Card.tsx            # Card genérico
│   ├── WalletConnect.tsx   # Conexão com carteira Web3
│   ├── RemittanceForm.tsx  # Formulário de remessa
│   ├── RemittanceAnalysis.tsx # Modal de análise de IA
│   └── index.ts            # Exports
├── lib/                    # Utilitários e configurações
│   ├── firebase.ts         # Configuração Firebase
│   ├── web3.ts             # Configuração Web3
│   ├── utils.ts            # Funções auxiliares
│   ├── validators.ts       # Validadores
│   └── index.ts            # Exports
├── pages/                  # Páginas e rotas
│   ├── index.tsx           # Página inicial
│   ├── signup.tsx          # Cadastro
│   ├── login.tsx           # Login
│   ├── dashboard.tsx       # Dashboard principal
│   ├── remittance.tsx      # Enviar remessa
│   ├── investments.tsx     # Micro-investimentos
│   ├── web3-demo.tsx       # Demo Web3
│   ├── _app.tsx            # App wrapper
│   └── _document.tsx       # Document HTML
├── services/               # Lógica de negócio
│   ├── remittance.ts       # Serviços de remessa
│   ├── remittanceAnalysis.ts # Análise antifraude
│   ├── api.ts              # API HTTP
│   ├── blockchain.ts       # Serviços blockchain
│   └── index.ts            # Exports
├── styles/                 # Estilos globais
│   └── globals.css         # Tailwind + custom
└── public/                 # Arquivos estáticos
```

## 🚀 Como Usar

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn
- Conta Firebase (opcional para testar)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/desafio1.git

# Entre na pasta
cd desafio1

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

### Configuração Firebase (Opcional)

O projeto já vem com credenciais configuradas. Para usar seu próprio projeto:

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Crie um projeto ou use existente
3. Habilite Authentication > Email/Password
4. Crie arquivo `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_project_id
# ... outras variáveis
```

## 🎯 Funcionalidades Detalhadas

### 1. Página Inicial (`/`)
- Hero section com call-to-action
- Onboarding visual com 4 passos
- Seção de features
- Stack tecnológico
- Design moderno e responsivo

### 2. Cadastro (`/signup`)
- Campos: nome, e-mail, senha, país
- Validação completa
- Integração Firebase Authentication
- Tratamento de erros
- Redireciona para dashboard

### 3. Login (`/login`)
- Login com e-mail e senha
- Validação de credenciais
- Esqueceu senha (UI pronta)
- Lembrar-me
- Redireciona para dashboard

### 4. Dashboard (`/dashboard`)
- Proteção de rota
- Informações do usuário
- Conexão com carteira Web3
- Estatísticas de conta
- Ações rápidas
- Histórico de atividades

### 5. Enviar Remessa (`/remittance`)
- Formulário completo de remessa
- Validação de endereço Ethereum
- Análise de IA pré-envio
- Recomendação de rotas
- Cálculo automático de valores
- Salvamento no Firestore

### 6. Micro-investimentos (`/investments`)
- Portfolio com múltiplos ativos
- Estatísticas de desempenho
- Sugestões de IA para rebalanceamento
- Histórico de transações
- Modal de saque

### 7. Web3 Demo (`/web3-demo`)
- Demonstração de integração ethers.js
- Exemplos de código
- Testes de conexão
- Documentação interativa

## 🤖 Sistema de Análise de IA

### Antifraude
- ✅ Verificação de valores elevados (>$10k)
- ✅ Detecção de países de risco
- ✅ Análise de padrões suspeitos
- ✅ Classificação de risco (3 níveis)

### Recomendação de Rotas
- ✅ Geração de 3 rotas alternativas
- ✅ Cálculo automático de taxas
- ✅ Estimativa de tempo
- ✅ Ordenação por melhor custo

### Status Atual
**Mock/simulação** - Pronto para integração com APIs reais de IA

## 🔐 Segurança

- ✅ Firebase Authentication
- ✅ Proteção de rotas
- ✅ Validação de inputs
- ✅ Sanitização de dados
- ✅ Tokens seguros
- ✅ Firestore Security Rules

## 📱 Responsividade

- ✅ Mobile First Design
- ✅ Breakpoints otimizados
- ✅ Touch-friendly
- ✅ Adaptive layouts
- ✅ PWA Ready

## 🎨 Design System

### Cores
- **Primary**: Blue (#0284c7)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Danger**: Red (#ef4444)

### Componentes
- Botões (primary, secondary)
- Cards
- Modals
- Forms
- Tables

## 📄 Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento
npm run build    # Build produção
npm start        # Servidor produção
npm run lint     # Linter
```

## 🌐 Deploy

### Vercel (Recomendado)
```bash
vercel
```

### Outras Plataformas
- Build: `npm run build`
- Start: `npm start`

## 📚 Documentação Adicional

- `FIREBASE_CONFIG.md` - Configuração Firebase
- `WEB3_SETUP.md` - Configuração Web3
- `REMITTANCE_SYSTEM.md` - Sistema de remessas
- `AI_ANALYSIS.md` - Análise de IA
- `IA_ANTIFRAUDE_IMPLEMENTACAO.md` - Antifraude IA

## 🤝 Contribuição

Este é um projeto de demonstração. Para contribuir:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona NovaFuncionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido como parte do Desafio 1 - Plataforma Financeira

## 🙏 Agradecimentos

- Firebase
- Next.js
- Ethers.js
- Tailwind CSS
- MetaMask

---

## 🎯 Próximos Passos

- [ ] Integração com IA real (OpenAI/Claude)
- [ ] Gráficos de performance
- [ ] Histórico completo de transações
- [ ] Notificações push
- [ ] App mobile (React Native)
- [ ] Multi-wallet support (WalletConnect)
- [ ] Integração com smart contracts
- [ ] Suporte a múltiplas redes (Polygon, BSC)

---

**Desenvolvido com ❤️ usando Next.js, TypeScript e Tailwind CSS**
