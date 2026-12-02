
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

import {
    obtenerUsuarios,
    registrarUsuario,
    actualizarUsuario,
    eliminarUsuario as eliminarUsuarioAPI
} from '../services/usuariosService.js'

const router = useRouter()

const usuarios = ref([])
const busqueda = ref('')
const mostrarFormulario = ref(false)
const modoEdicion = ref(false)
const cargando = ref(false)

const nuevo = ref({
    id: null,
    nombre: '',
    correo: '',
    password: '',
    telefono: '',
    rol_id: '',
    estado: 'Activo'
})

// CONSULTAR USUARIOS
async function cargarUsuarios() {
    try {
        const respuesta = await obtenerUsuarios()

        const datos = respuesta.data

        if (Array.isArray(datos)) {
            usuarios.value = datos
        } else if (Array.isArray(datos.usuarios)) {
            usuarios.value = datos.usuarios
        } else if (Array.isArray(datos.data)) {
            usuarios.value = datos.data
        } else {
            usuarios.value = []
            console.error('Formato inesperado:', datos)
        }

    } catch (error) {
        console.error(
            'Error al consultar usuarios:',
            error.response?.data || error.message
        )

        usuarios.value = []
    }
}

// BUSCADOR
const usuariosFiltrados = computed(() => {
    const texto = busqueda.value.toLowerCase().trim()

    return usuarios.value.filter(usuario => {
        const nombre = String(usuario.nombre || '').toLowerCase()
        const correo = String(usuario.correo || '').toLowerCase()

        return nombre.includes(texto) || correo.includes(texto)
    })
})

// CONTAR USUARIOS ACTIVOS
const usuariosActivos = computed(() => {
    return usuarios.value.filter(
        usuario => usuario.estado === 'Activo'
    ).length
})

// REGRESAR AL DASHBOARD
function regresarMenu() {
    router.push('/dashboard')
}

// LIMPIAR FORMULARIO
function limpiarFormulario() {
    nuevo.value = {
        id: null,
        nombre: '',
        correo: '',
        password: '',
        telefono: '',
        rol_id: '',
        estado: 'Activo'
    }
}

// NUEVO USUARIO
function nuevoUsuario() {
    limpiarFormulario()
    modoEdicion.value = false
    mostrarFormulario.value = true
}

// CANCELAR
function cancelarFormulario() {
    mostrarFormulario.value = false
    modoEdicion.value = false
    limpiarFormulario()
}

// VALIDAR FORMULARIO
function validarFormulario() {
    if (
        !nuevo.value.nombre.trim() ||
        !nuevo.value.correo.trim() ||
        !nuevo.value.telefono.trim() ||
        !nuevo.value.rol_id
    ) {
        alert('Completa todos los campos obligatorios.')
        return false
    }

    if (!modoEdicion.value && !nuevo.value.password.trim()) {
        alert('La contraseña es obligatoria.')
        return false
    }

    if (!Number.isInteger(Number(nuevo.value.rol_id)) ||
        Number(nuevo.value.rol_id) < 1) {
        alert('Ingresa un ID de rol válido.')
        return false
    }

    return true
}

// GUARDAR O ACTUALIZAR
async function guardarUsuario() {
    if (cargando.value) return

    if (!validarFormulario()) return

    try {
        cargando.value = true

        const datos = {
            nombre: nuevo.value.nombre.trim(),
            correo: nuevo.value.correo.trim().toLowerCase(),
            telefono: nuevo.value.telefono.trim(),
            rol_id: Number(nuevo.value.rol_id),
            estado: nuevo.value.estado
        }

        if (nuevo.value.password.trim()) {
            datos.password = nuevo.value.password
        }

        if (modoEdicion.value) {
            await actualizarUsuario(nuevo.value.id, datos)

            alert('Usuario actualizado correctamente.')

        } else {
            await registrarUsuario(datos)

            alert('Usuario registrado correctamente.')
        }

        cancelarFormulario()

        await cargarUsuarios()

    } catch (error) {
        console.error(
            'ERROR AL GUARDAR USUARIO:',
            error.response?.data || error.message
        )

        const mensaje =
            error.response?.data?.mensaje ||
            error.response?.data?.error ||
            error.message ||
            'No se pudo guardar el usuario.'

        alert(mensaje)

    } finally {
        cargando.value = false
    }
}

// EDITAR USUARIO
function editarUsuario(usuario) {
    nuevo.value = {
        id: usuario.id,
        nombre: usuario.nombre || '',
        correo: usuario.correo || '',
        password: '',
        telefono: usuario.telefono || '',
        rol_id: usuario.rol_id || '',
        estado: usuario.estado || 'Activo'
    }

    modoEdicion.value = true
    mostrarFormulario.value = true
}

