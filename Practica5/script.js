let dineroInput = document.getElementById("ingresardinero");
let boton = document.getElementById("calcularCantidad");

boton.addEventListener("click", calcular);


function calcular() {
  let dineroInicial = parseFloat(dineroInput.value);

  let to15 = calcularCompuesto(dineroInicial, 0.15);
  let to13 = calcularCompuesto(dineroInicial, 0.135);
  let to9 = calcularCompuesto(dineroInicial, 0.09);

  document.getElementById("resultado1").innerHTML =
    "Total mensual con 15%: $" + to15.toFixed(2);

  document.getElementById("resultado2").innerHTML =
    "Total mensual con 13.5%: $" + to13.toFixed(2);

  document.getElementById("resultado3").innerHTML =
    "Total mensual con 9%: $" + to9.toFixed(2);
}

function calcularCompuesto(dinero, tasaAnual) {
    let dias = 30;
    let tasaDiaria = tasaAnual / 365;

     for (let i = 0; i < dias; i++) {
      dinero += dinero * tasaDiaria;
  }

    return dinero;
}