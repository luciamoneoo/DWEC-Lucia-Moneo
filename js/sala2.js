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

// Función para mostrar las pistas en la página
function mostrarPistas() {
    document.getElementById("mensaje").textContent =
        numeros.join(", ");
}