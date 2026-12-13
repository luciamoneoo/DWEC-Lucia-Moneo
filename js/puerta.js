// Clase que representa una puerta
export class Puerta {

    // Constructor que inicializa las propiedades
    constructor(nombre) {
        this.nombre = nombre;
        this.cerrada = true;
    }

    // Método para abrir la puerta
    abrir() {
        this.cerrada = false;
    }
}

// Clase hija que hereda de Puerta
export class PuertaSeguridad extends Puerta {

    // Propiedad privada
    #codigo;

    constructor(nombre, codigo) {

        // Llamamos al constructor de la clase padre
        super(nombre);

        // Guardamos el código de seguridad
        this.#codigo = codigo;
    }

    // Método para comprobar el código
    comprobarCodigo(respuesta) {
        return respuesta === this.#codigo;
    }

    // Método estático que devuelve una pista
    static obtenerPista() {
        return "El código es el año siguiente a 1985.";
    }
}