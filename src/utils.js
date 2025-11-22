// Módulo de utilidades
function saludar(nombre) {
    console.log('Hola, ' + nombre + '!');
}

function calcularSuma(a, b) {
    return a + b;
}

function calcularMultiplicacion(a, b) {
    return a * b;
}

// Exportar funciones
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        saludar: saludar,
        calcularSuma: calcularSuma,
        calcularMultiplicacion: calcularMultiplicacion
    };
}
