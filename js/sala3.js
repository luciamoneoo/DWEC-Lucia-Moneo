// Importamos la clase del otro archivo
import { PuertaSeguridad } from "./puerta.js";

// Creamos un objeto de la clase PuertaSeguridad
let puertaFinal = new PuertaSeguridad("Puerta de salida", "1986");

// Función para mostrar la pista
function mostrarPista() {
    document.getElementById("mensaje").textContent =
        PuertaSeguridad.obtenerPista();
}

// Conectamos el botón con la función
document.getElementById("botonPista").addEventListener("click", mostrarPista);