/**
 * auth.js
 * Wrapper de autenticação (Supabase Auth) usado exclusivamente
 * pelo painel administrativo (pages/admin-login.html e pages/admin.html).
 *
 * Importante: não existe cadastro público de administradores no site.
 * As contas de admin devem ser criadas manualmente pelo dono do projeto
 * em Supabase → Authentication → Users (ou via convite por e-mail).
 */

const Auth = (function () {
  async function login(email, password) {
    if (!supabaseClient) return { data: null, error: { message: 'Cliente Supabase não configurado.' } };
    return supabaseClient.auth.signInWithPassword({ email, password });
  }

  async function logout() {
    if (!supabaseClient) return;
    await supabaseClient.auth.signOut();
    window.location.href = 'admin-login.html';
  }

  async function getSession() {
    if (!supabaseClient) return null;
    const { data } = await supabaseClient.auth.getSession();
    return data.session || null;
  }

  /**
   * Garante que existe uma sessão ativa; caso contrário, redireciona para o login.
   * Deve ser chamado no topo de toda página administrativa protegida.
   */
  async function requireAuth() {
    const session = await getSession();
    if (!session) {
      window.location.href = 'admin-login.html';
      return null;
    }
    return session;
  }

  /**
   * Nas páginas de login: se o usuário já estiver autenticado, pula direto pro painel.
   */
  async function redirectIfAuthenticated(targetUrl = 'admin.html') {
    const session = await getSession();
    if (session) window.location.href = targetUrl;
  }

  return { login, logout, getSession, requireAuth, redirectIfAuthenticated };
})();

window.Auth = Auth;
