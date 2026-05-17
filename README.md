# Corrigir Endpoint POST Não-Idempotente sem Proteção

## Objetivo

Endpoint de criação de pedido que duplica ao ser chamado duas vezes (retry de rede). Adicione Idempotency-Key para torná-lo seguro para retry.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
