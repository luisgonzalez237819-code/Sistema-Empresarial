
<script setup>
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const usuario = JSON.parse(
    sessionStorage.getItem('usuario') || '{}'
)

function cerrarSesion() {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('usuario')
    router.push('/login')
}
</script>

<template>
    <div class="dashboard-container">

        <!-- SIDEBAR -->
        <aside class="sidebar">

            <div class="sidebar-brand">
                <i class="bi bi-building"></i>
                <span>EmpresaWeb</span>
            </div>

        
<div class="sidebar-menu">
    <p class="menu-title">MENÚ PRINCIPAL</p>

    <RouterLink to="/dashboard" class="menu-item">
        <i class="bi bi-grid"></i>
        Dashboard
    </RouterLink>

    <RouterLink to="/usuarios" class="menu-item">
        <i class="bi bi-people"></i>
        Usuarios
    </RouterLink>

    <RouterLink to="/productos" class="menu-item">
        <i class="bi bi-box-seam"></i>
        Productos
    </RouterLink>

    <RouterLink to="/ventas" class="menu-item">
        <i class="bi bi-cart"></i>
        Ventas
    </RouterLink>

    <RouterLink to="/reportes" class="menu-item">
        <i class="bi bi-bar-chart"></i>
        Reportes
    </RouterLink>

    <RouterLink to="/configuracion" class="menu-item">
        <i class="bi bi-gear"></i>
        Configuración
    </RouterLink>
</div>

            <div class="sidebar-footer">
                <button @click="cerrarSesion" class="logout-button">
                    <i class="bi bi-box-arrow-left"></i>
                    Cerrar sesión
                </button>
            </div>

        </aside>

        <!-- CONTENIDO PRINCIPAL -->
        <main class="main-content">

            <!-- NAVBAR -->
            <nav class="navbar-custom">
                <div>
                    <h5 class="mb-0 fw-bold">Panel de control</h5>
                    <small class="text-muted">
                        Administración general del sistema
                    </small>
                </div>

                <div class="user-info">
                    <div class="user-avatar">
                        <i class="bi bi-person"></i>
                    </div>

                    <div>
                        <strong>{{ usuario.nombre || 'Usuario' }}</strong>
                        <small class="d-block text-muted">
                            {{ usuario.rol || 'Sin rol' }}
                        </small>
                    </div>
                </div>
            </nav>

            <!-- DASHBOARD -->
            <div class="container-fluid dashboard-content">

                <div class="welcome-section">
                    <h2>¡Bienvenido, {{ usuario.nombre || 'Usuario' }}!</h2>
                    <p>
                        Aquí puedes consultar la información general
                        de tu empresa.
                    </p>
                </div>

                <!-- TARJETAS -->
                <div class="row g-4 mt-2">

                    <div class="col-12 col-md-6 col-xl-3">
                        <div class="stat-card">
                            <div class="stat-icon blue">
                                <i class="bi bi-people"></i>
                            </div>
                            <div>
                                <p>Total de usuarios</p>
                                <h3>150</h3>
                                <small>Usuarios registrados</small>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-md-6 col-xl-3">
                        <div class="stat-card">
                            <div class="stat-icon green">
                                <i class="bi bi-box-seam"></i>
                            </div>
                            <div>
                                <p>Productos</p>
                                <h3>320</h3>
                                <small>Productos registrados</small>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-md-6 col-xl-3">
                        <div class="stat-card">
                            <div class="stat-icon orange">
                                <i class="bi bi-cart-check"></i>
                            </div>
                            <div>
                                <p>Ventas</p>
                                <h3>85</h3>
                                <small>Ventas realizadas</small>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-md-6 col-xl-3">
                        <div class="stat-card">
                            <div class="stat-icon purple">
                                <i class="bi bi-currency-dollar"></i>
                            </div>
                            <div>
                                <p>Ingresos</p>
                                <h3>$25,000</h3>
                                <small>Ingresos de ejemplo</small>
                            </div>
                        </div>
                    </div>

                </div>

                <!-- INFORMACIÓN -->
                <div class="row g-4 mt-3">

                    <div class="col-12 col-lg-8">
                        <div class="content-card">
                            <h5>Información general</h5>
                            <p class="text-muted">
                                Resumen de las actividades del sistema
                                empresarial.
                            </p>

                            <div class="activity-item">
                                <i class="bi bi-check-circle-fill text-success"></i>
                                Sistema iniciado correctamente
                            </div>

                            <div class="activity-item">
                                <i class="bi bi-person-plus-fill text-primary"></i>
                                Panel de administración disponible
                            </div>

                            <div class="activity-item">
                                <i class="bi bi-shield-check text-info"></i>
                                Sesión de usuario activa
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-lg-4">
                        <div class="content-card profile-card">
                            <div class="profile-avatar">
                                <i class="bi bi-person-fill"></i>
                            </div>

                            <h5>{{ usuario.nombre || 'Usuario' }}</h5>

                            <p class="text-muted">
                                {{ usuario.correo || 'Sin correo' }}
                            </p>

                            <span class="role-badge">
                                {{ usuario.rol || 'Sin rol' }}
                            </span>
                        </div>
                    </div>

                </div>

                <footer class="dashboard-footer">
                    Sistema Empresarial © 2026
                </footer>

            </div>

        </main>

    </div>
