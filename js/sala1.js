// Un objeto agrupa datos mediante pares propiedad: valor. 
// let permite reasignar la variable.
// Objeto que contiene los datos del ordenador
let ordenador = {
    nombre: "Ordenador principal",
    bloqueado: true,
    contraseña: "1985",

    // Objeto dentro de otro objeto: ordenador.datos.año vale 1985.
    // Objeto anidado
    datos: { 
        // Accedemos con ordenador.datos.propietario.
        propietario: "Doctor Martin",
        // Este valor sí es un número, porque no lleva comillas.
        año: 1985
    },

    // Método que devuelve una pista usando los datos del objeto
    // Método: función que pertenece al objeto.
    obtenerPista() {
        // this es el objeto que llama al método. 
        return "La contraseña es el año de creación: " + this.datos.año;
    }
};

// Creamos una copia del objeto ordenador para poder cambiar su estado
// de bloqueado a desbloqueado sin modificar el original.
// Copia superficial: las propiedades simples son independientes, pero datos sigue compartido.
let copiaOrdenador = Object.assign({}, ordenador);

// Object.assign(): para copiar las propiedades de un objeto a otro.
// {}: objeto vacío donde vamos a copiar las propiedades.
// ordenador: objeto original que queremos copiar.

// Función mostrar pista en la página
// Fuera del objeto porque es una función independiente
// que se encarga de mostrar la pista en el HTML.
// Se ejecuta cuando pulsamos el botón Ver pista (onclick del HTML).
function mostrarPista() {
    // Busca el elemento con id mensaje; 
    // textContent sustituye su texto visible.
    // Busca el elemento del HTML donde queremos mostrar la pista.
    document.getElementById("mensaje").textContent =
        // Los paréntesis hacen que se ejecute el método y su resultado se escribe en mensaje.
        ordenador.obtenerPista();
}


// Función para comprobar la contraseña
function comprobar() {

    // Obtenemos la respuesta del jugador
    // value recoge lo escrito en el input con id respuesta como string.
    let respuesta = document.getElementById("respuesta").value;

    // Comprobamos si la contraseña es correcta
    if (respuesta === copiaOrdenador.contraseña) {

        // Cambiamos el estado del ordenador clonado
        // Solo cambia el booleano de la copia; el original sigue bloqueado.
        copiaOrdenador.bloqueado = false;

        // Abre una ventana de aviso que el jugador debe aceptar.
        alert("¡Ordenador desbloqueado!");

        // Pasamos a la siguiente sala
        // Cambia la dirección del navegador para cargar otra página.
        window.location.href = "sala2.html";

    // Se ejecuta únicamente cuando la condición del if es falsa.
    } else {
        // Abre una ventana de aviso que el jugador debe aceptar.
        alert("Contraseña incorrecta. Inténtalo otra vez.");
    }
}