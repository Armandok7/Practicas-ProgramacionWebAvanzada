let artistas = [
    "Bad Bunny",
    "Michael Jackson",
    "The Beatles",
    "Queen",
    "Justin Bieber"
];

let datos = [
    [6, 6, 1994],
    [10, 13, 1958],
    [13, 8, 1960],
    [15, 0, 1970],
    [8, 2, 1994]
];

function mostrarDatos() {
    let tabla = document.getElementById("tablaDatos");
    tabla.innerHTML = "";

    for (let i = 0; i < artistas.length; i++) {
        tabla.innerHTML += `
            <tr>
                <td>${artistas[i]}</td>
                <td>${datos[i][0]}</td>
                <td>${datos[i][1]}</td>
                <td>${datos[i][2]}</td>
            </tr>
            `;
    }
}