/**
 * Componente Modal Reutilizable
 * Crea y gestiona modales dinámicamente
 */

const Modal = {
    /**
     * Crea un nuevo modal
     * @param {Object} options - Opciones del modal
     * @param {string} options.id - ID único del modal
     * @param {string} options.title - Título del modal
     * @param {string} options.body - Contenido del modal (HTML)
     * @param {Array} options.buttons - Array de botones {text, class, onClick}
     * @param {boolean} options.large - Si es true, usa modal-lg
     * @returns {HTMLElement} Elemento del modal
     */
    create(options) {
        const {
            id = `modal-${Date.now()}`,
            title = '',
            body = '',
            buttons = [],
            large = false
        } = options;

        // Crear estructura del modal
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.id = id;
        modal.setAttribute('tabindex', '-1');
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-labelledby', `${id}Label`);
        modal.setAttribute('aria-hidden', 'true');

        const modalDialog = document.createElement('div');
        modalDialog.className = `modal-dialog ${large ? 'modal-lg' : ''}`;
        modalDialog.setAttribute('role', 'document');

        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';

        // Header
        const modalHeader = document.createElement('div');
        modalHeader.className = 'modal-header';
        
        const modalTitle = document.createElement('h5');
        modalTitle.className = 'modal-title';
        modalTitle.id = `${id}Label`;
        modalTitle.textContent = title;

        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'btn-close';
        closeButton.setAttribute('data-bs-dismiss', 'modal');
        closeButton.setAttribute('aria-label', 'Close');

        modalHeader.appendChild(modalTitle);
        modalHeader.appendChild(closeButton);

        // Body
        const modalBody = document.createElement('div');
        modalBody.className = 'modal-body';
        modalBody.innerHTML = body;

        // Footer
        const modalFooter = document.createElement('div');
        modalFooter.className = 'modal-footer';

        buttons.forEach(button => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `btn ${button.class || 'btn-secondary'}`;
            btn.textContent = button.text;
            
            if (button.onClick) {
                btn.addEventListener('click', button.onClick);
            }
            
            if (button.dismiss) {
                btn.setAttribute('data-bs-dismiss', 'modal');
            }

            modalFooter.appendChild(btn);
        });

        // Ensamblar
        modalContent.appendChild(modalHeader);
        modalContent.appendChild(modalBody);
        if (buttons.length > 0) {
            modalContent.appendChild(modalFooter);
        }
        modalDialog.appendChild(modalContent);
        modal.appendChild(modalDialog);

        // Agregar al body
        document.body.appendChild(modal);

        return modal;
    },

    /**
     * Muestra un modal existente
     * @param {string} id - ID del modal
     */
    show(id) {
        const modalElement = document.getElementById(id);
        if (modalElement) {
            // Usar Bootstrap 5 modal
            let modal = bootstrap.Modal.getInstance(modalElement);
            if (!modal) {
                modal = new bootstrap.Modal(modalElement);
            }
            modal.show();
        }
    },

    /**
     * Oculta un modal existente
     * @param {string} id - ID del modal
     */
    hide(id) {
        const modalElement = document.getElementById(id);
        if (modalElement) {
            const modal = bootstrap.Modal.getInstance(modalElement);
            if (modal) {
                modal.hide();
            } else {
                // Si no hay instancia, crear una y ocultar
                const newModal = new bootstrap.Modal(modalElement);
                newModal.hide();
            }
        }
    },

    /**
     * Actualiza el contenido del body del modal
     * @param {string} id - ID del modal
     * @param {string} content - Nuevo contenido HTML
     */
    setContent(id, content) {
        const modalBody = document.querySelector(`#${id} .modal-body`);
        if (modalBody) {
            modalBody.innerHTML = content;
        }
    },

    /**
     * Actualiza el título del modal
     * @param {string} id - ID del modal
     * @param {string} title - Nuevo título
     */
    setTitle(id, title) {
        const modalTitle = document.querySelector(`#${id} .modal-title`);
        if (modalTitle) {
            modalTitle.textContent = title;
        }
    },

    /**
     * Elimina un modal del DOM
     * @param {string} id - ID del modal
     */
    remove(id) {
        const modalElement = document.getElementById(id);
        if (modalElement) {
            modalElement.remove();
        }
    }
};

