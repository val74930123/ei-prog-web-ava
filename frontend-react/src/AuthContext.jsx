
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState
} from 'react'
import api, {
    registrarManejadorSesionExpirada,
    establecerTokenCSRF
} from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    // true mientras se comprueba si ya existe una sesión al abrir la app
    const [cargando, setCargando] = useState(true)
    // true cuando una petición protegida devolvió 401 con la app ya abierta
    const [sesionExpirada, setSesionExpirada] = useState(false)

    // Comprobar la sesión y obtener el token CSRF al iniciar React
    useEffect(() => {
        let activo = true

        const verificarSesion = async () => {
            try {
                const { data } = await api.get('/auth/me')
                const respuestaCSRF = await api.get('/auth/csrf')

                if (activo) {
                    establecerTokenCSRF(respuestaCSRF.data.csrfToken)
                    setUsuario(data.usuario)
                }
            } catch {
                if (activo) {
                    establecerTokenCSRF(null)
                    setUsuario(null)
                }
            } finally {
                if (activo) setCargando(false)
            }
        }

        verificarSesion()

        return () => {
            activo = false
        }
    }, [])

    // Si una petición protegida devuelve 401, se cierra la sesión en pantalla
    useEffect(() => {
        registrarManejadorSesionExpirada(() => {
            establecerTokenCSRF(null)
            setUsuario(null)
            setSesionExpirada(true)
        })

        return () => registrarManejadorSesionExpirada(null)
    }, [])

    const login = useCallback(async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password })

        const respuestaCSRF = await api.get('/auth/csrf')
        establecerTokenCSRF(respuestaCSRF.data.csrfToken)

        setUsuario(data.usuario)
        setSesionExpirada(false)

        return data.usuario
    }, [])

    const logout = useCallback(async () => {
        try {
            await api.post('/auth/logout')
        } catch (error) {
            console.error('No se pudo cerrar la sesión en el servidor:', error)
        } finally {
            establecerTokenCSRF(null)
            setUsuario(null)
            setSesionExpirada(false)
        }
    }, [])

    const value = useMemo(
        () => ({ usuario, cargando, sesionExpirada, login, logout }),
        [usuario, cargando, sesionExpirada, login, logout]
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const contexto = useContext(AuthContext)

    if (!contexto) {
        throw new Error('useAuth debe usarse dentro de un AuthProvider')
    }

    return contexto
}