// ELIMINAR USUARIO
async function eliminarUsuario(usuario) {
    const confirmar = confirm(
        `¿Deseas eliminar a ${usuario.nombre}?`
    )

    if (!confirmar || cargando.value) return

    try {
        cargando.value = true

        await eliminarUsuarioAPI(usuario.id)

        alert('Usuario eliminado correctamente.')

        await cargarUsuarios()

    } catch (error) {
        console.error(
            'ERROR AL ELIMINAR USUARIO:',
            error.response?.data || error.message
        )

        alert(
            error.response?.data?.mensaje ||
            'No se pudo eliminar el usuario.'
        )

    } finally {
        cargando.value = false
    }
}

// INICIALIZAR
onMounted(() => {
    cargarUsuarios()
})
</script>

<template>
    <div class="usuarios-container">

        <!-- ENCABEZADO -->
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

            <div>
                <h2 class="page-title">Gestión de usuarios</h2>
                <p class="page-subtitle">
                    Administra y consulta los usuarios registrados en el sistema.
                </p>
            </div>

            <div class="d-flex gap-2 flex-wrap">

                <button class="btn btn-back" @click="regresarMenu">
                    <i class="bi bi-arrow-left me-2"></i>
                    Regresar al menú
                </button>

                <button class="btn btn-primary btn-new" @click="nuevoUsuario">
                    <i class="bi bi-person-plus-fill me-2"></i>
                    Nuevo usuario
                </button>

            </div>
        </div>

        <!-- FORMULARIO -->
        <div v-if="mostrarFormulario" class="form-panel mb-4">

            <div class="form-header">
                <div>
                    <h5>
                        <i class="bi bi-person-plus-fill me-2"></i>
                        {{ modoEdicion ? 'Editar usuario' : 'Registrar nuevo usuario' }}
                    </h5>

                    <p>Ingresa los datos del usuario.</p>
                </div>

                <button
                    type="button"
                    class="btn-close"
                    @click="cancelarFormulario"
                ></button>
            </div>

            <form @submit.prevent="guardarUsuario">

                <div class="row g-3">

                    <div class="col-md-6">
                        <label class="form-label">Nombre completo</label>

                        <input
                            v-model="nuevo.nombre"
                            type="text"
                            class="form-control"
                            placeholder="Nombre del usuario"
                            required
                        >
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Correo electrónico</label>

                        <input
                            v-model="nuevo.correo"
                            type="email"
                            class="form-control"
                            placeholder="correo@ejemplo.com"
                            required
                        >
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Contraseña</label>

                        <input
                            v-model="nuevo.password"
                            type="password"
                            class="form-control"
                            placeholder="Ingresa una contraseña"
                            :required="!modoEdicion"
                        >
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Teléfono</label>

                        <input
                            v-model="nuevo.telefono"
                            type="tel"
                            class="form-control"
                            placeholder="Número telefónico"
                            required
                        >
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">ID del rol</label>

                        <input
                            v-model="nuevo.rol_id"
                            type="number"
                            min="1"
                            class="form-control"
                            placeholder="ID del rol"
                            required
                        >
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Estado</label>

                        <select
                            v-model="nuevo.estado"
                            class="form-select"
                        >
                            <option value="Activo">Activo</option>
                            <option value="Inactivo">Inactivo</option>
                            <option value="Bloqueado">Bloqueado</option>
                        </select>
                    </div>

                </div>

                <div class="form-actions mt-4">

                    <button
                        type="button"
                        class="btn btn-light"
                        @click="cancelarFormulario"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        class="btn btn-primary"
                        :disabled="cargando"
                    >
                        <i class="bi bi-check-circle me-2"></i>
                        {{
                            cargando
                                ? 'Procesando...'
                                : modoEdicion
                                    ? 'Actualizar usuario'
                                    : 'Guardar usuario'
                        }}
                    </button>

                </div>

            </form>
        </div>

        <!-- INDICADORES -->
        <div class="row g-3 mb-4">

            <div class="col-md-4">
                <div class="summary-card">

                    <div class="summary-icon">
                        <i class="bi bi-people-fill"></i>
                    </div>

                    <div>
                        <span>Total de usuarios</span>
                        <h3>{{ usuarios.length }}</h3>
                    </div>

                </div>
            </div>

            <div class="col-md-4">
                <div class="summary-card">

                    <div class="summary-icon">
                        <i class="bi bi-person-check-fill"></i>
                    </div>

                    <div>
                        <span>Usuarios encontrados</span>
                        <h3>{{ usuariosFiltrados.length }}</h3>
                    </div>

                </div>
            </div>

            <div class="col-md-4">
                <div class="summary-card">

                    <div class="summary-icon">
                        <i class="bi bi-shield-check"></i>
                    </div>

                    <div>
                        <span>Usuarios activos</span>
                        <h3>{{ usuariosActivos }}</h3>
                    </div>

                </div>
            </div>

        </div>

        <!-- TABLA DE USUARIOS -->
        <div class="users-panel">

            <div class="panel-header">

                <div>
                    <h5>Listado de usuarios</h5>
                    <small>Información general de los registros</small>
                </div>

                <div class="search-box">
                    <i class="bi bi-search"></i>

                    <input
                        v-model="busqueda"
                        type="text"
                        placeholder="Buscar usuario..."
                    >
                </div>

            </div>

            <div class="table-responsive">

                <table class="table users-table align-middle mb-0">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>USUARIO</th>
                            <th>CORREO ELECTRÓNICO</th>
                            <th>ESTADO</th>
                            <th class="text-center">ACCIONES</th>
                        </tr>
                    </thead>

                    <tbody>

                        <tr
                            v-for="usuario in usuariosFiltrados"
                            :key="usuario.id"
                        >

                            <td>
                                <span class="user-id">
                                    #{{ usuario.id }}
                                </span>
                            </td>

                            <td>
                                <div class="user-profile">

                                    <div class="user-avatar">
                                        <i class="bi bi-person-fill"></i>
                                    </div>

                                    <strong>{{ usuario.nombre }}</strong>

                                </div>
                            </td>

                            <td>{{ usuario.correo }}</td>

                            <td>
                                <span
                                    class="status-badge"
                                    :class="{
                                        'status-active': usuario.estado === 'Activo',
                                        'status-inactive': usuario.estado === 'Inactivo',
                                        'status-blocked': usuario.estado === 'Bloqueado'
                                    }"
                                >
                                    <span class="status-dot"></span>
                                    {{ usuario.estado }}
                                </span>
                            </td>

                            <td>
                                <div class="d-flex justify-content-center gap-2">

                                    <button
                                        type="button"
                                        class="action-btn edit-btn"
                                        @click="editarUsuario(usuario)"
                                        title="Editar"
                                    >
                                        <i class="bi bi-pencil-square"></i>
                                    </button>

                                    <button
                                        type="button"
                                        class="action-btn delete-btn"
                                        @click="eliminarUsuario(usuario)"
                                        title="Eliminar"
                                    >
                                        <i class="bi bi-trash3"></i>
                                    </button>

                                </div>
                            </td>

                        </tr>

                        <!-- SIN REGISTROS -->
                        <tr v-if="usuariosFiltrados.length === 0">
                            <td colspan="5">

                                <div class="empty-state">
                                    <i class="bi bi-people"></i>

                                    <h6>No hay usuarios disponibles</h6>

                                    <p>
                                        No se encontraron registros para mostrar.
                                    </p>
                                </div>

                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>

            <!-- PIE DE TABLA -->
            <div class="table-footer">

                <span>
                    Total de registros: {{ usuariosFiltrados.length }}
                </span>

                <span class="footer-label">
                    Sistema Empresarial
                </span>

            </div>

        </div>

    </div>
