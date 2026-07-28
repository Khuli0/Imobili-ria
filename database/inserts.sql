-- =========================================================
-- inserts.sql
-- Dados de exemplo para popular o banco em ambiente de desenvolvimento.
-- Execute schema.sql antes deste arquivo.
-- =========================================================

-- =========================================================
-- Settings
-- =========================================================
insert into settings (company_name, phone, email, whatsapp, address, instagram, facebook, youtube, logo)
values (
  'Vívere Imóveis',
  '(11) 4002-8922',
  'contato@vivereimoveis.com.br',
  '5511999999999',
  'Av. Brigadeiro Faria Lima, 1234 - São Paulo, SP',
  'https://instagram.com/vivereimoveis',
  'https://facebook.com/vivereimoveis',
  'https://youtube.com/@vivereimoveis',
  'assets/logo/logo.png'
);

-- =========================================================
-- Agents
-- =========================================================
insert into agents (id, name, photo, phone, email, instagram, specialty) values
  ('11111111-1111-1111-1111-111111111111', 'Marina Alves', 'assets/team/marina.jpg', '5511988887777', 'marina@vivereimoveis.com.br', 'https://instagram.com/marina.imoveis', 'Imóveis residenciais de alto padrão'),
  ('22222222-2222-2222-2222-222222222222', 'Rafael Souza', 'assets/team/rafael.jpg', '5511988886666', 'rafael@vivereimoveis.com.br', 'https://instagram.com/rafael.imoveis', 'Lançamentos e apartamentos'),
  ('33333333-3333-3333-3333-333333333333', 'Camila Torres', 'assets/team/camila.jpg', '5511988885555', 'camila@vivereimoveis.com.br', 'https://instagram.com/camila.imoveis', 'Locação residencial e comercial'),
  ('44444444-4444-4444-4444-444444444444', 'Bruno Lima', 'assets/team/bruno.jpg', '5511988884444', 'bruno@vivereimoveis.com.br', 'https://instagram.com/bruno.imoveis', 'Terrenos e imóveis comerciais');

-- =========================================================
-- Properties
-- =========================================================
insert into properties (id, title, description, price, city, state, type, purpose, bedrooms, bathrooms, garage, area, featured, agent_id) values
  ('aaaaaaaa-0001-0001-0001-000000000001', 'Casa moderna com piscina no Jardim Europa', 'Casa contemporânea com amplos espaços integrados, piscina aquecida, jardim paisagístico e acabamento premium.', 2850000, 'São Paulo', 'SP', 'casa', 'venda', 4, 3, 4, 380, true, '11111111-1111-1111-1111-111111111111'),
  ('aaaaaaaa-0002-0002-0002-000000000002', 'Apartamento com vista panorâmica na Vila Olímpia', 'Apartamento de alto padrão com varanda gourmet, vista livre e infraestrutura de lazer completa.', 1650000, 'São Paulo', 'SP', 'apartamento', 'venda', 3, 2, 2, 145, true, '22222222-2222-2222-2222-222222222222'),
  ('aaaaaaaa-0003-0003-0003-000000000003', 'Cobertura duplex em Moema', 'Cobertura duplex com terraço privativo, churrasqueira e vista para o parque.', 3200000, 'São Paulo', 'SP', 'cobertura', 'venda', 4, 4, 3, 310, true, '11111111-1111-1111-1111-111111111111'),
  ('aaaaaaaa-0004-0004-0004-000000000004', 'Apartamento para alugar no Itaim Bibi', 'Apartamento mobiliado, próximo ao metrô e a grandes empresas.', 6500, 'São Paulo', 'SP', 'apartamento', 'aluguel', 2, 2, 1, 82, true, '33333333-3333-3333-3333-333333333333'),
  ('aaaaaaaa-0005-0005-0005-000000000005', 'Casa térrea para alugar em Alphaville', 'Casa térrea em condomínio fechado, com área de lazer completa.', 8900, 'Barueri', 'SP', 'casa', 'aluguel', 3, 3, 2, 220, true, '33333333-3333-3333-3333-333333333333'),
  ('aaaaaaaa-0006-0006-0006-000000000006', 'Lançamento Residencial Verde Vida', 'Novo empreendimento com unidades de 2 e 3 dormitórios e ampla área de lazer.', 890000, 'São Paulo', 'SP', 'apartamento', 'lancamento', 2, 2, 1, 68, true, '22222222-2222-2222-2222-222222222222'),
  ('aaaaaaaa-0007-0007-0007-000000000007', 'Terreno comercial na Marginal', 'Terreno plano, ótima localização para empreendimento comercial.', 4200000, 'São Paulo', 'SP', 'terreno', 'venda', 0, 0, 0, 1200, false, '44444444-4444-4444-4444-444444444444'),
  ('aaaaaaaa-0008-0008-0008-000000000008', 'Sala comercial no centro empresarial', 'Sala comercial pronta para uso, andar alto e vista para a cidade.', 780000, 'São Paulo', 'SP', 'comercial', 'venda', 0, 1, 1, 55, false, '44444444-4444-4444-4444-444444444444'),
  ('aaaaaaaa-0009-0009-0009-000000000009', 'Casa de campo em Campos do Jordão', 'Casa aconchegante com lareira, ideal para descanso e temporada.', 1950000, 'Campos do Jordão', 'SP', 'casa', 'venda', 3, 2, 3, 210, false, '11111111-1111-1111-1111-111111111111');

-- =========================================================
-- Property Images
-- =========================================================
insert into property_images (property_id, image_url, "order") values
  ('aaaaaaaa-0001-0001-0001-000000000001', 'assets/properties/casa1/foto1.jpg', 0),
  ('aaaaaaaa-0001-0001-0001-000000000001', 'assets/properties/casa1/foto2.jpg', 1),
  ('aaaaaaaa-0001-0001-0001-000000000001', 'assets/properties/casa1/foto3.jpg', 2),
  ('aaaaaaaa-0002-0002-0002-000000000002', 'assets/properties/apartamento1/foto1.jpg', 0),
  ('aaaaaaaa-0002-0002-0002-000000000002', 'assets/properties/apartamento1/foto2.jpg', 1),
  ('aaaaaaaa-0003-0003-0003-000000000003', 'assets/properties/casa2/foto1.jpg', 0),
  ('aaaaaaaa-0003-0003-0003-000000000003', 'assets/properties/casa2/foto2.jpg', 1);

-- =========================================================
-- Testimonials
-- =========================================================
insert into testimonials (client, photo, rating, comment) values
  ('Fernanda Costa', 'assets/team/cliente1.jpg', 5, 'Atendimento impecável do início ao fim. Encontramos a casa dos sonhos em poucas semanas.'),
  ('João Pedro Martins', 'assets/team/cliente2.jpg', 5, 'Equipe extremamente profissional. Todo o processo de financiamento foi facilitado por eles.'),
  ('Luiza Fernandes', 'assets/team/cliente3.jpg', 4, 'Ótima experiência alugando meu apartamento. Recomendo a todos.'),
  ('Carlos Mendes', 'assets/team/cliente4.jpg', 5, 'Vendi meu imóvel em tempo recorde com uma avaliação justa e transparente.');
