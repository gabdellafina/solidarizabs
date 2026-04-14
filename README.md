# SolidarizaBS — Frontend

Plataforma multiplataforma para centralização, divulgação e apoio às ONGs da Baixada Santista.

---

## Pré-requisitos

- **Node.js** v18 ou superior
- **npm** v9 ou superior

Verifique com:
```bash
node -v
npm -v
```

---

## Instalação

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd solidarizabs
```

### 2. Instale as dependências
```bash
npm install
```

Esse comando instala tudo que está no `package.json`:

| Pacote | Uso |
|---|---|
| `react` + `react-dom` | Framework UI |
| `react-router-dom` | Rotas e navegação |
| `react-hook-form` | Gerenciamento de formulários |
| `@hookform/resolvers` | Integra Zod com React Hook Form |
| `zod` | Validação de schemas |
| `zustand` | Estado global (leve) |
| `axios` | Requisições HTTP |
| `lucide-react` | Ícones |
| `react-hot-toast` | Notificações toast |
| `clsx` | Classes CSS condicionais |
| `date-fns` | Manipulação de datas |
| `tailwindcss` + `@tailwindcss/vite` | Estilização |
| `vite` + `@vitejs/plugin-react` | Bundler |

### 3. Configure o ambiente
```bash
cp .env.example .env
```

Edite o `.env` se necessário (por padrão aponta para `http://localhost:3001/api`).

### 4. Rode o projeto
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`.

---

## Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção em `/dist` |
| `npm run preview` | Serve a build de produção localmente |

---

## Modo Mock vs Backend

O projeto funciona **sem backend** usando dados mockados em `src/data/`.

Quando o backend estiver pronto:

1. Abra cada arquivo em `src/services/`
2. Comente os blocos marcados com `// >>> MOCK`
3. Descomente os blocos marcados com `// >>> BACKEND`
4. Ajuste a `VITE_API_URL` no `.env`

Cada service tem a documentação dos endpoints esperados.

---

## Credenciais de teste (mock)

| Tipo | Email | Senha |
|---|---|---|
| Admin | `admin@solidarizabs.com` | `admin123` |
| ONG | `angela@patinhas.com` | `ong12345` |
| Doador | `joao@email.com` | `user1234` |

---

## Estrutura de pastas

```
src/
├── components/     # Componentes reutilizáveis
│   ├── ui/         # Input, Button, Modal, etc.
│   ├── cards/      # OngCard, CampanhaCard, StatCard
│   ├── forms/      # LoginForm, RegisterOngForm, etc.
│   ├── layout/     # Header, Footer, Sidebar, AdminLayout
│   └── sections/   # Seções da landing page
├── pages/          # 1 componente por rota
│   ├── admin/      # Dashboard admin
│   └── ong/        # Dashboard ONG
├── hooks/          # Custom hooks (useAuth, useOngs, etc.)
├── store/          # Zustand stores
├── services/       # Camada de dados (mock → API)
├── schemas/        # Schemas Zod (validação)
├── utils/          # Funções utilitárias
├── data/           # Dados mock
├── routes/         # Configuração de rotas + guards
└── assets/         # Logo, imagens estáticas
```
