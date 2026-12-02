
<script setup>
import { ref } from 'vue'

const empresa = ref({
    nombre: 'EmpresaWeb',
    correo: 'admin@empresa.com',
    telefono: '',
    direccion: ''
})

function guardarConfiguracion() {
    localStorage.setItem(
        'configuracion',
        JSON.stringify(empresa.value)
    )

    alert('Configuración guardada correctamente')
}
</script>

<template>
    <div class="container-fluid p-4">

        <div class="mb-4">
            <h2 class="fw-bold">Configuración del sistema</h2>
            <p class="text-muted">
                Administra la información general de tu empresa.
            </p>
        </div>

        <div class="card border-0 shadow-sm">
            <div class="card-body p-4">

                <h5 class="fw-bold mb-4">Información empresarial</h5>

                <form @submit.prevent="guardarConfiguracion">

                    <div class="mb-3">
                        <label class="form-label">Nombre de empresa</label>
                        <input
                            v-model="empresa.nombre"
                            type="text"
                            class="form-control"
                        >
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Correo electrónico</label>
                        <input
                            v-model="empresa.correo"
                            type="email"
                            class="form-control"
                        >
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Teléfono</label>
                        <input
                            v-model="empresa.telefono"
                            type="text"
                            class="form-control"
                        >
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Dirección</label>
                        <input
                            v-model="empresa.direccion"
                            type="text"
                            class="form-control"
                        >
                    </div>

                    <button type="submit" class="btn btn-primary">
                        <i class="bi bi-save"></i>
                        Guardar configuración
                    </button>

                </form>

            </div>
        </div>

    </div>
</template>
