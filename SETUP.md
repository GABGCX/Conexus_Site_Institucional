# Guia de Instalação - Conexus Tech

## ⚡ Setup Rápido (5 minutos)

### 1. Instale as Dependências
```bash
pnpm install
```

### 2. Configure o Banco de Dados

#### Opção A: MySQL Local
```bash
# Crie o banco de dados
mysql -u root -p -e "CREATE DATABASE conexus_tech;"

# Crie arquivo .env
cat > .env << EOF
DATABASE_URL="mysql://root:password@localhost:3306/conexus_tech"
JWT_SECRET="seu-secret-super-seguro-aqui-min-32-caracteres"
EOF

# Execute as migrações
pnpm db:push
```

#### Opção B: Docker (Recomendado)
```bash
# Inicie MySQL com Docker
docker run --name conexus-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=conexus_tech \
  -p 3306:3306 \
  -d mysql:8

# Crie arquivo .env
cat > .env << EOF
DATABASE_URL="mysql://root:root@localhost:3306/conexus_tech"
JWT_SECRET="seu-secret-super-seguro-aqui-min-32-caracteres"
EOF

# Execute as migrações
pnpm db:push
```

### 3. Inicie o Servidor
```bash
pnpm dev
```

Acesse em: **http://localhost:3000**

---

## 🔧 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Banco de Dados
DATABASE_URL="mysql://user:password@localhost:3306/conexus_tech"

# Autenticação
JWT_SECRET="seu-secret-super-seguro-aqui-minimo-32-caracteres"

# Opcional: Configurações adicionais
NODE_ENV="development"
```

---

## 📦 Dependências Principais

| Pacote | Versão | Uso |
|--------|--------|-----|
| React | 19.2.1 | Framework UI |
| TypeScript | 5.9.3 | Type-safety |
| Express | 4.21.2 | Backend |
| tRPC | 11.6.0 | APIs type-safe |
| Drizzle ORM | 0.44.5 | Query builder |
| Tailwind CSS | 4.1.14 | Styling |
| Vite | 7.1.7 | Build tool |

---

## 🚀 Comandos Úteis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor com hot-reload

# Produção
pnpm build            # Compila frontend + backend
pnpm start            # Inicia servidor em produção

# Qualidade de Código
pnpm check            # Verifica erros TypeScript
pnpm format           # Formata código
pnpm test             # Executa testes

# Banco de Dados
pnpm db:push          # Gera e aplica migrações
```

---

## 🐛 Troubleshooting

### Erro: "Cannot find module 'mysql2'"
```bash
# Reinstale as dependências
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Connection refused" ao banco de dados
```bash
# Verifique se MySQL está rodando
mysql -u root -p -e "SELECT 1;"

# Ou com Docker
docker ps | grep mysql
```

### Porta 3000 já está em uso
```bash
# Use outra porta
PORT=3001 pnpm dev
```

### Erro de TypeScript
```bash
# Limpe cache e reinstale
pnpm check
pnpm install
```

---

## 📚 Próximos Passos

1. **Acesse o painel admin**: Faça login e comece a adicionar conteúdo
2. **Customize o design**: Edite cores em `client/src/index.css`
3. **Adicione conteúdo**: Crie serviços, projetos e postagens
4. **Configure email**: Integre notificações de contato
5. **Deploy**: Publique em produção

---

## 💡 Dicas Profissionais

- Use `pnpm` em vez de `npm` para melhor performance
- Sempre execute `pnpm check` antes de fazer commit
- Mantenha `.env` fora do controle de versão
- Teste as APIs com Postman ou Insomnia
- Use o painel admin para gerenciar conteúdo

---

**Desenvolvido por Glauber Farias**
