const express = require('express');
const app = express();
app.use(express.json());
const pedidos = [];
let nextId = 1;

// BUG: POST de pedido duplica ao ser chamado duas vezes
// Não há proteção contra retry de rede ou duplo clique
app.post('/pedidos', (req, res) => {
  const { produtoId, quantidade, usuarioId } = req.body;
  if (!produtoId || !quantidade || !usuarioId) {
    return res.status(400).json({ erro: 'Campos obrigatórios faltando' });
  }
  
  // BUG: sem verificar Idempotency-Key — cria pedido duplicado em retry
  const pedido = {
    id: nextId++,
    produtoId,
    quantidade,
    usuarioId,
    status: 'pendente',
    criadoEm: new Date().toISOString(),
  };
  pedidos.push(pedido);
  res.status(201).json(pedido);
});

app.get('/pedidos', (req, res) => res.json(pedidos));

app.listen(3000);
