# 🔧 CORREÇÃO: auth/configuration-not-found

## ❌ Erro Atual

```
auth/configuration-not-found
Firebase: Error (auth/configuration-not-found)
```

## ✅ SOLUÇÃO RÁPIDA

O erro indica que o **Firebase Authentication não está habilitado** no console.

### Passos para Resolver:

#### 1️⃣ Acesse o Console do Firebase
```
https://console.firebase.google.com/
```

#### 2️⃣ Selecione seu projeto
```
plataforma-financeira-72e87
```

#### 3️⃣ Vá em Authentication
No menu lateral esquerdo, clique em **"Authentication"**

#### 4️⃣ Clique em "Começar" ou "Get Started"
Se for a primeira vez, você verá um botão "Começar"

#### 5️⃣ Habilite Email/Password
1. Clique na aba **"Sign-in method"** (Métodos de entrada)
2. Clique em **"Email/Password"**
3. Ative o toggle **"Habilitar"** (Enable)
4. Clique em **"Salvar"** (Save)

#### 6️⃣ Verifique os Domínios Autorizados
1. Ainda em Authentication, clique em **"Settings"** (Configurações)
2. Role até **"Authorized domains"** (Domínios autorizados)
3. Verifique se `localhost` está na lista
4. Se não estiver, adicione manualmente

## 📸 Screenshots do Processo

### Passo 1: Authentication
```
Firebase Console
└─ Authentication ← CLIQUE AQUI
```

### Passo 2: Sign-in method
```
Authentication
└─ Sign-in method ← ABA
   └─ Email/Password ← CLIQUE
      └─ Enable ← ATIVE
         └─ Save ← SALVE
```

## ✅ Checklist

Verifique se:
- [ ] Authentication está habilitado no projeto
- [ ] Email/Password está habilitado
- [ ] localhost está nos domínios autorizados
- [ ] As credenciais no código estão corretas

## 🧪 Teste Novamente

Após habilitar Authentication:

1. Aguarde alguns segundos (pode levar 1-2 minutos para propagar)
2. Recarregue a página de cadastro
3. Tente criar uma conta novamente

## 🔗 Links Úteis

- Console Firebase: https://console.firebase.google.com/
- Documentação: https://firebase.google.com/docs/auth/web/start

## 💡 Dica

Se ainda não funcionar após habilitar:
1. Limpe o cache do navegador (Ctrl+Shift+Delete)
2. Feche e reabra o navegador
3. Tente novamente

## ✅ Depois de Habilitar

Você verá no console do navegador:
```
✅ Usuário criado com sucesso!
✅ Redirecionando para dashboard...
```

E será redirecionado para o dashboard automaticamente! 🎉

