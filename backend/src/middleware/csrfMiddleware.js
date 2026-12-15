
import crypto from 'node:crypto';

function obtenerOrigenesPermitidos() {
    return [
        process.env.FRONTEND_URL,
        'http://localhost:5173'
    ]
        .filter(Boolean)
        .map((origen) => origen.replace(/\/$/, ''));
}

// Comprueba que la petición provenga del frontend permitido.
export function verificarOrigen(req, res, next) {
    const origen = req.get('Origin');

    // Se permite la ausencia de Origin para herramientas como Postman.
    if (!origen) {
        return next();
    }

    if (!obtenerOrigenesPermitidos().includes(origen)) {
        return res.status(403).json({
            mensaje: 'Origen no permitido'
        });
    }

    next();
}

// Genera un token vinculado a la cookie JWT de la sesión.
export function generarTokenCSRF(req) {
    const tokenJWT = req.cookies?.token;

    return crypto
        .createHmac('sha256', process.env.CSRF_SECRET)
        .update(tokenJWT)
        .digest('hex');
}

// Comprueba el token CSRF enviado por el frontend.
export function verificarCSRF(req, res, next) {
    const tokenJWT = req.cookies?.token;
    const tokenCSRF = req.get('X-CSRF-Token');

    if (!tokenJWT || !tokenCSRF) {
        return res.status(403).json({
            mensaje: 'Token CSRF no proporcionado'
        });
    }

    const tokenEsperado = generarTokenCSRF(req);

    const tokenValido =
        /^[a-f0-9]{64}$/i.test(tokenCSRF) &&
        crypto.timingSafeEqual(
            Buffer.from(tokenEsperado, 'hex'),
            Buffer.from(tokenCSRF, 'hex')
        );

    if (!tokenValido) {
        return res.status(403).json({
            mensaje: 'Token CSRF inválido'
        });
    }

    next();
}
