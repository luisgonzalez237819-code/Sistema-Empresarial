
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api.js'

const router = useRouter()

const correo = ref('')
const contrasena = ref('')
const mostrarContrasena = ref(false)
const cargando = ref(false)
const error = ref('')

async function iniciarSesion() {
    error.value = ''

    if (!correo.value.trim() || !contrasena.value.trim()) {
        error.value = 'Completa todos los campos.'
        return
    }

    try {
        cargando.value = true

        const respuesta = await api.post('/auth/login', {
            correo: correo.value.trim(),
            contrasena: contrasena.value
        })

        const { token, usuario } = respuesta.data

        sessionStorage.setItem('token', token)
        sessionStorage.setItem('usuario', JSON.stringify(usuario))

        await router.push('/dashboard')

    } catch (err) {
        error.value = err.response?.data?.mensaje ||
            'No se pudo iniciar sesión. Verifica tus datos.'
    } finally {
        cargando.value = false
    }
}
</script>

<template>
    <main class="login-container">

        <section class="login-card">

            <header class="login-header">
                <div class="login-logo">SE</div>

                <h1>Sistema Empresarial</h1>

                <p>Plataforma Integral de Gestión</p>
            </header>

            <div class="login-content">

                <div class="login-title">
                    <h2>Iniciar sesión</h2>
                    <p>Ingresa tus credenciales para continuar.</p>
                </div>

                <form @submit.prevent="iniciarSesion">

                    <div class="form-group">
                        <label>Correo electrónico</label>

                        <div class="input-container">
                            <i class="bi bi-envelope"></i>

                            <input
                                v-model="correo"
                                type="email"
                                placeholder="admin@empresa.com"
                                autocomplete="username"
                                required
                            >
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Contraseña</label>

                        <div class="input-container">
                            <i class="bi bi-lock"></i>

                            <input
                                v-model="contrasena"
                                :type="mostrarContrasena ? 'text' : 'password'"
                                placeholder="Ingresa tu contraseña"
                                autocomplete="current-password"
                                required
                            >

                            <button
                                type="button"
                                class="password-toggle"
                                @click="mostrarContrasena = !mostrarContrasena"
                            >
                                <i :class="mostrarContrasena ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                            </button>
                        </div>
                    </div>

                    <div v-if="error" class="error-message">
                        <i class="bi bi-exclamation-circle"></i>
                        {{ error }}
                    </div>

                    <button
                        type="submit"
                        class="login-button"
                        :disabled="cargando"
                    >
                        <i v-if="cargando" class="bi bi-arrow-repeat spinning"></i>
                        <i v-else class="bi bi-box-arrow-in-right"></i>

                        {{ cargando ? 'Verificando...' : 'Iniciar sesión' }}
                    </button>

                </form>

                <footer class="login-footer">
                    <p>© 2026 Sistema Integral de Gestión Empresarial</p>
                    <span>Todos los derechos reservados.</span>
                </footer>

            </div>

        </section>

    </main>
</template>

<style scoped>
.login-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 30px 16px;
    background: linear-gradient(135deg, #020617, #172554, #0f172a);
    font-family: Arial, sans-serif;
}

.login-card {
    width: 100%;
    max-width: 440px;
    background: #ffffff;
    border-radius: 22px;
    overflow: hidden;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3);
    animation: aparecer 0.5s ease;
}

.login-header {
    background: linear-gradient(135deg, #2563eb, #1d4ed8);
    text-align: center;
    padding: 38px 25px;
    color: white;
}

.login-logo {
    width: 75px;
    height: 75px;
    background: white;
    color: #2563eb;
    border-radius: 18px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto 18px;
    font-size: 28px;
    font-weight: 800;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.login-header h1 {
    font-size: 23px;
    font-weight: 800;
    margin: 0;
}

.login-header p {
    color: #dbeafe;
    font-size: 13px;
    margin-top: 9px;
}

.login-content {
    padding: 35px;
}

.login-title {
    margin-bottom: 27px;
}

.login-title h2 {
    color: #1e293b;
    font-size: 25px;
    font-weight: 800;
    margin-bottom: 8px;
}

.login-title p {
    color: #64748b;
    font-size: 13px;
}

.form-group {
    margin-bottom: 22px;
}

.form-group label {
    display: block;
    color: #334155;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 9px;
}

.input-container {
    position: relative;
    display: flex;
    align-items: center;
}

.input-container > i {
    position: absolute;
    left: 15px;
    color: #94a3b8;
    font-size: 17px;
    pointer-events: none;
}

.input-container input {
    width: 100%;
    height: 50px;
    padding: 0 45px;
    border: 1px solid #e2e8f0;
    border-radius: 11px;
    outline: none;
    background: #f8fafc;
    color: #1e293b;
    font-size: 13px;
    transition: 0.3s;
}

.input-container input:focus {
    background: white;
    border-color: #2563eb;
    box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.password-toggle {
    position: absolute;
    right: 14px;
    border: none;
    background: transparent;
    color: #64748b;
    cursor: pointer;
    font-size: 17px;
}

.password-toggle:hover {
    color: #2563eb;
}

.error-message {
    display: flex;
    align-items: center;
    gap: 9px;
    background: #fef2f2;
    color: #dc2626;
    border: 1px solid #fecaca;
    border-radius: 10px;
    padding: 12px;
    font-size: 13px;
    margin-bottom: 18px;
}

.login-button {
    width: 100%;
    height: 52px;
    border: none;
    border-radius: 11px;
    background: #2563eb;
    color: white;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    transition: 0.3s;
}

.login-button:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
    box-shadow: 0 8px 18px rgba(37, 99, 235, 0.25);
}

.login-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
}

.login-footer {
    border-top: 1px solid #f1f5f9;
    margin-top: 30px;
    padding-top: 22px;
    text-align: center;
}

.login-footer p,
.login-footer span {
    color: #94a3b8;
    font-size: 11px;
}

.spinning {
    animation: girar 1s linear infinite;
}

@keyframes girar {
    to {
        transform: rotate(360deg);
    }
}

@keyframes aparecer {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (max-width: 480px) {
    .login-content {
        padding: 26px 22px;
    }

    .login-header h1 {
        font-size: 20px;
    }
}
</style>
