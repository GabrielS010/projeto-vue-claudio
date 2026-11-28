import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginView },
  {
    path: '/catalogo',
    component: CatalogoView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guarda global de navegação
router.beforeEach((to, _from) => {
  const logado = localStorage.getItem('usuarioLogado')

  if (to.meta.requiresAuth && !logado) {
    return '/login'
  }

  if (to.path === '/login' && logado) {
    return '/catalogo'
  }
})

export default router