</template>

<style scoped>
.usuarios-container {
    min-height: 100vh;
    padding: 30px;
    background: #f1f5f9;
    font-family: Arial, sans-serif;
}

/* ENCABEZADO */
.page-title {
    color: #1e3a8a;
    font-size: 27px;
    font-weight: 700;
    margin-bottom: 7px;
}

.page-subtitle {
    color: #64748b;
    margin: 0;
    font-size: 14px;
}

.btn-new {
    background: #2563eb;
    border: none;
    padding: 12px 20px;
    border-radius: 9px;
    font-weight: 600;
    transition: .3s;
}

.btn-new:hover {
    background: #1e40af;
    transform: translateY(-2px);
}

.btn-back {
    background: #ffffff;
    color: #2563eb;
    border: 1px solid #bfdbfe;
    padding: 12px 20px;
    border-radius: 9px;
    font-weight: 600;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    transition: all .3s ease;
}

.btn-back:hover {
    background: #2563eb;
    color: #ffffff;
    border-color: #2563eb;
    transform: translateY(-2px);
}

.btn-back i {
    transition: transform .3s ease;
}

.btn-back:hover i {
    transform: translateX(-4px);
}

/* FORMULARIO */
.form-panel {
    background: #ffffff;
    border: 1px solid #dbeafe;
    border-radius: 13px;
    padding: 25px;
    box-shadow: 0 4px 15px rgba(15, 23, 42, .05);
}

.form-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 25px;
    padding-bottom: 15px;
    border-bottom: 1px solid #e2e8f0;
}

