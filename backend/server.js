
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')

const conexion = require('./config/database')
const authRoutes = require('./routes/auth.routes')
const usuariosRoutes = require('./routes/usuarios.routes')

const app = express()

// Configuración CORS
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}))

// Middlewares
app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API del Sistema Empresarial funcionando',
        estado: 'Activo'
    })
})

// Verificar base de datos
app.get('/api/health', async (req, res) => {
    try {
        await conexion.query('SELECT 1')

        res.json({
            servidor: 'Activo',
            baseDatos: 'Conectada'
        })
    } catch (error) {
        console.error(error)

        res.status(500).json({
            servidor: 'Activo',
            baseDatos: 'Desconectada'
        })
    }
})

// Rutas API
app.use('/api/auth', authRoutes)
app.use('/api/usuarios', usuariosRoutes)

// Iniciar servidor
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}`)
})
