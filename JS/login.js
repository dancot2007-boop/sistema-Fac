document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        // Limpiar mensaje de error
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';

        // Validaciones básicas
        if (!email || !password) {
            mostrarError('Por favor, completa todos los campos');
            return;
        }

        if (password.length < 6) {
            mostrarError('La contraseña debe tener al menos 6 caracteres');
            return;
        }

        // Aquí llamaremos a la función de login del API
        await realizarLogin(email, password);
    });

    function mostrarError(mensaje) {
        errorMessage.textContent = mensaje;
        errorMessage.classList.add('show');
    }

    async function realizarLogin(email, password) {
        try {
            // Cambiar el texto del botón para indicar que está procesando
            const btnLogin = document.querySelector('.btn-login');
            const textoOriginal = btnLogin.textContent;
            btnLogin.textContent = 'Iniciando sesión...';
            btnLogin.disabled = true;

            // Llamar a la función de login del API
            const response = await loginAPI(email, password);

            if (response.success) {
                // Guardar el token en localStorage si es necesario
                if (response.token) {
                    localStorage.setItem('authToken', response.token);
                }

                // Redirigir al dashboard
                window.location.href = './dashboard.html';
            } else {
                mostrarError(response.message || 'Error en la autenticación');
                btnLogin.textContent = textoOriginal;
                btnLogin.disabled = false;
            }
        } catch (error) {
            mostrarError('Error de conexión. Intenta de nuevo más tarde.');
            const btnLogin = document.querySelector('.btn-login');
            btnLogin.textContent = 'Iniciar Sesión';
            btnLogin.disabled = false;
            console.error('Error:', error);
        }
    }
});
