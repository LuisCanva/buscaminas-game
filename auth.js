// Sistema de Autenticación y Gestión de Usuarios

class AuthManager {
    constructor() {
        this.storageKey = 'buscaminas_users';
        this.currentUserKey = 'buscaminas_current_user';
        this.isRegisterMode = false;
        this.init();
    }

    init() {
        this.loadUsers();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        const toggleLink = document.getElementById('toggleLink');

        loginForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        toggleLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleMode();
        });
    }

    loadUsers() {
        const data = localStorage.getItem(this.storageKey);
        this.users = data ? JSON.parse(data) : {};
        
        // Usuarios de demostración
        if (Object.keys(this.users).length === 0) {
            this.users = {
                'demo': {
                    password: 'demo123',
                    stats: {
                        wins: 0,
                        streak: 0,
                        bestTime: null,
                        totalGames: 0,
                        createdAt: new Date().toISOString()
                    }
                }
            };
            this.saveUsers();
        }
    }

    saveUsers() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.users));
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');

        errorMessage.classList.remove('show');
        errorMessage.textContent = '';

        if (!username || !password) {
            this.showError('Por favor completa todos los campos', errorMessage);
            return;
        }

        if (this.isRegisterMode) {
            this.register(username, password, errorMessage);
        } else {
            this.login(username, password, errorMessage);
        }
    }

    login(username, password, errorMessage) {
        if (!this.users[username]) {
            this.showError('Usuario no encontrado', errorMessage);
            return;
        }

        if (this.users[username].password !== password) {
            this.showError('Contraseña incorrecta', errorMessage);
            return;
        }

        this.setCurrentUser(username);
        this.clearForm();
        this.redirectToGame();
    }

    register(username, password, errorMessage) {
        if (this.users[username]) {
            this.showError('Este usuario ya existe', errorMessage);
            return;
        }

        if (username.length < 3) {
            this.showError('El usuario debe tener al menos 3 caracteres', errorMessage);
            return;
        }

        if (password.length < 4) {
            this.showError('La contraseña debe tener al menos 4 caracteres', errorMessage);
            return;
        }

        // Crear nuevo usuario
        this.users[username] = {
            password: password,
            stats: {
                wins: 0,
                streak: 0,
                bestTime: null,
                totalGames: 0,
                createdAt: new Date().toISOString()
            }
        };

        this.saveUsers();
        this.setCurrentUser(username);
        this.clearForm();
        this.redirectToGame();
    }

    setCurrentUser(username) {
        localStorage.setItem(this.currentUserKey, username);
    }

    getCurrentUser() {
        return localStorage.getItem(this.currentUserKey);
    }

    getCurrentUserStats() {
        const username = this.getCurrentUser();
        if (!username || !this.users[username]) {
            return null;
        }
        return this.users[username].stats;
    }

    updateUserStats(stats) {
        const username = this.getCurrentUser();
        if (username && this.users[username]) {
            this.users[username].stats = {
                ...this.users[username].stats,
                ...stats
            };
            this.saveUsers();
        }
    }

    logout() {
        localStorage.removeItem(this.currentUserKey);
        this.clearForm();
        this.toggleMode(true); // Reset a login mode
    }

    showError(message, errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    clearForm() {
        document.getElementById('loginForm').reset();
    }

    toggleMode(forceLogin = false) {
        const toggleText = document.getElementById('toggleText');
        const titleElement = document.querySelector('.login-header .title');
        const form = document.getElementById('loginForm');

        if (forceLogin) {
            this.isRegisterMode = false;
        } else {
            this.isRegisterMode = !this.isRegisterMode;
        }

        if (this.isRegisterMode) {
            toggleText.innerHTML = '¿Ya tienes cuenta? <a href="#" id="toggleLink">Inicia sesión</a>';
            form.querySelector('button').textContent = 'Crear Cuenta';
            titleElement.textContent = '📝 REGÍSTRATE';
        } else {
            toggleText.innerHTML = '¿No tienes cuenta? <a href="#" id="toggleLink">Regístrate</a>';
            form.querySelector('button').textContent = 'Entrar al Juego';
            titleElement.textContent = '💣 BUSCAMINAS';
        }

        // Re-attach event listener
        document.getElementById('toggleLink').addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleMode();
        });

        this.clearForm();
    }

    redirectToGame() {
        const loginScreen = document.getElementById('loginScreen');
        const gameScreen = document.getElementById('gameScreen');
        
        loginScreen.classList.remove('active');
        gameScreen.classList.add('active');

        // Actualizar nombre de usuario en la pantalla de juego
        document.getElementById('currentUser').textContent = this.getCurrentUser();
    }

    redirectToLogin() {
        const loginScreen = document.getElementById('loginScreen');
        const gameScreen = document.getElementById('gameScreen');
        
        gameScreen.classList.remove('active');
        loginScreen.classList.add('active');

        this.toggleMode(true); // Asegurar modo login
    }
}

// Instanciar al cargar
const auth = new AuthManager();
