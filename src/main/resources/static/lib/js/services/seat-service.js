/**
 * Servicio para gestión de Asientos
 * Maneja todas las operaciones CRUD de asientos
 */

const SeatService = {
    baseUrl: '/api/seat',

    /**
     * Obtiene todos los asientos
     * @returns {Promise<Array>}
     */
    async getAll() {
        try {
            const response = await fetch(`${this.baseUrl}/findAll`);
            if (!response.ok) {
                throw new Error('Error al obtener asientos');
            }
            return await response.json();
        } catch (error) {
            console.error('Error en getAll:', error);
            throw error;
        }
    },

    /**
     * Obtiene un asiento por ID
     * @param {number} id 
     * @returns {Promise<Object>}
     */
    async getById(id) {
        try {
            const response = await fetch(`${this.baseUrl}/find/${id}`);
            if (!response.ok) {
                throw new Error('Error al obtener asiento');
            }
            return await response.json();
        } catch (error) {
            console.error('Error en getById:', error);
            throw error;
        }
    },

    /**
     * Obtiene asientos por avión
     * @param {number} airplaneId 
     * @returns {Promise<Array>}
     */
    async getByAirplane(airplaneId) {
        try {
            const allSeats = await this.getAll();
            return allSeats.filter(seat => seat.airplane?.id === airplaneId);
        } catch (error) {
            console.error('Error en getByAirplane:', error);
            throw error;
        }
    },

    /**
     * Crea un nuevo asiento
     * @param {Object} seat - Datos del asiento
     * @returns {Promise<Object>}
     */
    async create(seat) {
        try {
            const response = await fetch(`${this.baseUrl}/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(seat)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Error al crear asiento');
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
     * Crea múltiples asientos
     * @param {Array} seats - Array de asientos
     * @returns {Promise<Object>} {success, failed, total}
     */
    async createMultiple(seats) {
        const promises = seats.map(seat => this.create(seat));
        const results = await Promise.allSettled(promises);
        
        return {
            success: results.filter(r => r.status === 'fulfilled').length,
            failed: results.filter(r => r.status === 'rejected').length,
            total: results.length
        };
    },

    /**
     * Actualiza un asiento existente
     * @param {number} id 
     * @param {Object} seat - Datos actualizados
     * @returns {Promise<Object>}
     */
    async update(id, seat) {
        try {
            const response = await fetch(`${this.baseUrl}/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(seat)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Error al actualizar asiento');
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
     * Elimina un asiento
     * @param {number} id 
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        try {
            const response = await fetch(`${this.baseUrl}/delete/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Error al eliminar asiento');
            }

            return true;
        } catch (error) {
            console.error('Error en delete:', error);
            throw error;
        }
    }
};

