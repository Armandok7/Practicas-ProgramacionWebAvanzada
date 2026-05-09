function calcularArea() {
    const radio = parseFloat(document.getElementById('radio').value);
    const areaDiv = document.getElementById('area');
    const circunferenciaDiv = document.getElementById('circunferencia');

    if (isNaN(radio) || radio <= 0) {
        areaDiv.textContent = 'Por favor ingresa un radio válido mayor que 0.';
        circunferenciaDiv.textContent = '';
        return;
    }

    const area = Math.PI * radio * radio;
    areaDiv.textContent = `Área: ${area.toFixed(2)} unidades cuadradas.`;
    circunferenciaDiv.textContent = '';
}

function calcularCircunferencia() {
    const radio = parseFloat(document.getElementById('radio').value);
    const areaDiv = document.getElementById('area');
    const circunferenciaDiv = document.getElementById('circunferencia');

    if (isNaN(radio) || radio <= 0) {
        circunferenciaDiv.textContent = 'Por favor ingresa un radio válido mayor que 0.';
        areaDiv.textContent = '';
        return;
    }

    const circunferencia = 2 * Math.PI * radio;
    circunferenciaDiv.textContent = `Circunferencia: ${circunferencia.toFixed(2)} unidades.`;
    areaDiv.textContent = '';
}
