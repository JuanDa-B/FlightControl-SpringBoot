/**
 * Componente Card Reutilizable
 * Crea tarjetas para mostrar información de vuelos, aviones, etc.
 */

const Card = {
    /**
     * Crea una tarjeta de vuelo
     * @param {Object} flight - Datos del vuelo
     * @returns {HTMLElement} Elemento de la tarjeta
     */
    createFlightCard(flight) {
        const card = document.createElement('div');
        card.className = 'card fade-in';
        
        const date = new Date(flight.date);
        const formattedDate = date.toLocaleDateString('es-ES', { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric' 
        });

        card.innerHTML = `
            <div class="card-header">
                <div class="d-flex justify-content-between align-items-center">
                    <h5 class="mb-0">${flight.airplane?.company || 'Aerolínea'}</h5>
                    <span class="badge badge-primary">Vuelo #${flight.id}</span>
                </div>
            </div>
            <div class="card-body">
                <div class="mb-3">
                    <div class="d-flex align-items-center mb-2">
                        <i class="fas fa-plane-departure text-primary me-2"></i>
                        <strong>Origen:</strong>
                        <span class="ms-2">${flight.departure}</span>
                    </div>
                    <div class="d-flex align-items-center mb-2">
                        <i class="fas fa-plane-arrival text-success me-2"></i>
                        <strong>Destino:</strong>
                        <span class="ms-2">${flight.arrival}</span>
                    </div>
                </div>
                <hr>
                <div class="row">
                    <div class="col-6 mb-2">
                        <small class="text-secondary">Fecha</small>
                        <div><i class="fas fa-calendar me-1"></i> ${formattedDate}</div>
                    </div>
                    <div class="col-6 mb-2">
                        <small class="text-secondary">Hora</small>
                        <div><i class="fas fa-clock me-1"></i> ${flight.departureTime || 'N/A'}</div>
                    </div>
                    <div class="col-6">
                        <small class="text-secondary">Duración</small>
                        <div><i class="fas fa-hourglass-half me-1"></i> ${flight.duration || 'N/A'} min</div>
                    </div>
                    <div class="col-6">
                        <small class="text-secondary">Avión</small>
                        <div><i class="fas fa-plane me-1"></i> ${flight.airplane?.plate || 'N/A'}</div>
                    </div>
                </div>
            </div>
            <div class="card-footer">
                <button class="btn btn-primary w-100 select-flight" data-flight-id="${flight.id}">
                    <i class="fas fa-check me-2"></i>Seleccionar Vuelo
                </button>
            </div>
        `;

        return card;
    },

    /**
     * Crea una tarjeta de avión
     * @param {Object} airplane - Datos del avión
     * @returns {HTMLElement} Elemento de la tarjeta
     */
    createAirplaneCard(airplane) {
        const card = document.createElement('div');
        card.className = 'card fade-in';
        
        const totalSeats = airplane.businessCapacity + airplane.economyCapacity;

        card.innerHTML = `
            <div class="card-header">
                <div class="d-flex justify-content-between align-items-center">
                    <h5 class="mb-0"><i class="fas fa-plane me-2"></i>${airplane.plate}</h5>
                    <span class="badge badge-primary">${airplane.company}</span>
                </div>
            </div>
            <div class="card-body">
                <div class="row mb-3">
                    <div class="col-6">
                        <div class="text-center p-3" style="background: rgba(99, 102, 241, 0.1); border-radius: 10px;">
                            <div class="h4 mb-0 text-primary">${airplane.businessCapacity}</div>
                            <small class="text-secondary">Ejecutiva</small>
                        </div>
                    </div>
                    <div class="col-6">
                        <div class="text-center p-3" style="background: rgba(16, 185, 129, 0.1); border-radius: 10px;">
                            <div class="h4 mb-0 text-success">${airplane.economyCapacity}</div>
                            <small class="text-secondary">Económica</small>
                        </div>
                    </div>
                </div>
                <div class="text-center">
                    <strong>Total: ${totalSeats} asientos</strong>
                </div>
            </div>
            <div class="card-footer">
                <div class="d-flex gap-2">
                    <button class="btn btn-outline btn-sm edit-airplane" data-airplane-id="${airplane.id}">
                        <i class="fas fa-edit me-1"></i>Editar
                    </button>
                    <button class="btn btn-danger btn-sm delete-airplane" data-airplane-id="${airplane.id}">
                        <i class="fas fa-trash me-1"></i>Eliminar
                    </button>
                </div>
            </div>
        `;

        return card;
    },

    /**
     * Crea una tarjeta de reserva
     * @param {Object} reservation - Datos de la reserva
     * @returns {HTMLElement} Elemento de la tarjeta
     */
    createReservationCard(reservation) {
        const card = document.createElement('div');
        card.className = 'card fade-in';
        
        const flight = reservation.flight;
        const seat = reservation.seat;
        const date = new Date(flight.date);
        const formattedDate = date.toLocaleDateString('es-ES', { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric' 
        });

        card.innerHTML = `
            <div class="card-header">
                <div class="d-flex justify-content-between align-items-center">
                    <h5 class="mb-0">Reserva #${reservation.id}</h5>
                    <span class="badge ${seat.seatClass === 'Ejecutiva' ? 'badge-primary' : 'badge-success'}">
                        ${seat.seatClass}
                    </span>
                </div>
            </div>
            <div class="card-body">
                <div class="mb-3">
                    <div class="d-flex align-items-center mb-2">
                        <i class="fas fa-route text-primary me-2"></i>
                        <span><strong>${flight.departure}</strong> → <strong>${flight.arrival}</strong></span>
                    </div>
                </div>
                <hr>
                <div class="row">
                    <div class="col-6 mb-2">
                        <small class="text-secondary">Fecha de vuelo</small>
                        <div><i class="fas fa-calendar me-1"></i> ${formattedDate}</div>
                    </div>
                    <div class="col-6 mb-2">
                        <small class="text-secondary">Hora</small>
                        <div><i class="fas fa-clock me-1"></i> ${flight.departureTime || 'N/A'}</div>
                    </div>
                    <div class="col-6 mb-2">
                        <small class="text-secondary">Asiento</small>
                        <div><i class="fas fa-chair me-1"></i> ${seat.location}</div>
                    </div>
                    <div class="col-6 mb-2">
                        <small class="text-secondary">Tipo</small>
                        <div><i class="fas fa-info-circle me-1"></i> ${seat.seatType}</div>
                    </div>
                    <div class="col-12">
                        <small class="text-secondary">Fecha de reserva</small>
                        <div><i class="fas fa-calendar-check me-1"></i> ${reservation.reservationDate}</div>
                    </div>
                </div>
            </div>
            <div class="card-footer">
                <button class="btn btn-danger w-100 cancel-reservation" data-reservation-id="${reservation.id}">
                    <i class="fas fa-times me-2"></i>Cancelar Reserva
                </button>
            </div>
        `;

        return card;
    },

    /**
     * Crea una tarjeta genérica
     * @param {Object} options - Opciones de la tarjeta
     * @returns {HTMLElement} Elemento de la tarjeta
     */
    createGeneric(options) {
        const {
            title = '',
            subtitle = '',
            content = '',
            footer = '',
            badge = null,
            className = ''
        } = options;

        const card = document.createElement('div');
        card.className = `card fade-in ${className}`;

        let headerHTML = '';
        if (title || badge) {
            headerHTML = `
                <div class="card-header">
                    <div class="d-flex justify-content-between align-items-center">
                        ${title ? `<h5 class="mb-0">${title}</h5>` : ''}
                        ${badge ? `<span class="badge ${badge.class || 'badge-primary'}">${badge.text}</span>` : ''}
                    </div>
                    ${subtitle ? `<small class="text-secondary">${subtitle}</small>` : ''}
                </div>
            `;
        }

        card.innerHTML = `
            ${headerHTML}
            <div class="card-body">
                ${content}
            </div>
            ${footer ? `<div class="card-footer">${footer}</div>` : ''}
        `;

        return card;
    }
};

