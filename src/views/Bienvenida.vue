<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function cerrarSesion() {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('usuario')
    router.push('/login')
}
</script>

<template>
    <div class="container mt-5">
        <div class="card shadow p-5 text-center">
            <h1 class="text-primary">¡Bienvenido!</h1>

            <p class="mt-3">
                Has iniciado sesión correctamente en el sistema empresarial.
            </p>

            <button
                class="btn btn-danger mt-3"
                @click="cerrarSesion"
            >
                Cerrar sesión
            </button>
        </div>
    </div>
</template>