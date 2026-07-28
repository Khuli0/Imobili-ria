# Vívere Imóveis — Site Institucional

Site institucional completo para imobiliária, desenvolvido em **HTML5, CSS3 e JavaScript puro (ES6+)**,
com **Supabase** como backend/banco de dados. Sem frameworks, sem bibliotecas de UI — 100% código nativo.

## ✨ Principais recursos

- Design premium, clean, com tipografia Poppins e paleta em tons de verde
- Totalmente responsivo (desktop, notebook, tablet, celular)
- Header fixo com menu mobile off-canvas
- Hero com busca dinâmica de imóveis (tipo, cidade, finalidade, faixa de preço)
- Listagem de imóveis com paginação ("carregar mais"), consumindo dados reais do Supabase
- Página de detalhes do imóvel com galeria (lightbox), mapa, corretor responsável e imóveis relacionados
- Sistema de favoritos persistido em `localStorage`, com página dedicada
- Depoimentos em carrossel automático
- Contadores animados, accordion de FAQ, scroll suave, animações de entrada (Intersection Observer)
- Botão flutuante de WhatsApp com mensagens contextuais e botão "voltar ao topo"
- SEO: meta tags, Open Graph, Twitter Cards, Schema.org (RealEstateAgent), URLs amigáveis
- Painel administrativo com login (Supabase Auth) e CRUD de imóveis, corretores, depoimentos e configurações

## 🗂 Estrutura de pastas

```
imobiliaria/
├── index.html                 → Página inicial
├── css/                        → Estilos (reset, variáveis, layout, responsividade, animações)
├── js/                         → Módulos JavaScript (um arquivo, uma responsabilidade)
├── assets/                     → Imagens, ícones, logo e fotos de imóveis/equipe
├── pages/                      → Imóvel, Sobre, Contato, Favoritos
├── database/                   → schema.sql, inserts.sql e README de configuração
├── config/                     → Credenciais e configurações globais (config.js)
└── README.md                   → Este arquivo
```

## 🚀 Como rodar o projeto

1. Configure o banco de dados seguindo `database/README.md`.
2. Edite `config/config.js` com a URL e a chave pública (anon) do seu projeto Supabase.
3. Substitua as imagens de exemplo em `assets/` pelas fotos reais dos imóveis e da equipe.
4. Sirva os arquivos com qualquer servidor estático (não abra via `file://`, pois módulos `fetch`
   do Supabase exigem HTTP). Exemplos:
   ```bash
   npx serve .
   # ou
   python -m http.server 8080
   ```
5. Acesse `http://localhost:8080`.

## 🧩 Módulos JavaScript

| Arquivo | Responsabilidade |
|---|---|
| `config.js` | Credenciais do Supabase e dados institucionais da empresa |
| `supabase.js` | Cliente Supabase e todas as funções de consulta ao banco |
| `utils.js` | Formatação, debounce/throttle, helpers de DOM e texto |
| `toast.js` | Notificações flutuantes de sucesso/erro/info |
| `favorites.js` | Persistência de favoritos em `localStorage` |
| `cards.js` | Geração do HTML dos cards de imóveis |
| `properties.js` | Orquestra busca/paginação de imóveis (Supabase → Cards) |
| `menu.js` | Header fixo e menu mobile |
| `slider.js` | Carrossel de depoimentos |
| `modal.js` | Lightbox de galeria de imagens |
| `search.js` | Barra de busca do Hero |
| `animations.js` | Scroll reveal e contadores animados |
| `app.js` | Inicializações gerais: FAQ, WhatsApp, newsletter, formulário de contato |

## 🎨 Paleta e tipografia

- Primária: `#1E8E3E` · Secundária: `#2DA44E`
- Texto: `#1F2937` · Cinza: `#6B7280` · Fundo claro: `#F5F7F8`
- Fonte: **Poppins** (300, 400, 500, 600, 700), via Google Fonts

## 🔒 Segurança do banco

Todas as tabelas usam Row Level Security (RLS) com políticas de leitura pública apenas.
Nenhuma escrita é permitida pela chave `anon` — veja detalhes em `database/README.md`.

## 🔐 Painel administrativo

- Acesse `pages/admin-login.html` (não há link público para essa página — é intencional).
- Crie contas de admin manualmente em **Supabase → Authentication → Users** (sem cadastro público).
- Depois de logado, `pages/admin.html` permite gerenciar imóveis (com galeria de imagens), corretores,
  depoimentos e os dados institucionais (telefone, WhatsApp, redes sociais etc.) exibidos no site.
- A escrita no banco só é permitida para usuários autenticados — veja as políticas de RLS em `database/schema.sql`.

## 🛠 Próximos passos sugeridos

- Painel administrativo (CRUD de imóveis, corretores e depoimentos) com Supabase Auth
- Upload de imagens direto para o Supabase Storage
- Geração de sitemap.xml automatizada
- Testes de acessibilidade (WCAG) e Lighthouse
