
<script setup>
import { ref } from 'vue'

const ventas = ref([])
</script>

<template>
    <div class="container-fluid p-4">

        <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h2 class="fw-bold">Gestión de ventas</h2>
                <p class="text-muted">
                    Administración y control de ventas
                </p>
            </div>

            <button class="btn btn-primary">
                <i class="bi bi-cart-plus"></i>
                Nueva venta
            </button>
        </div>

        <div class="card border-0 shadow-sm">
            <div class="card-body">

                <h5 class="fw-bold">Listado de ventas</h5>

                <table class="table table-hover mt-3">
                    <thead class="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Cliente</th>
                            <th>Fecha</th>
                            <th>Total</th>
                            <th>Estado</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-if="ventas.length === 0">
                            <td colspan="5" class="text-center text-muted">
                                No hay ventas registradas.
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </div>

    </div>
</template>
