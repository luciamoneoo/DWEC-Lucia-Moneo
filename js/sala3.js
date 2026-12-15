// Importamos la clase del otro archivo
// Importación nombrada: trae PuertaSeguridad desde el módulo puerta.js, en la misma carpeta.
import { PuertaSeguridad } from "./puerta.js";

// Creamos un objeto de la clase PuertaSeguridad
// new crea una instancia y ejecuta el constructor con nombre y código.
let puertaFinal = new PuertaSeguridad("Puerta de salida", "1986");

// Función para mostrar la pista
// Función que se ejecuta al pulsar el botón de pista.
function mostrarPista() {
    // Busca el párrafo y sustituye su texto por la pista.
    document.getElementById("mensaje").textContent =
        // Se llama a la clase porque obtenerPista es static.
        PuertaSeguridad.obtenerPista();
}

// Conectamos el botón con la función
// addEventListener escucha el clic. Se pasa mostrarPista sin () para ejecutarla después.
document.getElementById("botonPista").addEventListener("click", mostrarPista);

// Función para comprobar el código de seguridad
function comprobar() {

    // Recogemos el código introducido por el jugador
    // Lee el texto introducido por el jugador.
    let respuesta = document.getElementById("respuesta").value;

    // Bloque donde intentamos comprobar el código y abrir la puerta.
    try {

        // Comprobamos si el código es incorrecto
        // ! invierte el booleano: si comprobarCodigo devuelve false, entramos en el if.
        if (!puertaFinal.comprobarCodigo(respuesta)) {
            // Lanza un error y salta directamente al catch; no continúa abriendo la puerta.
            throw new Error("Código incorrecto. Inténtalo otra vez.");
        }

        // Llamamos al método heredado de la clase Puerta
        // Método heredado de Puerta: cambia cerrada a false.
        puertaFinal.abrir();

        alert("¡Puerta desbloqueada!");

        // Pasamos a la pantalla de victoria
        // Carga victoria.html después de acertar.
        window.location.href = "victoria.html";

    // Captura el objeto Error lanzado dentro del try.
    } catch (error) {

        // Mostramos el mensaje del error
        // message contiene el texto que pasamos a new Error.
        alert(error.message);
    }
}

// Conectamos el botón de abrir con la función comprobar
// Conecta el clic del botón Abrir con comprobar, sin ejecutarla todavía.
document.getElementById("botonAbrir").addEventListener("click", comprobar);
