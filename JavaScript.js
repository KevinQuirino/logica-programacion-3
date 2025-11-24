function esNumeroValido(valor) {
    const numero = Number(valor);
    return !isNaN(numero) && Number.isInteger(numero) && numero >= 0;
}

function obtenerFactorial(n) {
    if (n === 0 || n === 1) return 1;
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

function calcularFactorial() {
    const entrada = document.getElementById('numeroInput').value;
    const resultadoDiv = document.getElementById('resultado');

    if (!esNumeroValido(entrada)) {
        resultadoDiv.textContent = 'Error: Ingresa un número entero positivo válido.';
        return;
    }

    const numero = Number(entrada);
    const factorial = obtenerFactorial(numero);
    resultadoDiv.textContent = `✅ El factorial de ${numero} es: ${factorial}`;
    console.log(`Factorial de ${numero}: ${factorial}`);
}



