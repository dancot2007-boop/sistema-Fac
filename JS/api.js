// Configuración de la API
const API_BASE_URL = 'http://localhost:3000/api'; // Cambia esto con la URL de tu backend

/**
 * Función para realizar login
 * @param {string} email - Email o usuario del cliente
 * @param {string} password - Contraseña del cliente
 * @returns {Promise} - Respuesta del servidor
 */
async function loginAPI(email, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                message: data.message || 'Error en la autenticación'
            };
        }

        return {
            success: true,
            token: data.token,
            user: data.user,
            message: data.message || 'Login exitoso'
        };
    } catch (error) {
        console.error('Error en loginAPI:', error);
        throw error;
    }
}

/**
 * Función para obtener los datos del usuario autenticado
 * @returns {Promise} - Datos del usuario
 */
async function getUserData() {
    try {
        const token = localStorage.getItem('authToken');
        
        if (!token) {
            throw new Error('No hay token de autenticación');
        }

        const response = await fetch(`${API_BASE_URL}/user/profile`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Error al obtener datos del usuario');
        }

        return data;
    } catch (error) {
        console.error('Error en getUserData:', error);
        throw error;
    }
}

/**
 * Función para cerrar sesión
 * @returns {Promise} - Resultado del logout
 */
async function logoutAPI() {
    try {
        const token = localStorage.getItem('authToken');
        
        const response = await fetch(`${API_BASE_URL}/auth/logout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        // Limpiar token local
        localStorage.removeItem('authToken');

        return response.ok;
    } catch (error) {
        console.error('Error en logoutAPI:', error);
        localStorage.removeItem('authToken');
        throw error;
    }
}

/**
 * Función para validar si hay una sesión activa
 * @returns {boolean} - True si hay sesión activa
 */
function isUserLoggedIn() {
    return !!localStorage.getItem('authToken');
}

/**
 * Función para redirigir si no está autenticado
 */
function requireAuth() {
    if (!isUserLoggedIn()) {
        window.location.href = './login.html';
    }
}
