
const express = require('express')
const router = express.Router()

const conexion = require('../config/database')

// MOSTRAR USUARIOS
router.get('/', async (req, res) => {
    try {
        const [usuarios] = await conexion.query(
            'SELECT id, nombre, correo, rol_id FROM usuarios ORDER BY id DESC'
        )

        res.status(200).json(usuarios)

    } catch (error) {
        console.error('ERROR AL CONSULTAR USUARIOS:', error)

        res.status(500).json({
            mensaje: 'Error al consultar usuarios'
        })
    }
})

// REGISTRAR USUARIO
router.post('/', async (req, res) => {
    try {
        const { nombre, correo, password, rol_id } = req.body

        if (!nombre || !correo || !password || !rol_id) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        const [resultado] = await conexion.query(
            `INSERT INTO usuarios
            (nombre, correo, password, rol_id)
            VALUES (?, ?, ?, ?)`,
            [nombre, correo, password, rol_id]
        )

        res.status(201).json({
            mensaje: 'Usuario registrado correctamente',
            id: resultado.insertId
        })

    } catch (error) {
        console.error('ERROR MYSQL:', error)

        res.status(500).json({
            mensaje: 'Error al guardar el usuario'
        })
    }

router.get('/', async (req, res) => {
    try {
        const [usuarios] = await conexion.query(
            'SELECT * FROM usuarios'
        )

        console.log('Usuarios encontrados:', usuarios)

        res.status(200).json(usuarios)

    } catch (error) {
        console.error('ERROR AL CONSULTAR MYSQL:')
        console.error(error)

        res.status(500).json({
            mensaje: 'Error al consultar usuarios',
            error: error.message
        })
    }
})

})

module.exports = router
