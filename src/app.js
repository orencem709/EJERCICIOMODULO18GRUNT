// Aplicación principal
(function() {
    'use strict';
    
    var app = {
        init: function() {
            console.log('Aplicación iniciada');
            this.setupEventListeners();
        },
        
        setupEventListeners: function() {
            document.addEventListener('DOMContentLoaded', function() {
                console.log('DOM cargado');
            });
        },
        
        procesarDatos: function(datos) {
            return datos.map(function(item) {
                return {
                    id: item.id,
                    nombre: item.nombre.toUpperCase(),
                    activo: true
                };
            });
        }
    };
    
    // Inicializar aplicación
    app.init();
    
    // Exportar para uso global
    window.MiApp = app;
})();