</template>

<style scoped>
.dashboard-container {
    display: flex;
    min-height: 100vh;
    background: #f4f6fa;
    font-family: Arial, sans-serif;
}

/* SIDEBAR */
.sidebar {
    width: 255px;
    min-width: 255px;
    background: #172554;
    color: white;
    display: flex;
    flex-direction: column;
    padding: 25px 15px;
}

.sidebar-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 21px;
    font-weight: bold;
    padding: 10px;
    margin-bottom: 35px;
}

.sidebar-brand i {
    font-size: 28px;
    color: #60a5fa;
}

.menu-title {
    font-size: 11px;
    color: #94a3b8;
    font-weight: bold;
    padding-left: 12px;
    margin-bottom: 15px;
}

.menu-item {
    display: flex;
    align-items: center;
    gap: 13px;
    color: #cbd5e1;
    text-decoration: none;
    padding: 13px;
    border-radius: 9px;
    margin-bottom: 7px;
    transition: .3s;
}

.menu-item i {
    font-size: 18px;
}

.menu-item:hover,
.menu-item.active {
    background: #2563eb;
    color: white;
}

.sidebar-footer {
    margin-top: auto;
}

.logout-button {
    width: 100%;
    border: none;
    background: #dc2626;
    color: white;
    padding: 13px;
    border-radius: 9px;
    font-weight: 600;
    transition: .3s;
}

.logout-button:hover {
    background: #b91c1c;
}

/* CONTENIDO */
.main-content {
    flex: 1;
    min-width: 0;
}

.navbar-custom {
    background: white;
    min-height: 80px;
    padding: 15px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 10px rgba(0,0,0,.04);
}

.user-info {
    display: flex;
    align-items: center;
    gap: 12px;
}

.user-avatar {
    width: 43px;
    height: 43px;
    background: #dbeafe;
    color: #2563eb;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
}

.dashboard-content {
    padding: 30px;
}

.welcome-section h2 {
    font-weight: bold;
    color: #1e293b;
}

.welcome-section p {
    color: #64748b;
}

/* TARJETAS */
.stat-card {
    background: white;
    padding: 22px;
    border-radius: 13px;
    display: flex;
    align-items: center;
    gap: 17px;
    min-height: 140px;
    box-shadow: 0 3px 12px rgba(0,0,0,.04);
    transition: .3s;
}

.stat-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0,0,0,.08);
}

.stat-card p {
    margin: 0;
    color: #64748b;
    font-size: 13px;
}

.stat-card h3 {
    margin: 6px 0;
    font-size: 26px;
    font-weight: bold;
    color: #1e293b;
}

.stat-card small {
    color: #94a3b8;
    font-size: 11px;
}

.stat-icon {
    width: 52px;
    height: 52px;
    min-width: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    font-size: 24px;
}

.blue {
    background: #dbeafe;
    color: #2563eb;
}

.green {
    background: #dcfce7;
    color: #16a34a;
}

.orange {
    background: #ffedd5;
    color: #ea580c;
}

.purple {
    background: #f3e8ff;
    color: #9333ea;
}

/* INFORMACIÓN */
.content-card {
    background: white;
    padding: 25px;
    border-radius: 13px;
    height: 100%;
    box-shadow: 0 3px 12px rgba(0,0,0,.04);
}

.content-card h5 {
    font-weight: bold;
    color: #1e293b;
}

.activity-item {
    padding: 15px 0;
    border-bottom: 1px solid #f1f5f9;
    color: #475569;
    display: flex;
    align-items: center;
    gap: 12px;
}

.activity-item:last-child {
    border-bottom: none;
}

.profile-card {
    text-align: center;
}

.profile-avatar {
    width: 75px;
    height: 75px;
    margin: 10px auto 15px;
    background: #dbeafe;
    color: #2563eb;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 38px;
}

.profile-card p {
    font-size: 13px;
    overflow-wrap: anywhere;
}

.role-badge {
    display: inline-block;
    padding: 7px 18px;
    border-radius: 20px;
    background: #dbeafe;
    color: #1d4ed8;
    font-size: 12px;
    font-weight: bold;
}

.dashboard-footer {
    text-align: center;
    color: #94a3b8;
    font-size: 12px;
    padding: 30px 0 10px;
}

/* RESPONSIVE */
@media (max-width: 768px) {
    .sidebar {
        width: 75px;
        min-width: 75px;
        padding: 20px 8px;
    }

    .sidebar-brand {
        justify-content: center;
        padding: 5px;
    }

    .sidebar-brand span,
    .menu-title,
    .menu-item:not(.active) {
        display: none;
    }

    .menu-item {
        justify-content: center;
        font-size: 0;
    }

    .menu-item i {
        font-size: 21px;
    }

    .logout-button {
        font-size: 0;
    }

    .logout-button i {
        font-size: 20px;
    }

    .navbar-custom {
        padding: 15px;
    }

    .dashboard-content {
        padding: 18px;
    }
}

@media (max-width: 480px) {
    .user-info strong {
        font-size: 12px;
    }

    .navbar-custom small {
        font-size: 10px;
    }
}
</style>
