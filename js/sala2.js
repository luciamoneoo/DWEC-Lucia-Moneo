// Creamos un Map para almacenar las pistas
let pistas = new Map();

pistas.set("cajon", 7);
pistas.set("mesa", 2);
pistas.set("armario", 5);
pistas.set("ordenador", 2);
pistas.set("papel", 15);
pistas.set("estanteria", 3);

// Convertimos los valores del Map en un array
let numeros = Array.from(pistas.values());

// Eliminamos las pistas falsas
let validos = numeros.filter(numero => numero <= 9);

// Creamos un Set para eliminar los repetidos
let sinRepetidos = new Set(validos);

// Convertimos el Set en un array utilizando spread
let ordenados = [...sinRepetidos];

// Ordenamos los números de menor a mayor
ordenados.sort((a, b) => a - b);

// Desestructuramos el array
let [primero, segundo, tercero, cuarto] = ordenados;

// Unimos los números para crear el código secreto
let codigo = [primero, segundo, tercero, cuarto].join("");

// Función para mostrar las pistas en la página
function mostrarPistas() {
    document.getElementById("mensaje").textContent =
        numeros.join(", ");
}

// Función para comprobar el código introducido
function comprobar() {

    let respuesta = document.getElementById("respuesta").value;

    if (respuesta === codigo) {
        alert("¡Código correcto! Has desbloqueado la puerta.");
        window.location.href = "sala3.html";
    } else {
        alert("Código incorrecto. Inténtalo otra vez.");
    }
}