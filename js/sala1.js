// Objeto que contiene los datos del ordenador
let ordenador = {
    nombre: "Ordenador principal",
    bloqueado: true,
    contraseña: "1985",

    datos: { // Objeto anidado
        propietario: "Doctor Martin",
        año: 1985
    },

    // Método que devuelve una pista usando los datos del objeto
    obtenerPista() {
        return "La contraseña es el año de creación: " + this.datos.año;
    }
};

// Creamos una copia del objeto ordenador
let copiaOrdenador = Object.assign({}, ordenador);

// Object.assign():
// {}: objeto vacío donde vamos a copiar las propiedades.
// ordenador: objeto original que queremos copiar.
// copiaOrdenador: variable donde guardamos el nuevo objeto.

// Así podemos cambiar el estado del ordenador sin modificar
// la propiedad bloqueado del objeto original.


// Función para mostrar la pista en la página
// Está fuera del objeto porque es una función independiente
// que se encarga de mostrar la pista en el HTML.
function mostrarPista() {
    document.getElementById("mensaje").textContent =
        ordenador.obtenerPista();
}


// Función para comprobar la contraseña
function comprobar() {

    // Obtenemos la respuesta del jugador
    let respuesta = document.getElementById("respuesta").value;

    // Comprobamos si la contraseña es correcta
    if (respuesta === copiaOrdenador.contraseña) {

        // Cambiamos el estado del ordenador clonado
        copiaOrdenador.bloqueado = false;

        alert("¡Ordenador desbloqueado!");

        // Pasamos a la siguiente sala
        window.location.href = "sala2.html";

    } else {
        alert("Contraseña incorrecta. Inténtalo otra vez.");
    }
}