.form-header h5 {
    color: #1e3a8a;
    font-weight: 700;
}

.form-header p {
    color: #64748b;
    font-size: 13px;
    margin-bottom: 0;
}

.form-panel .form-label {
    color: #334155;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 8px;
}

.form-panel .form-control,
.form-panel .form-select {
    padding: 11px 13px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 13px;
}

.form-panel .form-control:focus,
.form-panel .form-select:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, .12);
}

.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    border-top: 1px solid #e2e8f0;
    padding-top: 20px;
}

.form-actions .btn {
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: 600;
}

/* INDICADORES */
.summary-card {
    background: #ffffff;
    border-radius: 12px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 17px;
    box-shadow: 0 3px 12px rgba(15, 23, 42, .04);
    border: 1px solid #e2e8f0;
}

.summary-icon {
    width: 48px;
    height: 48px;
    border-radius: 10px;
    background: #dbeafe;
    color: #2563eb;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 23px;
}

.summary-card span {
    color: #64748b;
    font-size: 13px;
}

.summary-card h3 {
    margin: 5px 0 0;
    color: #1e3a8a;
    font-weight: 700;
    font-size: 23px;
}

/* TABLA */
.users-panel {
    background: #ffffff;
    border-radius: 13px;
    border: 1px solid #e2e8f0;
    box-shadow: 0 3px 15px rgba(15, 23, 42, .05);
    overflow: hidden;
}

.panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    padding: 23px;
    border-bottom: 1px solid #e2e8f0;
}

.panel-header h5 {
    color: #1e3a8a;
    font-weight: 700;
    margin-bottom: 5px;
}

.panel-header small {
    color: #64748b;
}

/* BUSCADOR */
.search-box {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #f1f5f9;
    border: 1px solid #e2e8f0;
    padding: 10px 14px;
    border-radius: 8px;
    color: #64748b;
    width: 260px;
}

.search-box input {
    border: none;
    outline: none;
    background: transparent;
    width: 100%;
    font-size: 13px;
    color: #1e293b;
}

/* TABLA */
.users-table thead {
    background: #eff6ff;
}

.users-table thead th {
    color: #1e3a8a;
    font-size: 11px;
    font-weight: 700;
    padding: 17px 20px;
    white-space: nowrap;
    border-bottom: 1px solid #dbeafe;
}

.users-table tbody td {
    padding: 16px 20px;
    color: #475569;
    font-size: 13px;
    border-bottom: 1px solid #f1f5f9;
}

.users-table tbody tr:hover {
    background: #f8fafc;
}

.user-id {
    color: #2563eb;
    font-weight: 700;
}

.user-profile {
    display: flex;
    align-items: center;
    gap: 11px;
    color: #1e293b;
}

.user-avatar {
    width: 35px;
    height: 35px;
    border-radius: 50%;
    background: #dbeafe;
    color: #2563eb;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 17px;
}

/* ESTADOS */
.status-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 11px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
}

.status-active {
    background: #dcfce7;
    color: #15803d;
}

.status-inactive {
    background: #f1f5f9;
    color: #64748b;
}

.status-blocked {
    background: #fee2e2;
    color: #dc2626;
}

.status-dot {
    width: 7px;
    height: 7px;
    background: currentColor;
    border-radius: 50%;
}

/* ACCIONES */
.action-btn {
    width: 34px;
    height: 34px;
    border-radius: 7px;
    border: none;
    transition: .2s;
}

.edit-btn {
    background: #dbeafe;
    color: #2563eb;
}

.edit-btn:hover {
    background: #2563eb;
    color: white;
}

.delete-btn {
    background: #fee2e2;
    color: #dc2626;
}

.delete-btn:hover {
    background: #dc2626;
    color: white;
}

/* SIN REGISTROS */
.empty-state {
    padding: 45px 15px;
    text-align: center;
    color: #64748b;
}

.empty-state i {
    font-size: 42px;
    color: #2563eb;
}

.empty-state h6 {
    margin-top: 12px;
    color: #1e3a8a;
    font-weight: 700;
}

.empty-state p {
    font-size: 13px;
    margin-bottom: 0;
}

/* PIE */
.table-footer {
    padding: 17px 23px;
    display: flex;
    justify-content: space-between;
    color: #64748b;
    font-size: 12px;
    border-top: 1px solid #e2e8f0;
}

.footer-label {
    color: #2563eb;
    font-weight: 600;
}

/* RESPONSIVE */
@media (max-width: 768px) {
    .usuarios-container {
        padding: 16px;
    }

    .panel-header {
        align-items: stretch;
    }

    .search-box {
        width: 100%;
    }

    .page-title {
        font-size: 22px;
    }

    .form-panel {
        padding: 17px;
    }
}
</style>
