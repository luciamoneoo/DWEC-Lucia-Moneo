// Objeto que contiene los datos del ordenador
let ordenador = {  //creamos objeto ordenador con toda la info para la 1º sala
    nombre: "Ordenador principal",
    bloqueado: true,
    contraseña: "1985",

    datos: { //objeto anidado
        propietario: "Doctor Martin",
        año: 1985
    },

    // Método que devuelve una pista usando los datos del objeto
    obtenerPista() {  
        return "La contraseña es el año de creación: " + this.datos.año;
    }
};

// Función para mostrar la pista en la página
//fuera del objeto --> funcion independiente que se encarga de mostrar la pista en el HTML.
function mostrarPista() {
    document.getElementById("mensaje").textContent =
        ordenador.obtenerPista();
}