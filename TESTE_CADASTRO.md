# 🧪 Como Testar o Cadastro

## ✅ Configuração Pronta

O Firebase está configurado com suas credenciais reais do projeto `plataforma-financeira-72e87`.

## 🚀 Para Testar o Cadastro

### 1. Acesse a página de cadastro
```
http://localhost:3000/signup
```

### 2. Preencha o formulário com:
- **Nome**: Qualquer nome (ex: João Silva)
- **E-mail**: Um e-mail válido (ex: teste@email.com)
- **Senha**: Mínimo 6 caracteres (ex: senha123)
- **País**: Selecione um país da lista

### 3. Clique em "Criar Conta"

### 4. O que deve acontecer:
✅ Você será redirecionado para o dashboard  
✅ Sua conta estará criada no Firebase  
✅ Você pode fazer login com as mesmas credenciais

## 🔍 Verificar se está Funcionando

### No Console do Navegador (F12):
Você verá logs como:
```
Criando usuário... teste@email.com
Usuário criado: FirebaseUser {...}
Redirecionando para dashboard...
```

### Se der erro, você verá:
- Mensagem de erro clara na interface
- Logs detalhados no console
- Explicação do que deu errado

## 🐛 Troubleshooting

### Erro "Este e-mail já está em uso"
- ✅ Funcionando corretamente!
- Use outro e-mail ou faça login

### Erro "Senha muito fraca"
- Use pelo menos 6 caracteres
- Recomenda-se usar letras e números

### Erro "E-mail inválido"
- Use um formato válido: exemplo@email.com
- Evite espaços e caracteres especiais

### Erro de conexão
- Verifique sua internet
- Verifique se o Firebase está acessível
- Console: https://console.firebase.google.com/

## ✅ Checklist do Firebase

Confirme que no console do Firebase está configurado:

1. **Authentication > Sign-in method**
   - ✅ Email/Password está **HABILITADO**

2. **Authentication > Settings**
   - ✅ Domínios autorizados incluem:
     - `localhost`
     - `plataforma-financeira-72e87.firebaseapp.com`

3. **Project Settings**
   - ✅ As credenciais estão corretas

## 📝 Dados de Teste Sugeridos

```json
{
  "name": "Teste Usuário",
  "email": "teste123@example.com",
  "password": "senha123456",
  "country": "Brasil"
}
```

## 🎯 Após o Cadastro

1. Você será redirecionado para `/dashboard`
2. Seu nome aparecerá no dashboard
3. Pode conectar carteira Web3
4. Pode enviar remessas
5. Pode ver micro-investimentos

## 🔑 Fazer Login Depois

```
http://localhost:3000/login
```

Use o mesmo e-mail e senha do cadastro.

## ✅ Tudo Deve Funcionar!

O código foi simplificado e otimizado. Agora está usando:
- Configuração direta do Firebase
- Logs detalhados para debug
- Mensagens de erro claras
- Tratamento completo de exceções

**Teste agora e me avise se funcionou!** 🚀

