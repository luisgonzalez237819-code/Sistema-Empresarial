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