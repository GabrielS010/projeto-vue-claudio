<template>
  <div class="login-page">
    <main class="login-split">
      <!-- Painel esquerdo: identidade visual e vitrine da loja -->
      <section class="brand-panel" aria-label="Apresentação da e-Store">
        <div class="brand-panel-inner">
          <div class="brand-top">
            <div class="brand-mark">
              <span class="logo-box" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8" />
                  <path d="M12 16v4" />
                </svg>
              </span>
              <span class="brand-name">e-Store</span>
            </div>
            <span class="brand-tag">Tech &amp; Setup</span>
          </div>

          <div class="brand-copy">
            <h1>Tecnologia para transformar seu espaço.</h1>
            <p>
              Encontre produtos que combinam com seu estilo e leve seu setup para outro nível.
            </p>
          </div>

          <!-- Composição visual com produtos reais do catálogo -->
          <div class="showcase-stage" aria-hidden="true">
            <div class="showcase-shape-accent"></div>
            <svg class="showcase-grid-lines" viewBox="0 0 320 220" fill="none">
              <path d="M0 44H320M0 110H320M0 176H320" stroke="currentColor" stroke-dasharray="4 4" />
              <path d="M64 0V220M160 0V220M256 0V220" stroke="currentColor" stroke-dasharray="4 4" />
            </svg>

            <div class="showcase-cards">
              <div class="mini-product mini-product--featured">
                <div class="mini-thumb">
                  <img
                    src="https://s.zst.com.br/cms-assets/2021/12/teclado-mec-nico-rgb-abertura_easy-resize.com.webp"
                    alt=""
                  />
                </div>
                <div class="mini-meta">
                  <span class="mini-label">Periféricos</span>
                  <strong>Teclado Mecânico RGB</strong>
                </div>
              </div>

              <div class="mini-product-row">
                <div class="mini-product mini-product--compact">
                  <div class="mini-thumb mini-thumb--sm">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv-c1tFJfd5jEeMZsXbyrIbIl1nIN60gd3_HfP0pmCtQ&s=10"
                      alt=""
                    />
                  </div>
                  <div class="mini-meta">
                    <strong>Monitor 29"</strong>
                    <span>Ultrawide</span>
                  </div>
                </div>

                <div class="mini-product mini-product--compact">
                  <div class="mini-thumb mini-thumb--sm">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRepE89Ul-X97xaplPIJCWWoUaKm6VTuB9h7Ubl7SYOug&s=10"
                      alt=""
                    />
                  </div>
                  <div class="mini-meta">
                    <strong>Headset Gamer</strong>
                    <span>Áudio imersivo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="brand-highlights">
            <div class="highlight-item">
              <span class="highlight-dot"></span>
              <span>Equipamentos selecionados</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-dot"></span>
              <span>Catálogo atualizado</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Painel direito: formulário de autenticação -->
      <section class="form-panel" aria-label="Formulário de login">
        <div class="form-container">
          <div class="form-header">
            <span class="form-eyebrow">Área do usuário</span>
            <h2>Bem-vindo de volta</h2>
            <p>Acesse sua conta com e-mail e senha para abrir o catálogo de produtos.</p>
          </div>

          <form @submit.prevent="handleLogin" class="login-form">
            <div class="campo">
              <label for="email">E-mail</label>
              <div class="input-wrapper">
                <span class="input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  id="email"
                  v-model="email"
                  type="email"
                  placeholder="admin@teste.com"
                  required
                  autocomplete="email"
                  :disabled="carregando"
                />
              </div>
            </div>

            <div class="campo">
              <label for="senha">Senha</label>
              <div class="input-wrapper">
                <span class="input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="senha"
                  v-model="senha"
                  type="password"
                  placeholder="••••••"
                  required
                  autocomplete="current-password"
                  :disabled="carregando"
                />
              </div>
            </div>

            <div v-if="erro" class="mensagem-erro" role="alert">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{{ erro }}</span>
            </div>

            <button type="submit" :disabled="carregando" class="btn-entrar">
              <span v-if="carregando" class="spinner" aria-hidden="true"></span>
              <span>{{ carregando ? "Entrando..." : "Entrar" }}</span>
            </button>
          </form>
        </div>
      </section>
    </main>

    <footer class="rodape">
      <span>e-Store · © 2026 Catálogo de Produtos — Projeto acadêmico</span>
    </footer>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const senha = ref("");
const erro = ref("");
const carregando = ref(false);

// Usuário de teste (simulação)
const usuarioValido = { email: "admin@teste.com", senha: "123456" };

