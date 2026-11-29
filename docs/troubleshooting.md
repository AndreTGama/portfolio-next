# Troubleshooting

## Turbopack

### Error

```
FATAL: An unexpected Turbopack error occurred.
Next.js package not found
```

### Cause

Falha interna do Turbopack ao resolver o pacote Next.js. As requisições ainda podem
responder normalmente, então vários `GET /pt 200` não significam necessariamente um
loop de redirecionamento.

### Solution

O servidor de desenvolvimento está configurado para usar webpack. Para executar
manualmente com webpack:

```bash
pnpm exec next dev --webpack
```

Se o erro persistir, pare o servidor e limpe a pasta `.next`.

---

## pnpm approve-builds

### Error

```
There are no packages awaiting approval
```

### Cause

Os pacotes já foram marcados anteriormente.

### Solution

Verifique o arquivo:

pnpm-workspace.yaml

## Next.js 16

Ao seguir tutoriais antigos, atenção:

- O antigo `middleware.ts` foi substituído por `proxy.ts`.
- Em projetos que utilizam `src`, o arquivo deve ficar em `src/proxy.ts`.
- Caso o arquivo esteja no local errado, ele simplesmente não será executado, sem necessariamente gerar erros claros.