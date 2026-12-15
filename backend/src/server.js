import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import authRoutes from './authRoutes.js';
import { verificarToken } from './middleware/authMiddleware.js';
import { conectarDB } from './config/database.js';
import Solicitud from './models/Solicitud.js';
import helmet from 'helmet';
import { verificarCSRF, verificarOrigen } from './middleware/csrfMiddleware.js';

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());


app.use((req, res, next) => {
    const inicio = Date.now();

    res.on('finish', () => {
        const duracion = Date.now() - inicio;

        console.log(
            `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${res.statusCode} - ${duracion}ms`
        );
    });

    next();
});


app.get('/', (req, res) => {
    res.json({ mensaje: 'API funcionando' });
});


app.use('/api/auth', authRoutes);

app.use('/api/solicitudes', verificarToken);

app.get('/api/solicitudes', async (req, res) => {
    try {
        const solicitudes = await Solicitud.find().sort({ createdAt: 1 });
        res.json({ solicitudes });
    } catch (error) {
        console.error('Error al consultar solicitudes:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
});


app.get('/api/solicitudes/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        const solicitud = await Solicitud.findById(req.params.id);

        if (!solicitud) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        res.json(solicitud);
    } catch (error) {
        console.error('Error al consultar la solicitud:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
});


app.post('/api/solicitudes', verificarOrigen, verificarCSRF, async (req, res) => {
    try {
        const { titulo, solicitante } = req.body;

        if (!titulo || !solicitante) {
            return res.status(400).json({
                mensaje: 'Titulo y solicitante son obligatorios'
            });
        }

        const nueva = await Solicitud.create({
            titulo,
            solicitante,
            estado: 'Pendiente'
        });

        res.status(201).json(nueva);
    } catch (error) {
        console.error('Error al registrar la solicitud:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
});


conectarDB().then(() => {
    app.listen(PORT, () => {
        console.log(`API escuchando en http://localhost:${PORT}`);
    });
});