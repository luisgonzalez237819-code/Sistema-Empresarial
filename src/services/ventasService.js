import api from './api'

export const obtenerVentas = () =>
    api.get('/ventas')

export const registrarVenta = (datos) =>
    api.post('/ventas', datos)

export const actualizarVenta = (id, datos) =>
    api.put(`/ventas/${id}`, datos)

export const eliminarVenta = (id) =>
    api.delete(`/ventas/${id}`)