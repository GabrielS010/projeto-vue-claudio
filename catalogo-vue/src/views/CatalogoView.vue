<template>
  <div class="catalog-page">
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand-mark">
          <span class="logo-box" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8" />
              <path d="M12 16v4" />
            </svg>
          </span>
          <div class="brand-text">
            <h1>e-Store</h1>
            <span class="brand-subtitle">Catálogo</span>
          </div>
        </div>

        <div class="header-direita">
          <div class="user-badge" title="Usuário conectado">
            <span class="user-avatar" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <span class="usuario-nome">{{ nomeUsuario }}</span>
          </div>

          <button type="button" @click="sair" class="btn-sair">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Sair</span>
          </button>
        </div>
      </div>
    </header>

    <main class="catalog-main">
      <section class="catalog-hero">
        <span class="hero-badge">Seleção de Tecnologia</span>
        <h2>Encontre o que combina com seu setup.</h2>
        <p>
          Explore nossa seleção de produtos e encontre os equipamentos ideais para seu dia a dia.
        </p>
      </section>

      <section class="catalog-toolbar" aria-label="Busca e resumo do carrinho">
        <div class="search-bar">
          <span class="search-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Pesquisar produto pelo nome..."
            aria-label="Pesquisar produto pelo nome"
          />
        </div>

        <div class="cart-summary" aria-live="polite">
          <span class="cart-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </span>
          <span class="cart-counter">
            Itens no carrinho: <strong class="cart-count-pill">{{ cartCount }}</strong>
          </span>
        </div>
      </section>

      <section aria-label="Lista de produtos">
        <div v-if="filteredProducts.length > 0" class="product-grid">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :name="product.name"
            :price="product.price"
            :image="product.image"
            @add-to-cart="handleAddToCart"
          />
        </div>

        <div v-else class="no-results">
          <div class="no-results-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </div>
          <p>Nenhum produto encontrado na pesquisa.</p>
          <span>Tente buscar por outro termo ou limpar o campo de pesquisa.</span>
        </div>
      </section>
    </main>

    <footer class="rodape">
      <span>e-Store · © 2026 Catálogo de Produtos — Projeto acadêmico</span>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()

const nomeUsuario = ref('Visitante')
const cartCount = ref(0)
const searchQuery = ref('')

onMounted(() => {
  // Lê o usuário salvo no login
  const dados = localStorage.getItem('usuarioLogado')
  if (dados) {
    try {
      nomeUsuario.value = JSON.parse(dados).nome || 'Visitante'
    } catch {
      nomeUsuario.value = 'Visitante'
    }
  }
})

function sair() {
  localStorage.removeItem('usuarioLogado')
  router.push('/login')
}

const products = ref([
  {
    id: 1,
    name: 'Teclado Mecânico RGB',
    price: 350.00,
    image: 'https://s.zst.com.br/cms-assets/2021/12/teclado-mec-nico-rgb-abertura_easy-resize.com.webp'
  },
  {
    id: 2,
    name: 'Mouse Gamer',
    price: 200.00,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQljfEj-VvgusREQ64Fs5_fYxC-ANDkHgokejiYk-Sowg&s=10'
  },
  {
    id: 3,
    name: 'Monitor Ultrawide 29"',
    price: 1200.00,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv-c1tFJfd5jEeMZsXbyrIbIl1nIN60gd3_HfP0pmCtQ&s=10'
  },
  {
    id: 4,
    name: 'Headset Gamer',
    price: 450.00,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRepE89Ul-X97xaplPIJCWWoUaKm6VTuB9h7Ubl7SYOug&s=10'
  },
  {
    id: 5,
    name: 'Mousepad Gigante',
    price: 80.00,
    image: 'https://cdn.iset.io/assets/55268/produtos/56844/mouse-pad-leao-branco-chines-nuvens-02.jpg'
  }
])

// Computed property para filtro de busca
const filteredProducts = computed(() => {
  const term = searchQuery.value.toLowerCase()
  return products.value.filter(product =>
    product.name.toLowerCase().includes(term)
  )
})

const handleAddToCart = () => {
  cartCount.value++
}
</script>

<style scoped>
.catalog-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
  color: var(--text-color);
}

/* Cabeçalho */
.topbar {
  background-color: var(--surface-color);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 20;
}

.topbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand-mark {
  display: flex;
  align-items: center;
  gap: 11px;
}

.logo-box {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: var(--primary-color);
  color: var(--surface-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.brand-text h1 {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-color);
}

.brand-subtitle {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--muted-color);
  padding-left: 8px;
  border-left: 1px solid var(--border-color);
}

.header-direita {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 8px;
  background-color: var(--surface-subtle);
  border: 1px solid var(--border-color);
  border-radius: 999px;
}

.user-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: var(--accent-color);
  color: var(--text-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.usuario-nome {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-color);
}

.btn-sair {
  background-color: var(--surface-color);
  color: var(--muted-color);
  border: 1px solid var(--border-color);
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.btn-sair:hover {
  border-color: var(--text-color);
  color: var(--text-color);
  background-color: var(--bg-color);
}

.btn-sair:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

/* Conteúdo principal */
.catalog-main {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 36px 24px 56px;
}

.catalog-hero {
  margin-bottom: 28px;
  max-width: 640px;
}

.hero-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: var(--accent-color);
  color: var(--text-color);
  margin-bottom: 12px;
}

.catalog-hero h2 {
  margin: 0 0 10px;
  font-size: clamp(1.6rem, 2.8vw, 2.15rem);
  line-height: 1.2;
  letter-spacing: -0.025em;
  color: var(--text-color);
}

.catalog-hero p {
  margin: 0;
  font-size: 1rem;
  color: var(--muted-color);
  line-height: 1.6;
}

/* Barra de ferramentas: Pesquisa + Carrinho */
.catalog-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.search-bar {
  position: relative;
  flex: 1;
  min-width: 240px;
}

.search-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted-color);
  display: inline-flex;
  pointer-events: none;
  transition: color 0.15s ease;
}

.search-bar:focus-within .search-icon {
  color: var(--primary-color);
}

.search-bar input {
  width: 100%;
  height: 48px;
  padding: 0 16px 0 44px;
  font-size: 0.975rem;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background-color: var(--surface-color);
  color: var(--text-color);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.search-bar input::placeholder {
  color: var(--placeholder-color);
}

.search-bar input:hover {
  border-color: var(--border-hover);
}

.search-bar input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: var(--focus-ring);
}

.cart-summary {
  height: 48px;
  padding: 0 16px;
  background-color: var(--primary-color);
  color: var(--surface-color);
  border-radius: 10px;
  box-shadow: var(--shadow-sm);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.925rem;
  font-weight: 500;
  white-space: nowrap;
}

.cart-icon {
  display: inline-flex;
  opacity: 0.92;
}

.cart-counter {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.cart-count-pill {
  min-width: 26px;
  height: 26px;
  padding: 0 8px;
  border-radius: 999px;
  background-color: var(--accent-color);
  color: var(--text-color);
  font-size: 0.85rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Grade de produtos */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}

/* Estado sem resultados */
.no-results {
  background-color: var(--surface-color);
  border: 1px dashed var(--border-color);
  border-radius: 14px;
  padding: 48px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.no-results-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background-color: var(--surface-subtle);
  color: var(--muted-color);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}

.no-results p {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-color);
}

.no-results span {
  font-size: 0.9rem;
  color: var(--muted-color);
}

/* Rodapé em fluxo flexível */
.rodape {
  background-color: var(--surface-color);
  border-top: 1px solid var(--border-color);
  padding: 14px 24px;
  text-align: center;
  font-size: 0.82rem;
  color: var(--muted-color);
}

/* Responsividade */
@media (max-width: 640px) {
  .topbar-inner {
    padding: 12px 16px;
  }

  .brand-subtitle {
    display: none;
  }

  .catalog-main {
    padding: 24px 16px 40px;
  }

  .catalog-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-bar {
    min-width: 0;
  }

  .cart-summary {
    justify-content: space-between;
  }

  .product-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

@media (max-width: 420px) {
  .header-direita {
    gap: 8px;
  }

  .user-badge {
    padding: 5px 10px 5px 6px;
    gap: 6px;
  }

  .usuario-nome {
    font-size: 0.8rem;
  }

  .btn-sair {
    padding: 7px 10px;
    font-size: 0.8rem;
  }
}
</style>
