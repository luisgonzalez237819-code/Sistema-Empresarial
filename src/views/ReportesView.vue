
<script setup>
import { ref } from 'vue'

const reporte = ref('general')

const estadisticas = ref({
    usuarios: 150,
    productos: 320,
    ventas: 85,
    ingresos: 25000
})
</script>

<template>
    <div class="container-fluid p-4">

        <div class="mb-4">
            <h2 class="fw-bold">Reportes empresariales</h2>
            <p class="text-muted">
                Consulta las estadísticas generales de tu empresa.
            </p>
        </div>

        <div class="card border-0 shadow-sm mb-4">
            <div class="card-body">
                <label class="form-label fw-bold">Tipo de reporte</label>

                <select v-model="reporte" class="form-select">
                    <option value="general">Reporte general</option>
                    <option value="usuarios">Reporte de usuarios</option>
                    <option value="productos">Reporte de productos</option>
                    <option value="ventas">Reporte de ventas</option>
                </select>
            </div>
        </div>

        <div class="row g-4">

            <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm p-3">
                    <h6 class="text-muted">Usuarios</h6>
                    <h3>{{ estadisticas.usuarios }}</h3>
                </div>
            </div>

            <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm p-3">
                    <h6 class="text-muted">Productos</h6>
                    <h3>{{ estadisticas.productos }}</h3>
                </div>
            </div>

            <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm p-3">
                    <h6 class="text-muted">Ventas</h6>
                    <h3>{{ estadisticas.ventas }}</h3>
                </div>
            </div>

            <div class="col-md-6 col-xl-3">
                <div class="card border-0 shadow-sm p-3">
                    <h6 class="text-muted">Ingresos</h6>
                    <h3>${{ estadisticas.ingresos.toLocaleString() }}</h3>
                </div>
            </div>

        </div>

        <div class="card border-0 shadow-sm mt-4">
            <div class="card-body">
                <h5 class="fw-bold">Información del reporte</h5>

                <p v-if="reporte === 'general'">
                    Resumen general de las actividades empresariales.
                </p>

                <p v-else>
                    Reporte seleccionado: {{ reporte }}
                </p>
            </div>
        </div>

    </div>
</template>
