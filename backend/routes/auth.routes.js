
const express = require('express')
const router = express.Router()

const {
    iniciarSesion
} = require('../controllers/auth.controller')

const verificarToken = require('../middleware/auth.middleware')

router.post('/login', iniciarSesion)

router.get('/perfil', verificarToken, (req, res) => {
    res.json({
        mensaje: 'Acceso autorizado',
        usuario: req.usuario
    })
})

module.exports = router
