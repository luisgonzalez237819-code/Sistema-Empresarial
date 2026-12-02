
<script setup>
import { ref } from 'vue'

const productos = ref([])
</script>

<template>
    <div class="container-fluid p-4">

        <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h2 class="fw-bold">Gestión de productos</h2>
                <p class="text-muted">
                    Administración general de productos
                </p>
            </div>

            <button class="btn btn-success">
                <i class="bi bi-plus-circle"></i>
                Nuevo producto
            </button>
        </div>

        <div class="card border-0 shadow-sm">
            <div class="card-body">

                <h5 class="fw-bold">Listado de productos</h5>

                <table class="table table-hover mt-3">
                    <thead class="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-if="productos.length === 0">
                            <td colspan="5" class="text-center text-muted">
                                No hay productos registrados.
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </div>

    </div>
</template>
