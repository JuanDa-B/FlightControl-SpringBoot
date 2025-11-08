/**
 * Generador Automático de Asientos
 * Genera asientos según las capacidades del avión
 */

const SeatGenerator = {
    /**
     * Genera asientos para un avión
     * @param {Object} airplane - Datos del avión {id, businessCapacity, economyCapacity}
     * @returns {Array} Array de objetos de asientos
     */
    generateSeats(airplane) {
        const seats = [];
        let seatNumber = 1;

        // Generar asientos ejecutivos
        const businessRows = Math.ceil(airplane.businessCapacity / 4); // 4 asientos por fila (2-2)
        for (let row = 1; row <= businessRows; row++) {
            const rowSeats = ['A', 'B', 'C', 'D'];
            rowSeats.forEach((letter, index) => {
                if (seats.length < airplane.businessCapacity) {
                    const location = `${row}${letter}`;
                    const seatType = this.getSeatType(letter, 4, index);
                    
                    seats.push({
                        location: location,
                        seatClass: 'Ejecutiva',
                        seatType: seatType,
                        airplane: { id: airplane.id }
                    });
                }
            });
        }

        // Generar asientos económicos
        const economyRows = Math.ceil(airplane.economyCapacity / 6); // 6 asientos por fila (3-3)
        let economyRowStart = businessRows + 1;
        
        for (let row = economyRowStart; row < economyRowStart + economyRows; row++) {
            const rowSeats = ['C', 'D', 'E', 'F', 'G', 'H'];
            rowSeats.forEach((letter, index) => {
                if (seats.filter(s => s.seatClass === 'Economica').length < airplane.economyCapacity) {
                    const location = `${row}${letter}`;
                    const seatType = this.getSeatType(letter, 6, index);
                    
                    seats.push({
                        location: location,
                        seatClass: 'Economica',
                        seatType: seatType,
                        airplane: { id: airplane.id }
                    });
                }
            });
        }

        return seats;
    },

    /**
     * Determina el tipo de asiento según su posición
     * @param {string} letter - Letra del asiento (A, B, C, etc.)
     * @param {number} seatsPerRow - Total de asientos por fila
     * @param {number} index - Índice del asiento en la fila
     * @returns {string} 'Ventana', 'Pasillo', o 'Medio'
     */
    getSeatType(letter, seatsPerRow, index) {
        if (seatsPerRow === 4) {
            // Configuración 2-2 (ejecutiva)
            if (letter === 'A' || letter === 'D') {
                return 'Ventana';
            } else {
                return 'Pasillo';
            }
        } else if (seatsPerRow === 6) {
            // Configuración 3-3 (económica)
            if (letter === 'C' || letter === 'H') {
                return 'Ventana';
            } else if (letter === 'E' || letter === 'F') {
                return 'Pasillo';
            } else {
                return 'Medio';
            }
        }
        
        return 'Medio';
    },

    /**
     * Crea asientos en el servidor
     * @param {Array} seats - Array de asientos a crear
     * @returns {Promise} Promise que resuelve cuando todos los asientos se crean
     */
    async createSeatsInServer(seats) {
        const promises = seats.map(seat => {
            return fetch('/api/seat/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(seat)
            });
        });

        try {
            const results = await Promise.allSettled(promises);
            const failed = results.filter(r => r.status === 'rejected');
            
            if (failed.length > 0) {
                console.warn(`${failed.length} asientos no se pudieron crear`);
            }
            
            return {
                success: results.length - failed.length,
                failed: failed.length,
                total: results.length
            };
        } catch (error) {
            console.error('Error al crear asientos:', error);
            throw error;
        }
    }
};

