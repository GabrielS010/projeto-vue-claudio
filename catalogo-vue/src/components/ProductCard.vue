<template>
  <article class="product-card">
    <div class="product-image-stage">
      <img :src="image" :alt="name" class="product-image" />
    </div>
    <div class="product-info">
      <h3 class="product-name">{{ name }}</h3>
      <p class="product-price">{{ formattedPrice }}</p>
      <button type="button" @click="addToCart" class="add-btn">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        <span>Adicionar ao Carrinho</span>
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Definição das Props com TypeScript
interface Props {
  name: string
  price: number
  image: string
}

const props = defineProps<Props>()

// Definição do Evento de Emissão tipado
const emit = defineEmits<{
  (e: 'add-to-cart'): void
}>()

// Formatação amigável do preço
const formattedPrice = computed<string>(() => {
  return props.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
})

const addToCart = (): void => {
  emit('add-to-cart')
}
</script>

<style scoped>
.product-card {
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: var(--border-hover);
}

.product-image-stage {
  width: 100%;
  height: 210px;
  padding: 18px;
  background-color: var(--stage-bg);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 6px;
  transition: transform 0.25s ease;
}

.product-card:hover .product-image {
  transform: scale(1.03);
}

.product-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.product-name {
  margin: 0 0 8px 0;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--text-color);
}

.product-price {
  margin: 0 0 20px 0;
  font-size: 1.35rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--primary-color);
  flex-grow: 1;
}

.add-btn {
  width: 100%;
  background-color: var(--primary-color);
  color: var(--surface-color);
  border: none;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 0.925rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background-color 0.2s ease, transform 0.1s ease;
}

.add-btn:hover {
  background-color: var(--primary-hover);
}

.add-btn:active {
  transform: translateY(1px);
}

.add-btn:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}
</style>