async function handleLogin() {
  erro.value = "";
  carregando.value = true;

  // Simula latência de uma requisição real
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (
    email.value === usuarioValido.email &&
    senha.value === usuarioValido.senha
  ) {
    localStorage.setItem(
      "usuarioLogado",
      JSON.stringify({ nome: "Administrador", email: email.value }),
    );
    router.push("/catalogo");
  } else {
    erro.value = "E-mail ou senha incorretos.";
    carregando.value = false;
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
  color: var(--text-color);
}

.login-split {
  flex: 1;
  display: flex;
  width: 100%;
}

/* Painel Esquerdo: 43% no desktop */
.brand-panel {
  flex: 0 0 43%;
  background-color: var(--bg-color);
  border-right: 1px solid var(--border-color);
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.brand-panel-inner {
  max-width: 460px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.brand-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.logo-box {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: var(--primary-color);
  color: var(--surface-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-sm);
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-color);
}

.brand-tag {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  padding: 5px 11px;
  border-radius: 999px;
  background-color: var(--accent-color);
  color: var(--text-color);
}

.brand-copy h1 {
  margin: 0 0 12px;
  font-size: clamp(1.7rem, 2.5vw, 2.25rem);
  line-height: 1.18;
  letter-spacing: -0.025em;
  color: var(--text-color);
}

.brand-copy p {
  margin: 0;
  font-size: 0.975rem;
  color: var(--muted-color);
  line-height: 1.6;
}

/* Composição visual de produtos do catálogo */
.showcase-stage {
  position: relative;
  padding: 20px;
  border-radius: var(--radius-lg);
  background-color: var(--surface-subtle);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.showcase-shape-accent {
  position: absolute;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background-color: var(--accent-color);
  opacity: 0.55;
  top: -55px;
  right: -40px;
  pointer-events: none;
}

.showcase-grid-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--border-color);
  opacity: 0.7;
  pointer-events: none;
}

.showcase-cards {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mini-product {
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
}

.mini-product--featured {
  padding: 12px 14px;
}

.mini-product-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.mini-product--compact {
  padding: 10px;
  gap: 10px;
}

.mini-thumb {
  width: 72px;
  height: 54px;
  flex-shrink: 0;
  border-radius: var(--radius-sm);
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mini-thumb--sm {
  width: 48px;
  height: 44px;
  padding: 4px;
}

.mini-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.mini-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mini-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--primary-color);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.mini-meta strong {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-color);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mini-product--compact .mini-meta strong {
  font-size: 0.8rem;
}

.mini-meta span {
  font-size: 0.75rem;
  color: var(--muted-color);
}

.brand-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}

.highlight-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--muted-color);
  font-weight: 500;
}

.highlight-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--primary-color);
}

/* Painel Direito: Formulário sobre superfície branca */
.form-panel {
  flex: 1;
  background-color: var(--surface-color);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
}

.form-container {
  width: 100%;
  max-width: 400px;
}

.form-header {
  margin-bottom: 28px;
}

.form-eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: 8px;
  letter-spacing: 0.02em;
}

.form-header h2 {
  margin: 0 0 8px;
  font-size: 1.75rem;
  letter-spacing: -0.02em;
  color: var(--text-color);
}

.form-header p {
  margin: 0;
  font-size: 0.94rem;
  color: var(--muted-color);
  line-height: 1.5;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.campo label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-color);
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 14px;
  color: var(--muted-color);
  display: inline-flex;
  pointer-events: none;
  transition: color 0.15s ease;
}

.input-wrapper:focus-within .input-icon {
  color: var(--primary-color);
}

.campo input {
  width: 100%;
  padding: 12px 14px 12px 42px;
  font-size: 0.975rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background-color: var(--surface-color);
  color: var(--text-color);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.campo input::placeholder {
  color: var(--placeholder-color);
}

.campo input:hover:not(:disabled) {
  border-color: var(--border-hover);
}

.campo input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: var(--focus-ring);
}

.campo input:disabled {
  background-color: var(--bg-color);
  opacity: 0.7;
  cursor: not-allowed;
}

.mensagem-erro {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 11px 14px;
  border-radius: var(--radius-sm);
  background-color: var(--error-bg);
  border: 1px solid var(--error-border);
  color: var(--error-color);
  font-size: 0.875rem;
  font-weight: 500;
}

.mensagem-erro svg {
  flex-shrink: 0;
}

.btn-entrar {
  margin-top: 4px;
  height: 46px;
  padding: 0 20px;
  font-size: 0.975rem;
  font-weight: 600;
  background-color: var(--primary-color);
  color: var(--surface-color);
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: background-color 0.2s ease, transform 0.1s ease;
}

.btn-entrar:hover:not(:disabled) {
  background-color: var(--primary-hover);
}

.btn-entrar:active:not(:disabled) {
  transform: translateY(1px);
}

.btn-entrar:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.btn-entrar:disabled {
  opacity: 0.72;
  cursor: not-allowed;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: var(--surface-color);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Rodapé discreto em fluxo flexível (sem position: fixed) */
.rodape {
  background-color: var(--surface-color);
  border-top: 1px solid var(--border-color);
  padding: 14px 24px;
  text-align: center;
  font-size: 0.82rem;
  color: var(--muted-color);
}

/* Responsividade Tablet / Celular */
@media (max-width: 900px) {
  .login-split {
    flex-direction: column;
  }

  .brand-panel {
    flex: none;
    border-right: none;
    border-bottom: 1px solid var(--border-color);
    padding: 28px 24px;
  }

  .brand-panel-inner {
    max-width: 540px;
    gap: 18px;
  }

  .showcase-stage,
  .brand-highlights {
    display: none;
  }

  .form-panel {
    padding: 36px 24px;
    align-items: flex-start;
  }

  .form-container {
    margin: 0 auto;
    max-width: 440px;
  }
}

@media (max-width: 480px) {
  .brand-panel {
    padding: 22px 20px;
  }

  .brand-copy h1 {
    font-size: 1.45rem;
  }

  .brand-copy p {
    font-size: 0.9rem;
  }

  .form-panel {
    padding: 28px 20px 36px;
  }

  .form-header h2 {
    font-size: 1.5rem;
  }
}
</style>
