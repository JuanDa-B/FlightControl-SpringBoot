/**
 * Modelos Predeterminados de Aviones
 * Define modelos comunes con sus capacidades
 */

const AirplaneModels = {
    models: [
        {
            id: 'boeing-737-800',
            name: 'Boeing 737-800',
            company: 'Boeing',
            businessCapacity: 8,
            economyCapacity: 162,
            totalCapacity: 170,
            description: 'Avión de pasillo único, ideal para rutas de corta y media distancia'
        },
        {
            id: 'airbus-a320',
            name: 'Airbus A320',
            company: 'Airbus',
            businessCapacity: 8,
            economyCapacity: 150,
            totalCapacity: 158,
            description: 'Avión de pasillo único, versátil para múltiples rutas'
        },
        {
            id: 'boeing-787',
            name: 'Boeing 787 Dreamliner',
            company: 'Boeing',
            businessCapacity: 30,
            economyCapacity: 242,
            totalCapacity: 272,
            description: 'Avión de largo alcance con mayor capacidad'
        },
        {
            id: 'airbus-a330',
            name: 'Airbus A330',
            company: 'Airbus',
            businessCapacity: 24,
            economyCapacity: 228,
            totalCapacity: 252,
            description: 'Avión de doble pasillo para rutas de media y larga distancia'
        },
        {
            id: 'boeing-777',
            name: 'Boeing 777',
            company: 'Boeing',
            businessCapacity: 42,
            economyCapacity: 306,
            totalCapacity: 348,
            description: 'Avión de gran capacidad para rutas internacionales'
        },
        {
            id: 'airbus-a350',
            name: 'Airbus A350',
            company: 'Airbus',
            businessCapacity: 36,
            economyCapacity: 315,
            totalCapacity: 351,
            description: 'Avión de última generación con alta eficiencia'
        }
    ],

    /**
     * Obtiene todos los modelos
     * @returns {Array}
     */
    getAll() {
        return this.models;
    },

    /**
     * Busca un modelo por ID
     * @param {string} id 
     * @returns {Object|null}
     */
    findById(id) {
        return this.models.find(model => model.id === id) || null;
    },

    /**
     * Obtiene las opciones para un select
     * @returns {Array} Array de objetos {value, text}
     */
    getSelectOptions() {
        return this.models.map(model => ({
            value: model.id,
            text: `${model.name} (${model.totalCapacity} asientos)`
        }));
    },

    /**
     * Obtiene los datos de un modelo para crear un avión
     * @param {string} modelId 
     * @returns {Object|null} {plate, company, businessCapacity, economyCapacity}
     */
    getAirplaneData(modelId) {
        const model = this.findById(modelId);
        if (!model) return null;

        return {
            company: model.company,
            businessCapacity: model.businessCapacity,
            economyCapacity: model.economyCapacity
        };
    }
};

