# Banco de Dados — Vívere Imóveis

Este diretório contém tudo o que é necessário para configurar o banco de dados no Supabase.

## Arquivos

| Arquivo | Descrição |
|---|---|
| `schema.sql` | Cria todas as tabelas, índices, relacionamentos e políticas de segurança (RLS). |
| `inserts.sql` | Popula o banco com dados de exemplo (imóveis, corretores, depoimentos, configurações). |

## Passo a passo

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No painel do Supabase, acesse **SQL Editor**.
3. Cole e execute o conteúdo de `schema.sql`.
4. Em seguida, cole e execute o conteúdo de `inserts.sql` (opcional, apenas para dados de exemplo).
5. Acesse **Project Settings → API** e copie:
   - `Project URL` → cole em `config/config.js` no campo `SUPABASE_URL`
   - `anon public key` → cole em `config/config.js` no campo `SUPABASE_KEY`
6. Faça upload das imagens reais em **Storage** (ou substitua os caminhos de `assets/`) e atualize as URLs nas tabelas `properties`, `property_images`, `agents` e `testimonials`.

## Modelo de dados

```
properties
├── id (uuid, PK)
├── title, description
├── price, area
├── city, state
├── type (casa | apartamento | terreno | comercial | cobertura)
├── purpose (venda | aluguel | lancamento)
├── bedrooms, bathrooms, garage
├── featured (boolean)
├── agent_id (FK → agents.id)
└── created_at

property_images
├── id (uuid, PK)
├── property_id (FK → properties.id)
├── image_url
└── order

agents
├── id (uuid, PK)
├── name, photo, phone, email, instagram, specialty
└── created_at

testimonials
├── id (uuid, PK)
├── client, photo, rating, comment
└── created_at

settings
├── id (uuid, PK)
└── company_name, phone, email, whatsapp, address, instagram, facebook, youtube, logo
```

## Segurança (RLS)

Todas as tabelas têm **Row Level Security** habilitado com duas camadas de política:

- **Leitura pública** (`SELECT`): liberada para qualquer visitante — é o que alimenta o site institucional.
- **Escrita** (`INSERT`/`UPDATE`/`DELETE`): liberada apenas para usuários **autenticados** via Supabase Auth.
  Como não existe cadastro público no site, qualquer conta autenticada é, por definição, uma conta de admin.

### Criando um administrador

1. No painel do Supabase, vá em **Authentication → Users → Add user**.
2. Cadastre e-mail e senha do administrador (marque "Auto Confirm User" para liberar o acesso imediatamente).
3. Acesse `pages/admin-login.html` no site e entre com essas credenciais.

Não crie uma tela pública de cadastro — contas de admin devem sempre ser criadas manualmente pelo painel do Supabase.

## Painel administrativo

O projeto já inclui um painel administrativo funcional:

- `pages/admin-login.html` — login com e-mail e senha (Supabase Auth)
- `pages/admin.html` — CRUD completo de imóveis (com galeria de imagens), corretores, depoimentos e configurações da empresa

### Upload de imagens

O painel admin faz upload de fotos direto do computador do usuário (sem precisar de link/URL manual).
Isso usa o **Supabase Storage**, através de um bucket público chamado `uploads` que já é criado
automaticamente ao rodar o `schema.sql` (seção "Storage" no final do arquivo).

Se você já rodou o `schema.sql` antes dessa funcionalidade existir, rode apenas o trecho novo:

```sql
insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do nothing;

create policy "Public read uploads" on storage.objects
  for select using (bucket_id = 'uploads');

create policy "Authenticated upload to uploads" on storage.objects
  for insert with check (bucket_id = 'uploads' and auth.role() = 'authenticated');

create policy "Authenticated update uploads" on storage.objects
  for update using (bucket_id = 'uploads' and auth.role() = 'authenticated');

create policy "Authenticated delete uploads" on storage.objects
  for delete using (bucket_id = 'uploads' and auth.role() = 'authenticated');
```

Depois de rodar, confira em **Storage** no painel do Supabase se o bucket `uploads` aparece como público.

## Expansão futura

A estrutura já está preparada para receber, sem grandes alterações:
- Tabela `users`/`profiles` para autenticação de administradores e corretores;
- Tabela `leads` para armazenar contatos recebidos pelo formulário;
- Campo `slug` em `properties` para URLs amigáveis (`/imovel/casa-jardim-europa`);
- Storage de imagens diretamente no Supabase Storage no lugar de caminhos estáticos.
