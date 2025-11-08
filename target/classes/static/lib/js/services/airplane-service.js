/**
 * Servicio para gestión de Aviones
 * Maneja todas las operaciones CRUD de aviones
 */

const AirplaneService = {
    baseUrl: '/api/airplane',

    /**
     * Obtiene todos los aviones
     * @returns {Promise<Array>}
     */
    async getAll() {
        try {
            const response = await fetch(`${this.baseUrl}/findAll`);
            if (!response.ok) {
                throw new Error('Error al obtener aviones');
            }
            return await response.json();
        } catch (error) {
            console.error('Error en getAll:', error);
            throw error;
        }
    },

    /**
     * Obtiene un avión por ID
     * @param {number} id 
     * @returns {Promise<Object>}
     */
    async getById(id) {
        try {
            const response = await fetch(`${this.baseUrl}/find/${id}`);
            if (!response.ok) {
                throw new Error('Error al obtener avión');
            }
            return await response.json();
        } catch (error) {
            console.error('Error en getById:', error);
            throw error;
        }
    },

    /**
     * Obtiene un avión por placa
     * @param {string} plate 
     * @returns {Promise<Object>}
     */
    async getByPlate(plate) {
        try {
            const response = await fetch(`${this.baseUrl}/find/plate/${plate}`);
            if (!response.ok) {
                return null;
            }
            return await response.json();
        } catch (error) {
            console.error('Error en getByPlate:', error);
            return null;
        }
    },

    /**
     * Crea un nuevo avión
     * @param {Object} airplane - Datos del avión
     * @returns {Promise<Object>}
     */
    async create(airplane) {
        try {
            const response = await fetch(`${this.baseUrl}/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(airplane)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Error al crear avión');
            }

            // Intentar parsear JSON, si falla o está vacío, retornar éxito
            try {
                const text = await response.text();
                if (text && text.trim()) {
                    return JSON.parse(text);
                }
            } catch (e) {
                // Si no es JSON válido o está vacío, continuar
            }
            
            // Si no hay contenido, retornar éxito
            return { success: true };
        } catch (error) {
            console.error('Error en create:', error);
            throw error;
        }
    },

    /**
     * Actualiza un avión existente
     * @param {number} id 
     * @param {Object} airplane - Datos actualizados
     * @returns {Promise<Object>}
     */
    async update(id, airplane) {
        try {
            const response = await fetch(`${this.baseUrl}/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(airplane)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Error al actualizar avión');
            }

            // Intentar parsear JSON, si falla o está vacío, retornar éxito
            try {
                const text = await response.text();
                if (text && text.trim()) {
                    return JSON.parse(text);
                }
            } catch (e) {
                // Si no es JSON válido o está vacío, continuar
            }
            
            // Si no hay contenido, retornar éxito
            return { success: true };
        } catch (error) {
            console.error('Error en update:', error);
            throw error;
        }
    },

    /**
     * Elimina un avión
     * @param {number} id 
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        try {
            const response = await fetch(`${this.baseUrl}/delete/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Error al eliminar avión');
            }

            return true;
        } catch (error) {
            console.error('Error en delete:', error);
            throw error;
        }
    }
};

