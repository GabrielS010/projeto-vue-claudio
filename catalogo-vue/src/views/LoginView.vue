<template>
  <div class="login-page">
    <main class="login-wrapper">
      <div class="login-card">
        <div class="login-header">
          <h1>e-Store</h1>
          <p>Acesse sua conta para continuar</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="campo">
            <label for="email">E-mail</label>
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

          <div class="campo">
            <label for="senha">Senha</label>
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

          <p v-if="erro" class="mensagem-erro" role="alert">{{ erro }}</p>

          <button type="submit" :disabled="carregando" class="btn-entrar">
            {{ carregando ? "Entrando..." : "Entrar" }}
          </button>
        </form>
      </div>
    </main>

    <footer class="rodape">
      © 2026 Catálogo de Produtos — Projeto acadêmico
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

.login-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px 80px;
}

.login-card {
  background-color: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.4);
  padding: 40px 36px;
  width: 100%;
  max-width: 400px;
}

.login-header {
  margin-bottom: 28px;
  text-align: center;
}

.login-header h1 {
  margin: 0 0 6px;
  font-size: 1.8rem;
}

.login-header p {
  margin: 0;
  color: #94a3b8;
  font-size: 0.95rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.campo label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #94a3b8;
}

.campo input {
  padding: 12px 14px;
  font-size: 1rem;
  border: 1px solid #334155;
  border-radius: 8px;
  background-color: #0f172a;
  color: var(--text-color);
  font-family: inherit;
  transition: border-color 0.15s;
}

.campo input:focus {
  outline: none;
  border-color: var(--primary-color);
}

.campo input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.mensagem-erro {
  margin: 0;
  font-size: 0.875rem;
  color: #f87171;
  text-align: center;
}

.btn-entrar {
  margin-top: 4px;
  padding: 13px;
  font-size: 1rem;
  font-weight: 600;
  font-family: inherit;
  background-color: var(--primary-color);
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-entrar:hover:not(:disabled) {
  background-color: #4338ca;
}

.btn-entrar:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.rodape {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
  padding: 12px 20px;
  font-size: 0.8rem;
  color: #94a3b8;
  background-color: var(--bg-color);
  border-top: 1px solid #334155;
}

@media (max-width: 480px) {
  .login-card {
    padding: 28px 20px;
  }
}
</style>
