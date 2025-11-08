/**
 * Sistema de Autenticación Simulado
 * Gestiona login, sesión y roles de usuario
 */

const AuthManager = {
    // Usuarios predefinidos
    users: {
        'admin@flightcontrol.com': {
            password: 'admin123',
            role: 'ADMIN',
            name: 'Administrador'
        },
        'creator@flightcontrol.com': {
            password: 'creator123',
            role: 'CREATOR',
            name: 'Creador de Vuelos'
        },
        'user@flightcontrol.com': {
            password: 'user123',
            role: 'USER',
            name: 'Usuario'
        }
    },

    /**
     * Inicia sesión con email y contraseña
     * @param {string} email 
     * @param {string} password 
     * @returns {Object|null} Datos del usuario o null si falla
     */
    login(email, password) {
        const user = this.users[email];
        
        if (user && user.password === password) {
            const session = {
                email: email,
                role: user.role,
                name: user.name,
                loginTime: new Date().toISOString()
            };
            
            localStorage.setItem('userSession', JSON.stringify(session));
            return session;
        }
        
        return null;
    },

    /**
     * Cierra la sesión actual
     */
    logout() {
        localStorage.removeItem('userSession');
        window.location.href = '/login';
    },

    /**
     * Obtiene la sesión actual
     * @returns {Object|null} Sesión del usuario o null
     */
    getSession() {
        const sessionStr = localStorage.getItem('userSession');
        if (sessionStr) {
            try {
                return JSON.parse(sessionStr);
            } catch (e) {
                return null;
            }
        }
        return null;
    },

    /**
     * Verifica si hay una sesión activa
     * @returns {boolean}
     */
    isAuthenticated() {
        return this.getSession() !== null;
    },

    /**
     * Obtiene el rol del usuario actual
     * @returns {string|null}
     */
    getRole() {
        const session = this.getSession();
        return session ? session.role : null;
    },

    /**
     * Verifica si el usuario tiene un rol específico
     * @param {string} role 
     * @returns {boolean}
     */
    hasRole(role) {
        return this.getRole() === role;
    },

    /**
     * Verifica si el usuario tiene alguno de los roles especificados
     * @param {Array<string>} roles 
     * @returns {boolean}
     */
    hasAnyRole(roles) {
        const userRole = this.getRole();
        return roles.includes(userRole);
    },

    /**
     * Requiere autenticación, redirige a login si no está autenticado
     */
    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = '/login';
            return false;
        }
        return true;
    },

    /**
     * Requiere un rol específico, redirige si no lo tiene
     * @param {string|Array<string>} requiredRole 
     */
    requireRole(requiredRole) {
        if (!this.requireAuth()) {
            return false;
        }

        const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
        
        if (!this.hasAnyRole(roles)) {
            alert('No tienes permisos para acceder a esta página');
            window.location.href = '/menu';
            return false;
        }
        
        return true;
    },

    /**
     * Obtiene el nombre del usuario actual
     * @returns {string}
     */
    getUserName() {
        const session = this.getSession();
        return session ? session.name : 'Usuario';
    }
};

