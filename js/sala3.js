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

// Función para comprobar el código de seguridad
function comprobar() {

    // Recogemos el código introducido por el jugador
    let respuesta = document.getElementById("respuesta").value;

    try {

        // Comprobamos si el código es incorrecto
        if (!puertaFinal.comprobarCodigo(respuesta)) {
            throw new Error("Código incorrecto. Inténtalo otra vez.");
        }

        // Llamamos al método heredado de la clase Puerta
        puertaFinal.abrir();

        alert("¡Puerta desbloqueada!");

        // Pasamos a la pantalla de victoria
        window.location.href = "victoria.html";

    } catch (error) {

        // Mostramos el mensaje del error
        alert(error.message);
    }
}

// Conectamos el botón de abrir con la función comprobar
document.getElementById("botonAbrir").addEventListener("click", comprobar);