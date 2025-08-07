function obtenerNumeros() {
    const num1 = parseFloat(document.getElementById('numero1').value);
    const num2 = parseFloat(document.getElementById('numero2').value);
    
    // Validamos si los valores son números válidos
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('resultado').textContent = 'Por favor, ingresa números válidos.';
        return null; // Devuelve null si no son números
    }
    
    return { num1, num2 };
}

function mostrarResultado(res) {
    document.getElementById('resultado').textContent = `El resultado es: ${res}`;
}

function sumar() {
    const numeros = obtenerNumeros();
    if (numeros) {
        const resultado = numeros.num1 + numeros.num2;
        mostrarResultado(resultado);
    }
}

function restar() {
    const numeros = obtenerNumeros();
    if (numeros) {
        const resultado = numeros.num1 - numeros.num2;
        mostrarResultado(resultado);
    }
}

function multiplicar() {
    const numeros = obtenerNumeros();
    if (numeros) {
        const resultado = numeros.num1 * numeros.num2;
        mostrarResultado(resultado);
    }
}

function dividir() {
    const numeros = obtenerNumeros();
    if (numeros) {
        // Validamos que no se divida por cero
        if (numeros.num2 === 0) {
            document.getElementById('resultado').textContent = 'No se puede dividir por cero.';
        } else {
            const resultado = numeros.num1 / numeros.num2;
            mostrarResultado(resultado);
        }
    }
}