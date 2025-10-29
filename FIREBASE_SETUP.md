# Configuração do Firebase

Este projeto utiliza Firebase Authentication para autenticação de usuários.

## 🔧 Como Configurar

### 1. Criar um Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Defina um nome para o projeto
4. Siga o assistente de configuração

### 2. Configurar Autenticação

1. No console do Firebase, vá em **Authentication** > **Sign-in method**
2. Habilite o provedor **Email/Password**
3. Salve as alterações

### 3. Obter as Credenciais

1. No console do Firebase, vá em **Configurações do projeto** (ícone de engrenagem)
2. Role até **Seus apps**
3. Clique no ícone `</>` para configurar para web
4. Copie as credenciais do objeto `firebaseConfig`

### 4. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key_aqui
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=seu_app_id
```

### 5. Substituir no Código (Alternativa)

Se preferir não usar variáveis de ambiente, edite o arquivo `lib/firebase.ts` e substitua os valores diretamente no objeto `firebaseConfig`.

## 🚀 Pronto para Usar!

Após configurar o Firebase, você poderá:

- ✅ Criar contas de usuários
- ✅ Fazer login
- ✅ Gerenciar autenticação
- ✅ Acessar o dashboard protegido

## 📝 Notas

- O Firebase é gratuito para até 50.000 usuários mensais
- As credenciais são públicas no frontend (é seguro)
- Use o Firestore se quiser salvar dados adicionais do usuário (país, etc.)

