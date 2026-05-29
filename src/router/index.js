import { createRouter, createWebHistory } from 'vue-router'
import inicio from '../views/inicio.vue'
import genero from '../views/genero.vue'
import libro from '../views/libro.vue'
import listado from '../views/listado.vue'

import login from '../components/login.vue'
import registro from '../components/registro.vue'
import comprarlibro from '@/components/comprarlibro.vue'
import devoluciones from '@/components/devoluciones.vue'
import quejas from '@/components/quejas.vue'


import {ref} from 'vue'
const miTexto = ref('')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: inicio
    },
    {
      path: '/genero',
      name: 'genero',
      component: genero
    },
    {
      path: '/libro',
      name: 'libro',
      component: libro
    },
    {
      path: '/listado',
      name: 'listado',
      component: listado
    },
    {
      path: '/login',
      name: 'login',
      component: login
    },
    {
      path: '/registro',
      name: 'registro',
      component: registro
    },
    {
      path: '/comprarlibro',
      name: 'comprarlibro',
      component: comprarlibro
    },
     {
      path: '/devoluciones',
      name: 'devoluciones',
      component: devoluciones
    },
    {
      path: '/quejas',
      name: 'quejas',
      component: quejas
    }
  ]
})

export default router
