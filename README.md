# Conexus Tech - Site Corporativo

Plataforma web completa para a Conexus Tech, desenvolvida com tecnologias modernas e práticas profissionais de engenharia de software.

## 🎯 Visão Geral

Site institucional completo com frontend responsivo, backend robusto, painel administrativo e sistema de gerenciamento de conteúdo. Desenvolvido para apresentar a empresa, seus serviços, portfólio de projetos e blog.

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19** - Framework UI moderno
- **TypeScript** - Type-safety completo
- **Tailwind CSS 4** - Styling responsivo
- **Vite** - Build tool rápido
- **Wouter** - Roteamento leve

### Backend
- **Express 4** - Framework web
- **tRPC 11** - RPC type-safe
- **Node.js** - Runtime JavaScript

### Banco de Dados
- **MySQL** - Banco de dados relacional
- **Drizzle ORM** - Query builder type-safe

### Testes
- **Vitest** - Framework de testes unitários

## 📋 Funcionalidades

### Páginas Públicas
- ✅ **Home** - Apresentação da empresa com hero section elegante
- ✅ **Sobre** - História, equipe e valores da empresa
- ✅ **Serviços** - Listagem de serviços oferecidos
- ✅ **Portfólio** - Projetos realizados com filtros por categoria
- ✅ **Blog** - Sistema de postagens com busca
- ✅ **Contato** - Formulário com validação

### Painel Administrativo
- ✅ Gerenciar Serviços (CRUD completo)
- ✅ Gerenciar Projetos (CRUD completo)
- ✅ Gerenciar Categorias de Projetos
- ✅ Gerenciar Postagens do Blog
- ✅ Gerenciar Categorias de Blog
- ✅ Visualizar Mensagens de Contato

### Recursos Técnicos
- ✅ Autenticação com controle de acesso (roles: admin, user)
- ✅ APIs tRPC type-safe
- ✅ Validação com Zod
- ✅ Design responsivo (mobile-first)
- ✅ Testes unitários (20+ testes)
- ✅ Sem erros de TypeScript

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18+
- pnpm 10+
- MySQL 8+

### Instalação

1. **Clone ou extraia o projeto**
```bash
cd conexus-tech
```

2. **Instale as dependências**
```bash
pnpm install
```

3. **Configure o banco de dados**
```bash
# Crie um banco de dados MySQL
mysql -u root -p
CREATE DATABASE conexus_tech;
```

4. **Configure as variáveis de ambiente**
```bash
# Crie um arquivo .env na raiz do projeto
DATABASE_URL="mysql://user:password@localhost:3306/conexus_tech"
JWT_SECRET="seu-secret-seguro-aqui"
```

5. **Execute as migrações do banco de dados**
```bash
pnpm db:push
```

6. **Inicie o servidor de desenvolvimento**
```bash
pnpm dev
```

O site estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
conexus-tech/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas do site
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários e configurações
│   │   └── index.css      # Estilos globais
│   └── public/            # Arquivos estáticos
├── server/                # Backend Express + tRPC
│   ├── routers.ts         # Definição das APIs
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Configurações internas
├── drizzle/               # Schema e migrações do banco
├── shared/                # Código compartilhado
└── package.json           # Dependências do projeto
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor de desenvolvimento

# Produção
pnpm build            # Compila para produção
pnpm start            # Inicia servidor em produção

# Qualidade
pnpm check            # Verifica erros de TypeScript
pnpm format           # Formata código com Prettier
pnpm test             # Executa testes unitários

# Banco de Dados
pnpm db:push          # Gera e aplica migrações
```

## 📊 API Endpoints (tRPC)

### Serviços
- `services.getAll` - Listar todos os serviços
- `services.create` - Criar serviço (admin)
- `services.update` - Atualizar serviço (admin)
- `services.delete` - Deletar serviço (admin)

### Projetos
- `projects.getAll` - Listar todos os projetos
- `projects.getByCategory` - Filtrar por categoria
- `projects.getFeatured` - Projetos em destaque
- `projects.create` - Criar projeto (admin)
- `projects.update` - Atualizar projeto (admin)
- `projects.delete` - Deletar projeto (admin)

### Blog
- `blogPosts.getAll` - Listar postagens
- `blogPosts.search` - Buscar postagens
- `blogPosts.create` - Criar postagem (admin)
- `blogPosts.update` - Atualizar postagem (admin)
- `blogPosts.delete` - Deletar postagem (admin)

### Contato
- `contactMessages.create` - Enviar mensagem
- `contactMessages.getAll` - Listar mensagens (admin)
- `contactMessages.markAsRead` - Marcar como lida (admin)

### Autenticação
- `auth.me` - Obter usuário atual
- `auth.logout` - Fazer logout

## 🎨 Design

O site utiliza uma paleta de cores elegante e profissional:
- **Azul Profundo** (oklch(0.35 0.15 260)) - Cor primária
- **Ciano** (oklch(0.65 0.15 200)) - Cor de destaque
- **Branco/Cinza** - Cores neutras

Design totalmente responsivo com suporte para:
- Desktop (1920px+)
- Tablet (768px - 1919px)
- Mobile (até 767px)

## 🧪 Testes

O projeto inclui 20+ testes unitários cobrindo:
- APIs de serviços, projetos e blog
- Autenticação e autorização
- Validação de dados
- Operações CRUD

Execute os testes com:
```bash
pnpm test
```

## 📝 Desenvolvedor

**Glauber Farias** - Lead Developer & Designer

## 📄 Licença

MIT License - Veja LICENSE para detalhes

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto, entre em contato:
- Email: contato@conexustech.com
- Telefone: +55 (31) 9 9999-9999
- LinkedIn: https://linkedin.com/company/conexus-tech

---

**Desenvolvido com ❤️ por Glauber Farias**
