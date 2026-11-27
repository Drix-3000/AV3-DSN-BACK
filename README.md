# API Armazém — Backend

API REST desenvolvida em **Node.js e Express**, integrada ao **Supabase**, para gerenciamento de produtos e usuários de um sistema de controle de armazém.

O projeto faz parte de uma atividade acadêmica de desenvolvimento Full Stack, com foco na construção de uma API organizada, integração com banco de dados e operações CRUD.

---

## Tecnologias utilizadas

- **Node.js** — ambiente de execução JavaScript.
- **Express** — framework para criação da API REST.
- **Supabase** — banco de dados PostgreSQL e autenticação.
- **Supabase Auth** — gerenciamento de autenticação e credenciais dos usuários.
- **dotenv** — gerenciamento de variáveis de ambiente.
- **CORS** — controle de acesso entre frontend e backend.
- **Nodemon** — reinicialização automática durante o desenvolvimento.

---

## Instalação

### 1. Pré-requisitos

- Node.js instalado.
- npm instalado.
- Projeto criado no Supabase.

### 2. Clonar o repositório

```bash
git clone https://github.com/Drix-3000/AV3-DSN-BACK
```

### 3. Instalar dependências

```bash
npm install
```

### 4. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do backend:

```env
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_KEY=SECRET_KEY
PORT=4000
```

**Importante:** utilize a chave secreta do Supabase exclusivamente no backend.

### 5. Executar o servidor

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

Servidor padrão:

```text
http://localhost:4000
```

---

## Endpoints da API

### Produtos

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/products` | Listar produtos |
| GET | `/products/:id` | Buscar produto por ID |
| POST | `/products` | Cadastrar produto |
| PUT | `/products/:id` | Atualizar produto |
| DELETE | `/products/:id` | Excluir produto |

### Usuários

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/users` | Listar usuários |
| GET | `/users/search/:name` | Buscar usuários pelo nome |
| POST | `/users` | Cadastrar usuário |
| PUT | `/users/:name` | Atualizar perfil |
| DELETE | `/users/:id` | Excluir perfil |

**Autenticação:** o cadastro de usuários utiliza Supabase Auth. O gerenciamento de senhas e login é realizado pelo serviço de autenticação do Supabase.

---

## Testes

As requisições da API podem ser testadas utilizando o **Bruno** ou outras ferramentas de teste HTTP.

Exemplo de cadastro de produto:

**POST** `/products`

```json
{
    "name": "Keyboard",
    "description": "Teclado mecânico",
    "price": 200.00
}
```

Exemplo de cadastro de usuário:

**POST** `/users`

```json
{
    "name": "admin-main",
    "email": "admin@gmail.com",
    "password": "admin2026",
    "user_function": "admin"
}
```

---

## Banco de dados

O projeto utiliza PostgreSQL através do Supabase.

Principais tabelas:

- `products` — armazenamento das informações dos produtos.
- `users` — armazenamento dos dados complementares dos usuários.

A identificação dos usuários utiliza UUID, vinculado ao identificador da conta correspondente no Supabase Auth.

---

## Segurança

- Credenciais armazenadas em variáveis de ambiente.
- Senhas gerenciadas pelo Supabase Auth.
- Chave secreta mantida exclusivamente no backend.
- Validação de dados nas operações de cadastro.
- Tratamento de erros nas requisições.

> A proteção das rotas e a autorização de acesso aos dados devem ser aplicadas antes da utilização em produção.

---

## Aviso

Projeto acadêmico desenvolvido como parte de uma atividade de desenvolvimento Full Stack.

**Backend:** Node.js + Express + Supabase.

---

<p align="center">
  Desenvolvido com dedicação e JavaScript ☕
</p>