import api from './api'

export const iniciarSesion = (datos) =>
    api.post('/auth/login', datos)

export const cerrarSesion = () =>
    api.post('/auth/logout')