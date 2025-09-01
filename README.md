# 📇 ConnectMe

ConnectMe é um sistema Fullstack para gerenciamento de contatos, desenvolvido para facilitar a organização de informações pessoais e profissionais de forma simples e segura.

O projeto inclui cadastro de usuários, autenticação com rotas protegidas por token JWT, validação de formulários e um CRUD completo de contatos.

---

## 🚀 Tecnologias

### 🔹 Frontend
- React
- Vite
- CSS Modules

### 🔹 Backend
- Node.js
- Express
- MySQL

### 🔹 Bibliotecas Principais
- jsonwebtoken → Autenticação baseada em tokens
- express-validator → Validação dos campos de entrada

---

## ✨ Funcionalidades

- 📌 Cadastro e login de usuários
- 🔐 Rotas protegidas por autenticação JWT
- 📝 Validação de formulários no backend com express-validator
- 👥 CRUD de contatos (criar, listar, editar e excluir)
- 🏠 Páginas de Início, Sobre Nós e Contatos

---

## 📂 Estrutura do Projeto

```text
ConnectMe/
│── server/              # Backend: Node.js, Express, MySQL
│── client/              # Frontend: React, Vite, CSS
│── database/            # Scripts SQL do banco de dados
│   └── connectme.sql
│── README.md            # Documentação
```

---

## ⚙️ Como rodar o projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/Misael-Fuentes/ConnectMe.git
cd ConnectMe
```

### 2️⃣ Configurar o banco de dados
1. Certifique-se de ter o MySQL instalado e rodando.
2. Crie o banco e tabelas executando o script disponível em /database/connectme.sql.

### 3️⃣ Configurar variáveis de ambiente
Crie um arquivo .env dentro da pasta server/ com o seguinte conteúdo (ajuste conforme seu ambiente):

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASS=sua_senha
DB_NAME=connectMe_db
PORT=3001
PASSWORD=sua_chave_secreta
```

### 4️⃣ Instalar dependências do backend

```bash
cd server
npm install
npm run dev
```

### 5️⃣ Instalar dependências do frontend

```bash
cd client
npm install
npm run dev
```

---

✅ Pronto!
