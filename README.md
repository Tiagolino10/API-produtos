# API de Produtos - Node.js + Express + Frontend

API RESTful para CRUD de produtos com Node.js v20.18.0 e Express, incluindo frontend completo com HTML, CSS (Bootstrap) e JavaScript.

## Estrutura do Produto

```json
{
  "id": 1,
  "nome": "Camiseta",
  "cor": "Azul"
}
```

## Passo a Passo para Configurar o Ambiente

### 1. Verificar Node.js
```bash
node --version
# Deve retornar v20.18.0
```

### 2. Instalar Dependências
```bash
npm install
```

### 3. Scripts Disponíveis
- `npm start` - Inicia o servidor em modo produção
- `npm run dev` - Inicia o servidor com Nodemon (auto-restart)

### 4. Iniciar o Servidor
Para desenvolvimento (recomendado):
```bash
npm run dev
```

Para produção:
```bash
npm start
```

O servidor rodará em `http://localhost:3000`

### 5. Acessar o Frontend
Abra o arquivo `index.html` no seu navegador:
```bash
# Ou simplesmente clique duas vezes no arquivo index.html
# Ou acesse via servidor web local
```

**Importante:** O frontend precisa que o servidor Node.js esteja rodando em `http://localhost:3000` para funcionar corretamente.

## Endpoints da API

### GET /produtos
Retorna todos os produtos mockados.

**Response:**
```json
[
  { "id": 1, "nome": "Camiseta", "cor": "Azul" },
  { "id": 2, "nome": "Calça", "cor": "Preto" },
  { "id": 3, "nome": "Tênis", "cor": "Branco" },
  { "id": 4, "nome": "Boné", "cor": "Vermelho" },
  { "id": 5, "nome": "Mochila", "cor": "Cinza" }
]
```

### GET /produtos/:id
Busca um produto específico por ID.

**Response:**
```json
{ "id": 1, "nome": "Camiseta", "cor": "Azul" }
```

### POST /produtos
Cria um novo produto.

**Request:**
```json
{
  "nome": "Jaqueta",
  "cor": "Verde"
}
```

**Response:**
```json
{ "id": 6, "nome": "Jaqueta", "cor": "Verde" }
```

### PUT /produtos/:id
Atualiza um produto existente.

**Request:**
```json
{
  "nome": "Camiseta Atualizada",
  "cor": "Amarelo"
}
```

**Response:**
```json
{ "id": 1, "nome": "Camiseta Atualizada", "cor": "Amarelo" }
```

### DELETE /produtos/:id
Remove um produto.

**Response:**
```json
{ "id": 1, "nome": "Camiseta", "cor": "Azul" }
```

## Testes com curl

### Listar todos os produtos:
```bash
curl http://localhost:3000/produtos
```

### Criar novo produto:
```bash
curl -X POST http://localhost:3000/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome": "Meia", "cor": "Branca"}'
```

### Atualizar produto:
```bash
curl -X PUT http://localhost:3000/produtos/1 \
  -H "Content-Type: application/json" \
  -d '{"nome": "Camiseta Nova", "cor": "Rosa"}'
```

### Deletar produto:
```bash
curl -X DELETE http://localhost:3000/produtos/1
```

## Tecnologias Utilizadas

- Node.js v20.18.0
- Express v4.22.1
- Nodemon v3.1.13 (desenvolvimento)
- Bootstrap v5.3.0 (frontend)
- Bootstrap Icons v1.11.0 (frontend)

## Funcionalidades do Frontend

### Interface Responsiva
- Design moderno com Bootstrap 5
- Cards responsivos para exibição dos produtos
- Layout adaptável para desktop e mobile

### Recursos Visuais
- **Ícones dinâmicos** para cada tipo de produto
- **Cores personalizadas** para cada produto
- **Imagens representativas** com gradientes baseados na cor
- **Animações suaves** de hover e transições

### Funcionalidades CRUD
- ✅ **Listar** todos os produtos em grid responsivo
- ✅ **Criar** novos produtos com modal de formulário
- ✅ **Editar** produtos existentes
- ✅ **Excluir** produtos com confirmação
- ✅ **Validação** de formulários
- ✅ **Notificações** toast para feedback ao usuário

### Experiência do Usuário
- Loading states durante requisições
- Mensagens de erro e sucesso
- Modais para formulários e confirmações
- Design intuitivo e moderno
