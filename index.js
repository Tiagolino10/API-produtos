const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware para CORS
app.use(cors());

// Middleware para parsear JSON
app.use(express.json());

// Dados mockados de produtos
let produtos = [
    { id: 1, nome: 'Camiseta', cor: 'Azul' },
    { id: 2, nome: 'Calça', cor: 'Preto' },
    { id: 3, nome: 'Tênis', cor: 'Branco' },
    { id: 4, nome: 'Boné', cor: 'Vermelho' },
    { id: 5, nome: 'Mochila', cor: 'Cinza' }
];

let proximoId = 6;

// GET - Listar todos os produtos
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

// GET - Buscar produto por ID
app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) {
        return res.status(404).json({ error: 'Produto não encontrado' });
    }
    
    res.json(produto);
});

// POST - Criar novo produto
app.post('/produtos', (req, res) => {
    const { nome, cor } = req.body;
    
    if (!nome || !cor) {
        return res.status(400).json({ error: 'Nome e cor são obrigatórios' });
    }
    
    const novoProduto = {
        id: proximoId++,
        nome,
        cor
    };
    
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

// PUT - Atualizar produto por ID
app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, cor } = req.body;
    
    const produtoIndex = produtos.findIndex(p => p.id === id);
    
    if (produtoIndex === -1) {
        return res.status(404).json({ error: 'Produto não encontrado' });
    }
    
    if (!nome || !cor) {
        return res.status(400).json({ error: 'Nome e cor são obrigatórios' });
    }
    
    produtos[produtoIndex] = { id, nome, cor };
    res.json(produtos[produtoIndex]);
});

// DELETE - Deletar produto por ID
app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produtoIndex = produtos.findIndex(p => p.id === id);
    
    if (produtoIndex === -1) {
        return res.status(404).json({ error: 'Produto não encontrado' });
    }
    
    const produtoDeletado = produtos.splice(produtoIndex, 1);
    res.json(produtoDeletado[0]);
});

// Rota raiz para teste
app.get('/', (req, res) => {
    res.json({ 
        mensagem: 'API de Produtos funcionando!',
        endpoints: {
            'GET /produtos': 'Listar todos os produtos',
            'GET /produtos/:id': 'Buscar produto por ID',
            'POST /produtos': 'Criar novo produto',
            'PUT /produtos/:id': 'Atualizar produto',
            'DELETE /produtos/:id': 'Deletar produto'
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse http://localhost:${PORT} para testar`);
});
