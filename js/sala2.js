// Creamos un Map para almacenar las pistas
// Map guarda parejas clave-valor; 
// las claves identifican cada lugar.
let pistas = new Map();

// set añade una pareja o reemplaza el valor si la clave ya existe.
pistas.set("cajon", 7);
// set añade una pareja o reemplaza el valor si la clave ya existe.
pistas.set("mesa", 2);
// set añade una pareja o reemplaza el valor si la clave ya existe.
pistas.set("armario", 5);
// set añade una pareja o reemplaza el valor si la clave ya existe.
pistas.set("ordenador", 2);
// set añade una pareja o reemplaza el valor si la clave ya existe.
pistas.set("papel", 15);
// set añade una pareja o reemplaza el valor si la clave ya existe.
pistas.set("estanteria", 3);

// Convertimos los valores del Map en un array
// values obtiene los valores del Map; 
// Array.from los convierte en array: [7,2,5,2,15,3].
let numeros = Array.from(pistas.values());

// Eliminamos las pistas falsas
// filter recorre el array y conserva los valores que cumplen la condición: [7,2,5,2,3]. 
// numero representa cada elemento.
let validos = numeros.filter(numero => numero <= 9);

// Creamos un Set para eliminar los repetidos
// Set guarda valores únicos: 7,2,5,3. No ordena los valores.
let sinRepetidos = new Set(validos);

// Convertimos el Set en un array utilizando spread
// ... (spread) expande los valores del Set dentro de un array nuevo.
let ordenados = [...sinRepetidos];

// Ordenamos los números de menor a mayor
// sort modifica el array. a-b negativo coloca a antes de b; resultado [2,3,5,7].
ordenados.sort((a, b) => a - b);

// Desestructuramos el array
// Desestructuración: asigna cada posición del array a una variable (2,3,5,7).
let [primero, segundo, tercero, cuarto] = ordenados;

// Unimos los números para crear el código secreto
// join une los elementos como texto sin separador: "2357".
let codigo = [primero, segundo, tercero, cuarto].join("");

// Función para mostrar las pistas en la página
// Se llama desde el onclick del botón Ver pistas.
function mostrarPistas() {
    // Busca el párrafo mensaje y cambia su texto.
    document.getElementById("mensaje").textContent =
        // Une los números originales separados por coma y espacio; incluye pistas falsas.
        numeros.join(", ");
}

// Función para comprobar el código introducido
function comprobar() {

    // value devuelve texto del input respuesta.
    let respuesta = document.getElementById("respuesta").value;

    // Compara dos strings con igualdad estricta.
    if (respuesta === codigo) {
        alert("¡Código correcto! Has desbloqueado la puerta.");
        // Carga la siguiente sala si el código coincide.
        window.location.href = "sala3.html";
    // Si falla, permanece en la sala.
    } else {
        alert("Código incorrecto. Inténtalo otra vez.");
    }
}
