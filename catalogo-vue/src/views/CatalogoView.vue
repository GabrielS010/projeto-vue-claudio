<template>
  <div class="app-container">
    <header>
      <h1>e-Store</h1>
      <div class="header-direita">
        <span class="usuario-nome">{{ nomeUsuario }}</span>
        <button @click="sair" class="btn-sair">Sair</button>
      </div>
    </header>

    <main>
      <div class="cart-bar">
        <span class="cart-counter">Itens no carrinho: {{ cartCount }}</span>
      </div>

      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Pesquisar produto pelo nome..."
        />
      </div>

      <div class="product-grid">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :name="product.name"
          :price="product.price"
          :image="product.image"
          @add-to-cart="handleAddToCart"
        />
      </div>

      <div v-if="filteredProducts.length === 0" class="no-results">
        Nenhum produto encontrado na pesquisa.
      </div>
    </main>

    <footer class="rodape">
      © 2026 Catálogo de Produtos — Projeto acadêmico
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
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 20px 60px;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #334155;
  margin-bottom: 20px;
}

header h1 {
  margin: 0;
  font-size: 1.8rem;
}

.header-direita {
  display: flex;
  align-items: center;
  gap: 14px;
}

.usuario-nome {
  font-size: 0.95rem;
  color: #94a3b8;
}

.btn-sair {
  background-color: transparent;
  color: #94a3b8;
  border: 1px solid #334155;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  font-family: inherit;
  font-weight: 500;
  transition: border-color 0.2s, color 0.2s;
}

.btn-sair:hover {
  border-color: #94a3b8;
  color: var(--text-color);
}

.cart-bar {
  margin-bottom: 20px;
}

.cart-counter {
  display: inline-block;
  background-color: var(--primary-color);
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
}

.search-bar {
  margin-bottom: 30px;
}

.search-bar input {
  width: 100%;
  padding: 15px;
  font-size: 1rem;
  border: 1px solid #334155;
  border-radius: 8px;
  background-color: #1e293b;
  color: var(--text-color);
  box-sizing: border-box;
  font-family: inherit;
  transition: border-color 0.15s;
}

.search-bar input:focus {
  outline: none;
  border-color: var(--primary-color);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
}

.no-results {
  text-align: center;
  margin-top: 50px;
  font-size: 1.2rem;
  color: #94a3b8;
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
  .header-direita {
    gap: 8px;
  }

.usuario-nome {
  display: block;
  font-size: 0.8rem;
}

header h1 {
  font-size: 1.5rem;
}

}
</style>
