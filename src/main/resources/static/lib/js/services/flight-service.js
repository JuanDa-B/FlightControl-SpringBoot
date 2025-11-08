/**
 * Servicio para gestión de Vuelos
 * Maneja todas las operaciones CRUD de vuelos
 */

const FlightService = {
    baseUrl: '/api/flight',

    /**
     * Obtiene todos los vuelos
     * @returns {Promise<Array>}
     */
    async getAll() {
        try {
            const response = await fetch(`${this.baseUrl}/findAll`);
            if (!response.ok) {
                throw new Error('Error al obtener vuelos');
            }
            return await response.json();
        } catch (error) {
            console.error('Error en getAll:', error);
            throw error;
        }
    },

    /**
     * Obtiene un vuelo por ID
     * @param {number} id 
     * @returns {Promise<Object>}
     */
    async getById(id) {
        try {
            const response = await fetch(`${this.baseUrl}/find/${id}`);
            if (!response.ok) {
                throw new Error('Error al obtener vuelo');
            }
            return await response.json();
        } catch (error) {
            console.error('Error en getById:', error);
            throw error;
        }
    },

    /**
     * Crea un nuevo vuelo
     * @param {Object} flight - Datos del vuelo
     * @returns {Promise<Object>}
     */
    async create(flight) {
        try {
            const response = await fetch(`${this.baseUrl}/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(flight)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Error al crear vuelo');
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
     * Actualiza un vuelo existente
     * @param {number} id 
     * @param {Object} flight - Datos actualizados
     * @returns {Promise<Object>}
     */
    async update(id, flight) {
        try {
            const response = await fetch(`${this.baseUrl}/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(flight)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Error al actualizar vuelo');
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
     * Elimina un vuelo
     * @param {number} id 
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        try {
            const response = await fetch(`${this.baseUrl}/delete/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Error al eliminar vuelo');
            }

            return true;
        } catch (error) {
            console.error('Error en delete:', error);
            throw error;
        }
    },

    /**
     * Filtra vuelos por criterios
     * @param {Array} flights - Lista de vuelos
     * @param {Object} filters - Filtros {departure, arrival, date}
     * @returns {Array}
     */
    filter(flights, filters) {
        return flights.filter(flight => {
            if (filters.departure && !flight.departure.toLowerCase().includes(filters.departure.toLowerCase())) {
                return false;
            }
            if (filters.arrival && !flight.arrival.toLowerCase().includes(filters.arrival.toLowerCase())) {
                return false;
            }
            if (filters.date && flight.date !== filters.date) {
                return false;
            }
            return true;
        });
    }
};

