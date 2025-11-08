/**
 * Validador de Formularios
 * Validación en tiempo real con mensajes personalizados
 */

const FormValidator = {
    /**
     * Valida un campo de email
     * @param {string} email 
     * @returns {Object} {valid: boolean, message: string}
     */
    validateEmail(email) {
        if (!email || email.trim() === '') {
            return { valid: false, message: 'El email es requerido' };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return { valid: false, message: 'El formato del email no es válido' };
        }

        return { valid: true, message: '' };
    },

    /**
     * Valida un campo requerido
     * @param {string} value 
     * @param {string} fieldName 
     * @returns {Object} {valid: boolean, message: string}
     */
    validateRequired(value, fieldName = 'Este campo') {
        if (!value || value.toString().trim() === '') {
            return { valid: false, message: `${fieldName} es requerido` };
        }
        return { valid: true, message: '' };
    },

    /**
     * Valida un número mínimo
     * @param {number} value 
     * @param {number} min 
     * @param {string} fieldName 
     * @returns {Object} {valid: boolean, message: string}
     */
    validateMin(value, min, fieldName = 'Este campo') {
        const numValue = Number(value);
        if (isNaN(numValue) || numValue < min) {
            return { valid: false, message: `${fieldName} debe ser mayor o igual a ${min}` };
        }
        return { valid: true, message: '' };
    },

    /**
     * Valida un número máximo
     * @param {number} value 
     * @param {number} max 
     * @param {string} fieldName 
     * @returns {Object} {valid: boolean, message: string}
     */
    validateMax(value, max, fieldName = 'Este campo') {
        const numValue = Number(value);
        if (isNaN(numValue) || numValue > max) {
            return { valid: false, message: `${fieldName} debe ser menor o igual a ${max}` };
        }
        return { valid: true, message: '' };
    },

    /**
     * Valida una fecha
     * @param {string} date 
     * @param {boolean} futureOnly - Si es true, la fecha debe ser futura
     * @returns {Object} {valid: boolean, message: string}
     */
    validateDate(date, futureOnly = false) {
        if (!date) {
            return { valid: false, message: 'La fecha es requerida' };
        }

        const dateObj = new Date(date);
        if (isNaN(dateObj.getTime())) {
            return { valid: false, message: 'La fecha no es válida' };
        }

        if (futureOnly) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (dateObj < today) {
                return { valid: false, message: 'La fecha debe ser futura' };
            }
        }

        return { valid: true, message: '' };
    },

    /**
     * Valida un documento (8 o 10 dígitos)
     * @param {string} document 
     * @returns {Object} {valid: boolean, message: string}
     */
    validateDocument(document) {
        if (!document) {
            return { valid: false, message: 'El documento es requerido' };
        }

        const docStr = document.toString().trim();
        const validLengths = [8, 10];

        if (!validLengths.includes(docStr.length)) {
            return { valid: false, message: 'El documento debe tener 8 o 10 dígitos' };
        }

        if (!/^\d+$/.test(docStr)) {
            return { valid: false, message: 'El documento solo debe contener números' };
        }

        return { valid: true, message: '' };
    },

    /**
     * Aplica validación en tiempo real a un campo
     * @param {HTMLElement} input - Campo de input
     * @param {Function} validator - Función validadora
     * @param {string} fieldName - Nombre del campo para mensajes
     */
    setupRealTimeValidation(input, validator, fieldName) {
        const showError = (message) => {
            input.classList.add('is-invalid');
            input.classList.remove('is-valid');
            
            let feedback = input.parentElement.querySelector('.invalid-feedback');
            if (!feedback) {
                feedback = document.createElement('div');
                feedback.className = 'invalid-feedback';
                input.parentElement.appendChild(feedback);
            }
            feedback.textContent = message;
        };

        const showValid = () => {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
        };

        input.addEventListener('blur', () => {
            const result = validator(input.value, fieldName);
            if (!result.valid) {
                showError(result.message);
            } else {
                showValid();
            }
        });

        input.addEventListener('input', () => {
            if (input.classList.contains('is-invalid')) {
                const result = validator(input.value, fieldName);
                if (result.valid) {
                    showValid();
                } else {
                    showError(result.message);
                }
            }
        });
    },

    /**
     * Valida un formulario completo
     * @param {HTMLElement} form - Formulario
     * @param {Object} validations - Objeto con validaciones {fieldId: {validator, fieldName}}
     * @returns {Object} {valid: boolean, errors: Array}
     */
    validateForm(form, validations) {
        const errors = [];
        let isValid = true;

        Object.keys(validations).forEach(fieldId => {
            const field = form.querySelector(`#${fieldId}`);
            if (!field) return;

            const { validator, fieldName } = validations[fieldId];
            const result = validator(field.value, fieldName);

            if (!result.valid) {
                isValid = false;
                errors.push({ field: fieldId, message: result.message });
                
                field.classList.add('is-invalid');
                field.classList.remove('is-valid');
                
                let feedback = field.parentElement.querySelector('.invalid-feedback');
                if (!feedback) {
                    feedback = document.createElement('div');
                    feedback.className = 'invalid-feedback';
                    field.parentElement.appendChild(feedback);
                }
                feedback.textContent = result.message;
            } else {
                field.classList.remove('is-invalid');
                field.classList.add('is-valid');
            }
        });

        return { valid: isValid, errors };
    }
};

