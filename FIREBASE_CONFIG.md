# Configuração Firebase Authentication

Este projeto já possui a configuração completa do Firebase Authentication implementada.

## ✅ O que já está implementado

### 1. **Firebase SDK Instalado**
O pacote `firebase` já está instalado e configurado no projeto.

### 2. **Configuração em `/lib/firebase.ts`**

O arquivo `lib/firebase.ts` já está configurado com suas credenciais Firebase:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyCWcJqfCjtYviGAR0ab3G6Qchlq_9EZwDQ",
  authDomain: "plataforma-financeira-72e87.firebaseapp.com",
  projectId: "plataforma-financeira-72e87",
  storageBucket: "plataforma-financeira-72e87.firebasestorage.app",
  messagingSenderId: "128805783906",
  appId: "1:128805783906:web:ae323d9b77b52bae26043b",
  measurementId: "G-ZC810R0LCP"
}
```

### 3. **Formulário de Cadastro** (`/pages/signup.tsx`)

✅ Usa `createUserWithEmailAndPassword()`  
✅ Validações completas de formulário  
✅ Tratamento de erros  
✅ Atualiza perfil do usuário com `updateProfile()`  
✅ Redireciona para dashboard após cadastro  

### 4. **Formulário de Login** (`/pages/login.tsx`)

✅ Usa `signInWithEmailAndPassword()`  
✅ Validações completas  
✅ Tratamento de erros  
✅ Redireciona para dashboard após login  

### 5. **Botão de Logout** (`/pages/dashboard.tsx`)

✅ Usa `signOut()` do Firebase  
✅ Limpa sessão  
✅ Redireciona para página inicial  

### 6. **Tratamento de Erros**

Os erros comuns do Firebase são tratados:

**Cadastro:**
- `auth/email-already-in-use` - E-mail já cadastrado
- `auth/invalid-email` - E-mail inválido
- `auth/weak-password` - Senha fraca
- Outros erros genéricos

**Login:**
- `auth/user-not-found` - Usuário não encontrado
- `auth/wrong-password` - Senha incorreta
- `auth/invalid-email` - E-mail inválido
- `auth/user-disabled` - Usuário desabilitado

## 🔧 Como Mudar as Variáveis de Ambiente

### Opção 1: Variáveis de Ambiente (Recomendado)

Crie um arquivo `.env.local` na raiz do projeto:

```bash
# .env.local
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyCWcJqfCjtYviGAR0ab3G6Qchlq_9EZwDQ
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=plataforma-financeira-72e87.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=plataforma-financeira-72e87
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=plataforma-financeira-72e87.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=128805783906
NEXT_PUBLIC_FIREBASE_APP_ID=1:128805783906:web:ae323d9b77b52bae26043b
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-ZC810R0LCP
```

⚠️ **Importante:** Adicione `.env.local` ao `.gitignore` para não commitar credenciais!

### Opção 2: Editar Diretamente no Código

As credenciais já estão hardcoded como fallback em `lib/firebase.ts`. Se preferir, você pode editar diretamente esse arquivo.

## 🎯 Estrutura de Arquivos

```
lib/
  └── firebase.ts          # Configuração do Firebase

pages/
  ├── signup.tsx           # Página de cadastro
  ├── login.tsx            # Página de login
  └── dashboard.tsx        # Dashboard com logout

components/
  └── Button.tsx           # Componente de botão reutilizável
```

## 🚀 Fluxo de Autenticação

### Cadastro:
1. Usuário preenche formulário em `/signup`
2. Sistema valida campos
3. Chama `createUserWithEmailAndPassword()`
4. Atualiza perfil com `updateProfile()`
5. Salva país no localStorage
6. Redireciona para `/dashboard`

### Login:
1. Usuário preenche credenciais em `/login`
2. Sistema valida campos
3. Chama `signInWithEmailAndPassword()`
4. Redireciona para `/dashboard`

### Logout:
1. Usuário clica em "Sair" no dashboard
2. Chama `signOut()`
3. Limpa dados do localStorage
4. Redireciona para página inicial `/`

## 🔐 Segurança

### Firebase Security Rules

Configure as regras de segurança no Firebase Console:

**Firestore Rules:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /remittances/{remittanceId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Authentication:**
- Habilite "Email/Password" no Firebase Console
- Configure domínios autorizados
- Configure redirect URLs

## 📊 Funcionalidades Adicionais

### Persistência de Sessão
A sessão do usuário persiste automaticamente graças ao `onAuthStateChanged()` que monitora mudanças de autenticação.

### Proteção de Rotas
Rotas protegidas (como dashboard) verificam se o usuário está autenticado:

```typescript
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    if (currentUser) {
      setUser(currentUser)
      setLoading(false)
    } else {
      router.push('/login')
    }
  })
  return () => unsubscribe()
}, [router])
```

## 🧪 Testando

### Teste de Cadastro:
1. Acesse `/signup`
2. Preencha: Nome, E-mail, Senha (min 6 caracteres), País
3. Clique em "Criar Conta"
4. Deve redirecionar para dashboard

### Teste de Login:
1. Acesse `/login`
2. Digite e-mail e senha
3. Clique em "Entrar"
4. Deve redirecionar para dashboard

### Teste de Logout:
1. No dashboard, clique em "Sair"
2. Deve redirecionar para página inicial

## 🐛 Troubleshooting

### "Firebase App named '[DEFAULT]' already exists"
Isso é tratado automaticamente no código:
```typescript
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig)
} else {
  app = getApps()[0]
}
```

### "auth/operation-not-allowed"
Configure o método de autenticação no Firebase Console:
1. Vá em Authentication > Sign-in method
2. Habilite "Email/Password"

### Credenciais não funcionam
Verifique se:
- As credenciais estão corretas no console Firebase
- O domínio está autorizado
- As regras de segurança estão configuradas

## 📚 Recursos Adicionais

- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [Firebase Console](https://console.firebase.google.com/)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)

