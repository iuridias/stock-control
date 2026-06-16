# Controle de Estoque API

API REST desenvolvida como projeto de extensão para gerenciamento de estoque de uma loja de roupas. O sistema permite controle preciso de entrada, saída e ajustes de produtos, além de manter o histórico seguro de movimentações.

## 🚀 Tecnologias Utilizadas

- **Node.js** com **Express**
- **MongoDB** com **Mongoose** (Database na nuvem via Atlas)
- **JWT (JSON Web Tokens)** para autenticação
- **Bcrypt** para criptografia de senhas
- **Swagger** para documentação da API

## 📋 Funcionalidades

- **Autenticação:** Cadastro e Login de usuários com proteção de rotas via JWT.
- **Categorias:** CRUD completo para categorização de produtos.
- **Produtos:** CRUD de roupas com atributos como SKU único, tamanho e cor.
- **Estoque:**
  - Entradas e Saídas com proteção contra estoque negativo.
  - Ajuste de estoque manual para balanceamento.
  - Histórico automático de todas as movimentações por usuário.

## 🔧 Como Executar Localmente

1. Clone o repositório:

```bash
git clone https://github.com/iuridias/stock-control.git
```

2. Entre na pasta do projeto:

```bash
cd stock-control
```

3. Instale as dependências:

```bash
npm install
```

4. Crie um arquivo `.env` na raiz do projeto contendo as seguintes chaves (substitua pelos seus dados):

```env
PORT=3000
MONGO_URI=Sua_String_De_Conexao_Do_MongoDB
JWT_SECRET=Sua_Chave_Secreta
```

5. Inicie o servidor:

```bash
npm run dev
```

## 📖 Documentação (Swagger)

Com o servidor rodando, acesse a documentação interativa com todas as rotas e exemplos através do navegador:
👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

---

_Desenvolvido para projeto de extensão universitária._
