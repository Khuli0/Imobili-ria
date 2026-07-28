/**
 * supabase.js
 * Camada de acesso ao Supabase. Todas as chamadas ao banco de dados
 * devem passar por este módulo — nenhuma outra parte do app deve
 * conhecer detalhes de tabelas ou da API do Supabase diretamente.
 *
 * Requer que o script UMD do supabase-js esteja carregado antes deste
 * arquivo (ver <script> no <head> do HTML):
 * https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js
 */

const supabaseClient = (function initSupabase() {
  try {
    if (typeof window.supabase === 'undefined') {
      console.error('[Supabase] SDK não encontrado. Verifique se o script foi carregado no <head>.');
      return null;
    }
    return window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);
  } catch (error) {
    console.error('[Supabase] Falha ao inicializar cliente:', error);
    return null;
  }
})();

/**
 * Wrapper padrão para tratamento de erros em todas as consultas.
 * @param {Promise} queryPromise
 * @returns {Promise<{data: any, error: any}>}
 */
async function runQuery(queryPromise) {
  try {
    const { data, error } = await queryPromise;
    if (error) {
      console.error('[Supabase] Erro na consulta:', error.message);
      return { data: null, error };
    }
    return { data, error: null };
  } catch (err) {
    console.error('[Supabase] Erro inesperado:', err);
    return { data: null, error: err };
  }
}

const SupabaseAPI = {
  /* ---------------------- PROPERTIES ---------------------- */

  /**
   * Busca imóveis com filtros opcionais.
   * @param {object} filters { type, city, purpose, minPrice, maxPrice, featured, limit, offset }
   */
  async getProperties(filters = {}) {
    if (!supabaseClient) return { data: [], error: 'no-client' };

    let query = supabaseClient
      .from('properties')
      .select('*, property_images(*)')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (filters.type) query = query.ilike('type', filters.type.trim());
    if (filters.city) {
      // Remove acentos do texto digitado para comparar com a coluna "city_unaccent"
      const normalizedCity = filters.city.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      query = query.ilike('city_unaccent', `%${normalizedCity}%`);
    }
    if (filters.purpose) query = query.ilike('purpose', filters.purpose.trim());
    if (filters.minPrice) query = query.gte('price', filters.minPrice);
    if (filters.maxPrice) query = query.lte('price', filters.maxPrice);
    if (filters.featured) query = query.eq('featured', true);
    if (filters.limit) query = query.limit(filters.limit);
    if (filters.offset) query = query.range(filters.offset, filters.offset + (filters.limit || 9) - 1);

    return runQuery(query);
  },

  /**
   * Busca um único imóvel pelo ID, incluindo imagens e corretor relacionado.
   */
  async getPropertyById(id) {
    if (!supabaseClient) return { data: null, error: 'no-client' };

    return runQuery(
      supabaseClient
        .from('properties')
        .select('*, property_images(*), agents(*)')
        .eq('id', id)
        .single()
    );
  },

  /**
   * Busca imóveis relacionados (mesma cidade ou mesmo tipo), excluindo o atual.
   */
  async getRelatedProperties(currentId, city, type) {
    if (!supabaseClient) return { data: [], error: 'no-client' };

    return runQuery(
      supabaseClient
        .from('properties')
        .select('*, property_images(*)')
        .neq('id', currentId)
        .or(`city.eq.${city},type.eq.${type}`)
        .limit(3)
    );
  },

  /* ---------------------- AGENTS ---------------------- */

  async getAgents() {
    if (!supabaseClient) return { data: [], error: 'no-client' };
    return runQuery(supabaseClient.from('agents').select('*'));
  },

  /* ---------------------- TESTIMONIALS ---------------------- */

  async getTestimonials() {
    if (!supabaseClient) return { data: [], error: 'no-client' };
    return runQuery(
      supabaseClient.from('testimonials').select('*').order('id', { ascending: true })
    );
  },

  /* ---------------------- SETTINGS ---------------------- */

  async getSettings() {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('settings').select('*').limit(1).single());
  },

  /* =========================================================
     ADMIN — operações de escrita (exigem usuário autenticado
     e políticas de RLS liberadas para o papel `authenticated`)
  ========================================================= */

  /* ---- Properties (admin) ---- */

  async adminGetAllProperties() {
    if (!supabaseClient) return { data: [], error: 'no-client' };
    return runQuery(
      supabaseClient
        .from('properties')
        .select('*, property_images(*), agents(name)')
        .order('created_at', { ascending: false })
    );
  },

  async createProperty(payload) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('properties').insert(payload).select().single());
  },

  async updateProperty(id, payload) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('properties').update(payload).eq('id', id).select().single());
  },

  async deleteProperty(id) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('properties').delete().eq('id', id));
  },

  /**
   * Substitui todas as imagens de um imóvel pela nova lista de URLs.
   */
  async replacePropertyImages(propertyId, imageUrls = []) {
    if (!supabaseClient) return { data: null, error: 'no-client' };

    const del = await runQuery(supabaseClient.from('property_images').delete().eq('property_id', propertyId));
    if (del.error) return del;

    if (!imageUrls.length) return { data: [], error: null };

    const rows = imageUrls.map((url, index) => ({ property_id: propertyId, image_url: url, order: index }));
    return runQuery(supabaseClient.from('property_images').insert(rows).select());
  },

  /* ---- Agents (admin) ---- */

  async createAgent(payload) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('agents').insert(payload).select().single());
  },

  async updateAgent(id, payload) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('agents').update(payload).eq('id', id).select().single());
  },

  async deleteAgent(id) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('agents').delete().eq('id', id));
  },

  /* ---- Testimonials (admin) ---- */

  async createTestimonial(payload) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('testimonials').insert(payload).select().single());
  },

  async updateTestimonial(id, payload) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('testimonials').update(payload).eq('id', id).select().single());
  },

  async deleteTestimonial(id) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('testimonials').delete().eq('id', id));
  },

  /* ---- Settings (admin) ---- */

  async upsertSettings(payload) {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    return runQuery(supabaseClient.from('settings').upsert(payload).select().single());
  },

  /* ---- Upload de imagens (Storage) ---- */

  /**
   * Envia um arquivo de imagem para o bucket "uploads" e retorna a URL pública.
   * @param {File} file
   * @param {string} folder subpasta dentro do bucket (ex: 'properties', 'agents', 'testimonials', 'settings')
   */
  async uploadImage(file, folder = 'general') {
    if (!supabaseClient) return { data: null, error: 'no-client' };
    if (!file) return { data: null, error: 'no-file' };

    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    const safeExt = ext.replace(/[^a-z0-9]/g, '') || 'jpg';
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

    try {
      const { error: uploadError } = await supabaseClient.storage
        .from('uploads')
        .upload(fileName, file, { cacheControl: '3600', upsert: false });

      if (uploadError) {
        console.error('[Supabase Storage] Erro no upload:', uploadError.message);
        return { data: null, error: uploadError };
      }

      const { data } = supabaseClient.storage.from('uploads').getPublicUrl(fileName);
      return { data: data.publicUrl, error: null };
    } catch (err) {
      console.error('[Supabase Storage] Erro inesperado:', err);
      return { data: null, error: err };
    }
  }
};