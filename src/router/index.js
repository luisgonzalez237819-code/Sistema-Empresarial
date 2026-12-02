
import { createRouter, createWebHistory } from 'vue-router'

// Vistas principales
import Login from '../views/LoginView.vue'
import Bienvenida from '../views/Bienvenida.vue'
import Dashboard from '../views/Dashboard.vue'

// Módulos empresariales
import Usuarios from '../views/UsuariosView.vue'
import Productos from '../views/ProductosView.vue'
import Ventas from '../views/VentasView.vue'
import Reportes from '../views/ReportesView.vue'
import Configuracion from '../views/ConfiguracionView.vue'

const routes = [

    // Ruta principal
    {
        path: '/',
        redirect: '/login'
    },

    // Autenticación
    {
        path: '/login',
        name: 'Login',
        component: Login
    },

    // Bienvenida
    {
        path: '/bienvenida',
        name: 'Bienvenida',
        component: Bienvenida
    },

    // Dashboard
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard
    },

    // Usuarios
    {
        path: '/usuarios',
        name: 'Usuarios',
        component: Usuarios
    },

    // Productos
    {
        path: '/productos',
        name: 'Productos',
        component: Productos
    },

    // Ventas
    {
        path: '/ventas',
        name: 'Ventas',
        component: Ventas
    },

    // Reportes
    {
        path: '/reportes',
        name: 'Reportes',
        component: Reportes
    },

    // Configuración
    {
        path: '/configuracion',
        name: 'Configuracion',
        component: Configuracion
    },

    // Página no encontrada
    {
        path: '/:pathMatch(.*)*',
        redirect: '/login'
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
