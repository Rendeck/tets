document.addEventListener('DOMContentLoaded', () => {
    // Array de IDs de las 10 secciones (añade el resto de tus páginas aquí)
    const SECCIONES = [
        'seccion-1', 'seccion-2', 'seccion-3', 'seccion-4', 'seccion-5', 
        'seccion-6', 'seccion-7', 'seccion-8', 'seccion-9', 'seccion-10'
    ];
    let seccionActualIndex = 0;
    
    const form = document.getElementById('quiz-form');
    
    /**
     * Valida los campos requeridos en la sección actual usando la API de validación de HTML5.
     * @param {HTMLElement} currentSection - La sección actual del cuestionario.
     * @returns {boolean} - true si todos los campos requeridos son válidos, false en caso contrario.
     */
    function validarSeccion(currentSection) {
        let esValido = true;
        
        // Selecciona todos los campos (inputs, textareas, selects) dentro de la sección
        const campos = currentSection.querySelectorAll('input, textarea, select');

        campos.forEach(campo => {
            const errorDiv = campo.closest('.campo') ? campo.closest('.campo').querySelector('.error-message') : 
                             campo.parentElement.querySelector('.error-message');
            
            // Usamos la API de validación de HTML5
            if (!campo.checkValidity()) {
                esValido = false;
                
                // Limpiar y mostrar mensaje de error
                if (errorDiv) {
                    // Mensajes básicos para required
                    if (campo.validity.valueMissing) {
                        errorDiv.textContent = 'Este campo es obligatorio.';
                    } else if (campo.validity.typeMismatch) {
                        errorDiv.textContent = 'El valor introducido no tiene el formato correcto (e.g., email).';
                    } else {
                        errorDiv.textContent = 'Dato inválido.';
                    }
                }
            } else {
                // Si es válido, limpia el mensaje de error
                if (errorDiv) {
                    errorDiv.textContent = '';
                }
            }
        });
        
        return esValido;
    }
    
    /**
     * Navega a la sección anterior o siguiente.
     * @param {number} direccion - 1 para Siguiente, -1 para Anterior.
     */
    function navegar(direccion) {
        const seccionActual = document.getElementById(SECCIONES[seccionActualIndex]);

        if (direccion === 1) { // Botón Siguiente
            if (!validarSeccion(seccionActual)) {
                alert('Por favor, completa los campos obligatorios o corrígelos antes de avanzar.');
                return; // Detiene el avance si la validación falla
            }
        }
        
        // Ocultar la sección actual
        seccionActual.style.display = 'none';
        
        // Calcular el nuevo índice (asegurando que no se salga de los límites)
        seccionActualIndex = Math.max(0, Math.min(SECCIONES.length - 1, seccionActualIndex + direccion));
        
        // Mostrar la nueva sección
        document.getElementById(SECCIONES[seccionActualIndex]).style.display = 'block';
    }

    // Event listeners para los botones de navegación
    document.querySelectorAll('.btn-siguiente').forEach(button => {
        button.addEventListener('click', () => navegar(1));
    });

    document.querySelectorAll('.btn-anterior').forEach(button => {
        button.addEventListener('click', () => navegar(-1));
    });
    
    // Función para el envío final de datos (Requiere Backend)
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        // **IMPORTANTE**: Asegurar que la última página también se valide si tiene campos obligatorios.
        if (!validarSeccion(document.getElementById(SECCIONES[seccionActualIndex]))) {
             alert('Por favor, completa los campos obligatorios en la última página.');
             return;
        }

        const formData = new FormData(form);
        const resultados = {};
        for (let [key, value] of formData.entries()) {
            // Recolectar todas las respuestas
            resultados[key] = value;
        }
        
        // --- LÓGICA DE PUNTUACIÓN (SE HACE EN EL SERVIDOR IDEALMENTE) ---
        // Simulación interna: Aquí iría la lógica para calcular la puntuación de las Páginas 3-9.
        const puntuacion = simularPuntuacion(resultados); 
        resultados.puntuacion_final = puntuacion; 
        
        // --- ENVÍO AL SERVIDOR ---
        enviarAlServidor(resultados);
    });
    
    // Función de simulación de cálculo (Placeholder)
    function simularPuntuacion(respuestas) {
        // **La puntuación nunca se muestra al usuario en el frontend.**
        let score = 0;
        
        // EJEMPLO de lógica de puntuación (aplicable a las páginas de test futuras):
        // if (respuestas.q5 === 'respuesta-correcta') score += 5;
        // if (respuestas.q8 === 'otra-correcta') score += 10;
        
        // Por ahora, solo es un placeholder.
        return score; 
    }

    // **Función para enviar datos (requiere un backend como PHP, Node.js, Python)**
    function enviarAlServidor(data) {
        console.log("Datos del cuestionario y puntuación listos para enviar:", data);
        
        alert(`¡Cuestionario completado y enviado! (Puntuación: ${data.puntuacion_final} - Visible solo para el Admin)`);
        
        // Aquí iría el código real para enviar a tu servidor (ejemplo con fetch):
        /*
        fetch('/api/guardar-cuestionario', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (response.ok) {
                alert('¡Cuestionario completado! Gracias por tus respuestas.');
                // Redirección o limpieza de formulario
            } else {
                 alert('Error al guardar. Inténtalo de nuevo.');
            }
        })
        .catch(error => console.error('Error de red:', error));
        */
    }

});