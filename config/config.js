/**
 * config.js
 * Configurações globais do projeto.
 * NÃO versionar este arquivo com chaves reais em produção — utilize variáveis de ambiente
 * ou um processo de build para injetar os valores corretos.
 */

const CONFIG = {
  SUPABASE_URL: 'https://ogssepquoowsmagyvznw.supabase.co',
  SUPABASE_KEY: 'sb_publishable_qq9Uaei6pVHX4KAAAbS6Vw_ay3u2XFG',

  COMPANY: {
    name: 'Vívere Imóveis',
    whatsapp: '5511999999999',
    phone: '(11) 4002-8922',
    email: 'contato@vivereimoveis.com.br',
    address: 'Av. Brigadeiro Faria Lima, 1234 - São Paulo, SP',
    instagram: 'https://instagram.com/vivereimoveis111',
    facebook: 'https://facebook.com/vivereimoveis111',
    youtube: 'https://youtube.com/@vivereimoveis111'
  },

  // Quantidade de imóveis carregados por página (paginação / lazy load)
  PROPERTIES_PER_PAGE: 9,

  // Caminho base para assets de imóveis
  PROPERTIES_ASSETS_PATH: '../assets/properties/'
};

// Congela o objeto para evitar alterações acidentais em runtime
Object.freeze(CONFIG);
