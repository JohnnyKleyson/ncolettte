import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/HomeView.vue'),
        meta: {
          title: 'Home',
          description: 'NCOLETTTE - Fotografia & Direção Criativa'
        }
      },
      {
        path: 'sobre',
        name: 'Sobre',
        component: () => import('@/views/SobreView.vue'),
        meta: {
          title: 'Sobre Mim',
          description: 'Conheça mais sobre NCOLETTTE e seu trabalho'
        }
      },
      {
        path: 'editoriais',
        name: 'Editoriais',
        component: () => import('@/views/EditoriaisView.vue'),
        meta: {
          title: 'Editoriais',
          description: 'Editoriais de moda e fotografia'
        }
      },
      {
        path: 'editoriais/:id',
        name: 'EditorialDetail',
        component: () => import('@/views/EditorialDetailView.vue'),
        meta: {
          title: 'Editorial',
          description: 'Detalhes do editorial'
        }
      },
      {
        path: 'criativos',
        name: 'Criativos',
        component: () => import('@/views/CriativosView.vue'),
        meta: {
          title: 'Projetos Criativos',
          description: 'Direção criativa e projetos especiais'
        }
      },
      {
        path: 'criativos/:id',
        name: 'CreativeDetail',
        component: () => import('@/views/CreativeDetailView.vue'),
        meta: {
          title: 'Projeto Criativo',
          description: 'Detalhes do projeto criativo'
        }
      },
      {
        path: 'branding',
        name: 'Branding',
        component: () => import('@/views/BrandingView.vue'),
        meta: {
          title: 'Branding',
          description: 'Identidade visual e branding'
        }
      },
      {
        path: 'branding/:id',
        name: 'BrandingDetail',
        component: () => import('@/views/BrandingDetailView.vue'),
        meta: {
          title: 'Branding',
          description: 'Detalhes do projeto de branding'
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: {
      title: '404 - Página não encontrada'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return {
        top: 0,
        behavior: 'smooth'
      }
    }
  }
})

// Update page title and meta tags
router.beforeEach((to, _from, next) => {
  const title = to.meta.title as string || 'NCOLETTTE'
  const description = to.meta.description as string || 'Portfolio de fotografia e direção criativa'

  document.title = `${title} | NCOLETTTE`

  // Update meta description
  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', description)

  next()
})

export default router
