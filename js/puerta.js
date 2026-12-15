// Clase que representa una puerta
// export permite importar esta clase desde otro archivo
// Una clase es un molde para crear objetos
export class Puerta {

    // Constructor que inicializa las propiedades
    // Se ejecuta automáticamente al crear una puerta con new. nombre es el parámetro recibido.
    constructor(nombre) {
        // this representa la instancia concreta; guarda el parámetro en su propiedad nombre.
        this.nombre = nombre;
        // Cada puerta empieza cerrada.
        this.cerrada = true;
    }

    // Método para abrir la puerta
    // Método de instancia: se llama desde un objeto concreto.
    abrir() {
        // Cambia el estado de esa puerta, no el de todas las puertas.
        this.cerrada = false;
    }
}

// Clase hija que hereda de Puerta
// extends hereda propiedades y métodos de Puerta, incluido abrir().
export class PuertaSeguridad extends Puerta {

    // Propiedad privada
    // El prefijo # hace que solo se pueda acceder al campo desde dentro de esta clase.
    #codigo;

    // Recibe dos argumentos al crear una puerta de seguridad.
    constructor(nombre, codigo) {

        // Llamamos al constructor de la clase padre
        // Ejecuta el constructor padre antes de usar this; crea nombre y cerrada.
        super(nombre);

        // Guardamos el código de seguridad
        // Guarda el código recibido en el campo privado de esta instancia.
        this.#codigo = codigo;
    }

    // Método para comprobar el código
    // Recibe el texto del jugador y devuelve true o false.
    comprobarCodigo(respuesta) {
        // Compara con el campo privado sin exponerlo al exterior.
        return respuesta === this.#codigo;
    }

    // Método estático que devuelve una pista
    // static pertenece a la clase, no a una instancia: PuertaSeguridad.obtenerPista().
    static obtenerPista() {
        // Devuelve un texto fijo; no consulta el campo privado.
        return "El código es el año siguiente a 1985.";
    }
}
