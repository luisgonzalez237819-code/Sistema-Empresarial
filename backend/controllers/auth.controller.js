
const conexion = require('../config/database')
const jwt = require('jsonwebtoken')

exports.iniciarSesion = async (req, res) => {
    try {
        const { correo, contrasena } = req.body

        if (!correo || !contrasena) {
            return res.status(400).json({
                mensaje: 'Completa todos los campos.'
            })
        }

        const [usuarios] = await conexion.promise().query(
            `SELECT usuarios.*, roles.nombre AS rol
             FROM usuarios
             INNER JOIN roles ON usuarios.rol_id = roles.id
             WHERE usuarios.correo = ?`,
            [correo]
        )

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensaje: 'Correo o contraseña incorrectos.'
            })
        }

        const usuario = usuarios[0]

        if (usuario.estado !== 'Activo') {
            return res.status(403).json({
                mensaje: 'Tu cuenta no está activa.'
            })
        }

        if (contrasena !== usuario.contrasena) {
            return res.status(401).json({
                mensaje: 'Correo o contraseña incorrectos.'
            })
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                correo: usuario.correo,
                rol: usuario.rol
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '8h'
            }
        )

        return res.json({
            mensaje: 'Inicio de sesión exitoso',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo,
                rol: usuario.rol
            }
        })

    } catch (error) {
        console.error('Error de login:', error)

        return res.status(500).json({
            mensaje: 'Error interno del servidor.'
        })
    }
}
