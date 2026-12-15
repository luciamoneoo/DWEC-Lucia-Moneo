# Escape room — 89 posibles modificaciones resueltas

Guía de práctica para el examen UT4. Cada ejercicio es independiente: vuelve al original antes de probar otro, salvo dependencias expresas. Usa Live Server/Live Preview y F12 para ver la consola. No pegues todos los bloques juntos. Los comentarios que indican ubicación no son instrucciones para pegar literalmente. Usa esta guía durante el examen solo si el profesor permite materiales.

## Verificación técnica

Se aplicaron las 89 variantes por separado sobre copias del ZIP original, incluyendo las dependencias indicadas. Las 89 superaron la ejecución en Node.js 22 con DOM y navegación simulados: mostrar pista, rechazar 0000 y aceptar el código correcto de cada sala hasta victoria. Se comprobaron también varios accesores y métodos de clase mediante aserciones. El navegador del entorno bloqueó la navegación de prueba; no se verificó la interacción HTML real ni cada salida de consola individualmente.

## Fuentes y prioridades

Base: ZIP DWEC-Lucia-Moneo(2), Examen práctico Unidad 4 (2).pdf, Ejercicios Unidad 4.pdf (1–11), ejemplos ZIP del profesor y transcripción facilitada. Las propuestas son simulaciones, no preguntas confirmadas. PRIORIDAD identifica los temas mencionados en el audio. Ejercicios 1–3: objetos y clonación; 4–6: arrays; 7–8: colecciones y desestructuración; 9–11: clases, mixins y módulos.

Código original: sala 1 = 1985; sala 2 = 2357; sala 3 = 1986. Si cambias la regla, actualiza la pista/instrucción correspondiente.

## Índice


**js/sala1.js**

- [1. Clonar objeto con función y datos anidados (PRIORIDAD)](#ejercicio-1)
- [2. Clonar con spread y objeto anidado (PRIORIDAD)](#ejercicio-2)
- [3. structuredClone sin funciones (PRIORIDAD)](#ejercicio-3)
- [4. Demostrar copia superficial](#ejercicio-4)
- [5. Demostrar error de structuredClone](#ejercicio-5)
- [6. Clonar con JSON y recuperar método](#ejercicio-6)
- [7. Clonar todos los campos objeto de primer nivel](#ejercicio-7)
- [8. Desestructurar propiedades en una línea (PRIORIDAD)](#ejercicio-8)
- [9. Desestructurar objeto anidado (PRIORIDAD)](#ejercicio-9)
- [10. Renombrar al desestructurar](#ejercicio-10)
- [11. Desestructurar con valor por defecto](#ejercicio-11)
- [12. Rest: separar contraseña del resto](#ejercicio-12)
- [13. Recorrer propiedades y anidadas sin funciones](#ejercicio-13)
- [14. Método con this, parámetro y validación](#ejercicio-14)
- [15. Acceso opcional y valor por defecto](#ejercicio-15)
- [16. Extraer claves, valores y pares](#ejercicio-16)
- [17. Convertir objeto a Map y volver](#ejercicio-17)
- [18. Añadir contador de intentos](#ejercicio-18)
- [19. Cambiar contraseña y pista juntas](#ejercicio-19)
- [20. Comprobar propiedad y eliminar otra](#ejercicio-20)
- [21. Mostrar pista usando la copia](#ejercicio-21)
- [22. Convertir sala 1 en módulo (PRIORIDAD)](#ejercicio-22)

**sala1.html**

- [23. HTML para módulo (PRIORIDAD)](#ejercicio-23)
- [24. Ocultar caracteres de contraseña](#ejercicio-24)
- [25. Añadir salida independiente](#ejercicio-25)

**js/sala2.js**

- [26. Map a array de pares y volver a Map (PRIORIDAD)](#ejercicio-26)
- [27. Filtrar Map y reconstruirlo (PRIORIDAD)](#ejercicio-27)
- [28. Transformar valores de Map y reconstruir (PRIORIDAD)](#ejercicio-28)
- [29. Map a array de claves](#ejercicio-29)
- [30. Map a array de objetos](#ejercicio-30)
- [31. Array de objetos a Map](#ejercicio-31)
- [32. Set a array con Array.from (PRIORIDAD)](#ejercicio-32)
- [33. Filtrar Set y volver a Set (PRIORIDAD)](#ejercicio-33)
- [34. Transformar Set y volver a Set](#ejercicio-34)
- [35. Desestructurar array en una línea (PRIORIDAD)](#ejercicio-35)
- [36. Desestructurar primer par de Map](#ejercicio-36)
- [37. Desestructurar saltando posiciones](#ejercicio-37)
- [38. Desestructurar con rest](#ejercicio-38)
- [39. Recorrer Map con for of y desestructuración](#ejercicio-39)
- [40. Map y filter encadenados](#ejercicio-40)
- [41. Filter con función normal](#ejercicio-41)
- [42. Filtrar rango válido de dígitos](#ejercicio-42)
- [43. Orden descendente](#ejercicio-43)
- [44. Código de longitud variable](#ejercicio-44)
- [45. Añadir pista al Map](#ejercicio-45)
- [46. Eliminar pista del Map](#ejercicio-46)
- [47. Consultar Map con get y has](#ejercicio-47)
- [48. Añadir y eliminar elementos de Set](#ejercicio-48)
- [49. Combinar arrays con spread](#ejercicio-49)
- [50. Rest en función y spread al llamar](#ejercicio-50)
- [51. Reemplazar elemento con splice](#ejercicio-51)
- [52. Copiar segmento con slice](#ejercicio-52)
- [53. Concatenar arrays](#ejercicio-53)
- [54. Buscar con find e índice con findIndex](#ejercicio-54)
- [55. Comprobar includes e indexOf](#ejercicio-55)
- [56. Sumar y calcular promedio con reduce](#ejercicio-56)
- [57. Convertir texto en array con split](#ejercicio-57)
- [58. WeakMap y WeakSet con objetos](#ejercicio-58)
- [59. Convertir sala 2 en módulo (PRIORIDAD)](#ejercicio-59)

**sala2.html**

- [60. HTML para módulo (PRIORIDAD)](#ejercicio-60)
- [61. Mostrar instrucciones de orden descendente](#ejercicio-61)

**js/puerta.js**

- [62. Getter y setter reales para código privado (PRIORIDAD)](#ejercicio-62)
- [63. Getter de estado sin recursión (PRIORIDAD)](#ejercicio-63)
- [64. Convertir cerrada en campo privado con getter y setter (PRIORIDAD)](#ejercicio-64)
- [65. Getter y setter con métodos normales](#ejercicio-65)
- [66. Validar setter lanzando excepción](#ejercicio-66)
- [67. Contador estático de puertas (PRIORIDAD)](#ejercicio-67)
- [68. Añadir método cerrar](#ejercicio-68)
- [69. Sobrescribir método abrir](#ejercicio-69)
- [70. Método mostrarInfo y sobrescritura](#ejercicio-70)
- [71. Método privado de validación](#ejercicio-71)
- [72. Cambiar static a método de instancia](#ejercicio-72)
- [73. Añadir mixin como ejercicio 10](#ejercicio-73)
- [74. Export default de clase hija](#ejercicio-74)
- [75. Separar padre e hija en dos módulos](#ejercicio-75)

**js/sala3.js**

- [76. Comprobar instanceof](#ejercicio-76)
- [77. Validar campo vacío con throw](#ejercicio-77)
- [78. Validar cuatro dígitos](#ejercicio-78)
- [79. Mostrar excepción en HTML](#ejercicio-79)
- [80. Añadir finally](#ejercicio-80)
- [81. Cambiar código final](#ejercicio-81)
- [82. Cambiar código mediante setter (PRIORIDAD)](#ejercicio-82)
- [83. Comprobar al pulsar Enter](#ejercicio-83)
- [84. Crear segunda instancia](#ejercicio-84)
- [85. Importar con alias](#ejercicio-85)

**sala3.html**

- [86. Añadir botón de recarga](#ejercicio-86)
- [87. Añadir botón de estado](#ejercicio-87)

**index.html y victoria.html**

- [88. Reiniciar juego mediante JavaScript](#ejercicio-88)
- [89. Añadir botón para comenzar](#ejercicio-89)

## js/sala1.js

### Ejercicio 1

**Posible enunciado:** Clonar objeto con función y datos anidados (PRIORIDAD)

**Dónde:** Sustituye la declaración de copiaOrdenador.

```javascript
let copiaOrdenador = Object.assign({}, ordenador); // Copia también la referencia al método
copiaOrdenador.datos = structuredClone(ordenador.datos); // Independiza los datos
console.log(copiaOrdenador.obtenerPista());
```

**Comprobación:** Conserva el método y los datos independientes; la función se comparte, no se duplica su código.

### Ejercicio 2

**Posible enunciado:** Clonar con spread y objeto anidado (PRIORIDAD)

**Dónde:** Sustituye la declaración de copiaOrdenador.

```javascript
let copiaOrdenador = {...ordenador, datos: {...ordenador.datos}}; // Copia ambos niveles
```

**Comprobación:** Suficiente para la estructura actual; si hay más niveles, no es una copia profunda general.

### Ejercicio 3

**Posible enunciado:** structuredClone sin funciones (PRIORIDAD)

**Dónde:** Sustituye la declaración de copiaOrdenador.

```javascript
let {obtenerPista, ...datosSinFuncion} = ordenador; // Separa el método
let copiaOrdenador = structuredClone(datosSinFuncion); // Clona los datos
copiaOrdenador.obtenerPista = obtenerPista; // Recupera el método
```

**Comprobación:** La copia conserva el método y sus datos independientes.

### Ejercicio 4

**Posible enunciado:** Demostrar copia superficial

**Dónde:** Después de crear copiaOrdenador; prueba temporal.

```javascript
copiaOrdenador.datos.año = 2000; // El objeto anidado se comparte
console.log(ordenador.datos.año);
```

**Comprobación:** 2000. Restaura el código después.

### Ejercicio 5

**Posible enunciado:** Demostrar error de structuredClone

**Dónde:** Después del objeto ordenador.

```javascript
try {
    structuredClone(ordenador); // Contiene una función
} catch (error) {
    console.log(error.name);
}
```

**Comprobación:** DataCloneError; no sustituye la copia original.

### Ejercicio 6

**Posible enunciado:** Clonar con JSON y recuperar método

**Dónde:** Sustituye la declaración de copiaOrdenador.

```javascript
let copiaOrdenador = JSON.parse(JSON.stringify(ordenador)); // Solo datos JSON
copiaOrdenador.obtenerPista = ordenador.obtenerPista; // Recupera función
```

**Comprobación:** Funciona con estos datos; JSON pierde funciones y otros tipos especiales.

### Ejercicio 7

**Posible enunciado:** Clonar todos los campos objeto de primer nivel

**Dónde:** Sustituye la declaración de copiaOrdenador.

```javascript
let copiaOrdenador = Object.assign({}, ordenador);
for (let clave in copiaOrdenador) {
    if (copiaOrdenador[clave] !== null && typeof copiaOrdenador[clave] === "object") {
        copiaOrdenador[clave] = structuredClone(ordenador[clave]); // Clona cada objeto de datos
    }
}
```

**Comprobación:** Adaptación del ejercicio 3; presupone que los objetos anidados no contienen funciones.

### Ejercicio 8

**Posible enunciado:** Desestructurar propiedades en una línea (PRIORIDAD)

**Dónde:** Después de crear ordenador.

```javascript
let {nombre, bloqueado, contraseña} = ordenador; // Extrae tres propiedades
console.log(nombre, bloqueado, contraseña);
```

**Comprobación:** Ordenador principal, true, 1985 (texto).

### Ejercicio 9

**Posible enunciado:** Desestructurar objeto anidado (PRIORIDAD)

**Dónde:** Después de crear ordenador.

```javascript
let {datos: {propietario, año}} = ordenador; // Entra en datos
console.log(propietario, año);
```

**Comprobación:** Doctor Martin, 1985.

### Ejercicio 10

**Posible enunciado:** Renombrar al desestructurar

**Dónde:** Después de crear ordenador.

```javascript
let {nombre: nombreEquipo, contraseña: clave} = ordenador;
console.log(nombreEquipo, clave);
```

**Comprobación:** Extrae valores con nombres de variable distintos.

### Ejercicio 11

**Posible enunciado:** Desestructurar con valor por defecto

**Dónde:** Después de crear ordenador.

```javascript
let {tecnico = "Desconocido"} = ordenador; // Si falta la propiedad
console.log(tecnico);
```

**Comprobación:** Desconocido.

### Ejercicio 12

**Posible enunciado:** Rest: separar contraseña del resto

**Dónde:** Después de crear ordenador.

```javascript
let {contraseña, ...resto} = ordenador; // Agrupa propiedades restantes
console.log(resto);
```

**Comprobación:** resto no contiene contraseña; es copia superficial.

### Ejercicio 13

**Posible enunciado:** Recorrer propiedades y anidadas sin funciones

**Dónde:** Después de crear ordenador.

```javascript
function mostrarObjeto(obj) {
    let texto = "";
    for (let clave in obj) {
        if (typeof obj[clave] === "function") continue; // Omite métodos
        if (obj[clave] !== null && typeof obj[clave] === "object") {
            for (let subclave in obj[clave]) texto += subclave + ": " + obj[clave][subclave] + " | ";
        } else if (clave !== "contraseña") texto += clave + ": " + obj[clave] + " | ";
    }
    document.getElementById("mensaje").textContent = texto;
}
mostrarObjeto(ordenador);
```

**Comprobación:** Muestra datos en pantalla sin revelar contraseña ni método (adaptación ejercicio 1).

### Ejercicio 14

**Posible enunciado:** Método con this, parámetro y validación

**Dónde:** Dentro de ordenador, añade coma tras obtenerPista y este método.

```javascript
cambiarAño(n) {
    if (this.datos?.año !== undefined && Number.isInteger(n)) {
        this.datos.año = n; // Actualiza año
        this.contraseña = String(n); // Mantiene coherencia
    }
}
```

**Comprobación:** Prueba ordenador.cambiarAño(2000) antes de clonar; contraseña y pista pasan a 2000.

### Ejercicio 15

**Posible enunciado:** Acceso opcional y valor por defecto

**Dónde:** Después del objeto.

```javascript
let tecnico = ordenador.datos?.tecnico ?? "Sin técnico";
console.log(tecnico);
```

**Comprobación:** Sin técnico; no falla si datos no existe.

### Ejercicio 16

**Posible enunciado:** Extraer claves, valores y pares

**Dónde:** Después del objeto.

```javascript
console.log(Object.keys(ordenador)); // Nombres
console.log(Object.values(ordenador)); // Valores
console.log(Object.entries(ordenador)); // Pares
```

**Comprobación:** Tres arrays distintos.

### Ejercicio 17

**Posible enunciado:** Convertir objeto a Map y volver

**Dónde:** Después del objeto.

```javascript
let mapa = new Map(Object.entries(ordenador));
let objeto = Object.fromEntries(mapa);
console.log(objeto.nombre);
```

**Comprobación:** Ordenador principal; no clona datos anidados.

### Ejercicio 18

**Posible enunciado:** Añadir contador de intentos

**Dónde:** Antes de comprobar, declara contador; dentro del else añade incremento.

```javascript
let intentos = 0; // Fuera de comprobar
// Dentro del else existente:
intentos++;
alert("Intentos fallidos: " + intentos);
```

**Comprobación:** Aumenta en cada fallo.

### Ejercicio 19

**Posible enunciado:** Cambiar contraseña y pista juntas

**Dónde:** Después del objeto y antes de la copia.

```javascript
ordenador.datos.año = 2001;
ordenador.contraseña = String(ordenador.datos.año);
```

**Comprobación:** 2001 abre sala 2.

### Ejercicio 20

**Posible enunciado:** Comprobar propiedad y eliminar otra

**Dónde:** Después del objeto.

```javascript
console.log("bloqueado" in ordenador); // true
delete ordenador.datos.propietario; // Elimina solo propietario
```

**Comprobación:** El método de pista sigue funcionando.

### Ejercicio 21

**Posible enunciado:** Mostrar pista usando la copia

**Dónde:** Dentro de mostrarPista, sustituye ordenador.obtenerPista().

```javascript
copiaOrdenador.obtenerPista(); // Usa this de la copia
```

**Comprobación:** Para pegar, sustituye solo la expresión a la derecha de textContent =, sin duplicar punto y coma.

### Ejercicio 22

**Posible enunciado:** Convertir sala 1 en módulo (PRIORIDAD)

**Dónde:** Crea js/ordenador.js con el objeto completo original, precedido de export; quítalo de sala1.js.

```javascript
// js/ordenador.js: cambia la primera línea del objeto original a:
export let ordenador = { /* conserva aquí TODAS las propiedades originales */ };
// js/sala1.js: primera línea
import { ordenador } from "./ordenador.js";
// Al final de sala1.js:
document.getElementById("botonPista").addEventListener("click", mostrarPista);
document.getElementById("botonAbrir").addEventListener("click", comprobar);
```

**Comprobación:** Obligatorio aplicar también el ejercicio 23 de sala1.html titulado HTML para módulo. No dejes el comentario como cuerpo del objeto: mueve el objeto real completo.


## sala1.html

### Ejercicio 23

**Posible enunciado:** HTML para módulo (PRIORIDAD)

**Dónde:** Sustituye ambos botones y script originales; conserva input y párrafo.

```html
<button id="botonPista">Ver pista</button>
<button id="botonAbrir">Desbloquear ordenador</button>
<script type="module" src="js/sala1.js"></script>
```

**Comprobación:** Usa con el ejercicio de módulo de sala1.js; onclick no ve funciones locales de un módulo.

### Ejercicio 24

**Posible enunciado:** Ocultar caracteres de contraseña

**Dónde:** Sustituye el input.

```html
<input type="password" id="respuesta" placeholder="Contraseña">
```

**Comprobación:** El valor sigue siendo texto.

### Ejercicio 25

**Posible enunciado:** Añadir salida independiente

**Dónde:** Después de p id mensaje.

```html
<p id="estado"></p>
<!-- En comprobar(), dentro del else: document.getElementById("estado").textContent = "Incorrecto"; -->
```

**Comprobación:** Añade la instrucción JS indicada al else para mostrar estado.


## js/sala2.js

### Ejercicio 26

**Posible enunciado:** Map a array de pares y volver a Map (PRIORIDAD)

**Dónde:** Después del último pistas.set.

```javascript
let pares = Array.from(pistas); // Cada elemento es [clave, valor]
let nuevoMap = new Map(pares);
console.log(nuevoMap);
```

**Comprobación:** Conserva las seis entradas.

### Ejercicio 27

**Posible enunciado:** Filtrar Map y reconstruirlo (PRIORIDAD)

**Dónde:** Después del último pistas.set, antes de numeros.

```javascript
let pares = Array.from(pistas.entries());
let filtrados = pares.filter(([lugar, numero]) => numero <= 9);
pistas = new Map(filtrados); // Reconstruye con pares
```

**Comprobación:** Elimina papel; código 2357.

### Ejercicio 28

**Posible enunciado:** Transformar valores de Map y reconstruir (PRIORIDAD)

**Dónde:** Después del último pistas.set.

```javascript
let transformados = Array.from(pistas).map(([lugar, numero]) => [lugar, numero * 2]);
let mapaDoble = new Map(transformados);
console.log(mapaDoble);
```

**Comprobación:** mesa vale 4; el original no cambia.

### Ejercicio 29

**Posible enunciado:** Map a array de claves

**Dónde:** Después del último pistas.set.

```javascript
let lugares = Array.from(pistas.keys());
console.log(lugares);
```

**Comprobación:** cajon, mesa, armario, ordenador, papel, estanteria.

### Ejercicio 30

**Posible enunciado:** Map a array de objetos

**Dónde:** Después del último pistas.set.

```javascript
let objetos = Array.from(pistas).map(([lugar, numero]) => ({lugar, numero}));
console.log(objetos);
```

**Comprobación:** Cada entrada se convierte en objeto, como ejercicio 8.

### Ejercicio 31

**Posible enunciado:** Array de objetos a Map

**Dónde:** Después del último pistas.set.

```javascript
let objetos = Array.from(pistas, ([lugar, numero]) => ({lugar, numero}));
let nuevoMap = new Map(objetos.map(({lugar, numero}) => [lugar, numero]));
console.log(nuevoMap);
```

**Comprobación:** Recupera los seis pares.

### Ejercicio 32

**Posible enunciado:** Set a array con Array.from (PRIORIDAD)

**Dónde:** Sustituye let ordenados; conserva spread en otra operación si sigue siendo requisito.

```javascript
let ordenados = Array.from(sinRepetidos);
let copiaOrdenados = [...ordenados]; // Demuestra spread
```

**Comprobación:** Código 2357.

### Ejercicio 33

**Posible enunciado:** Filtrar Set y volver a Set (PRIORIDAD)

**Dónde:** Después de crear sinRepetidos.

```javascript
let pares = Array.from(sinRepetidos).filter(n => n % 2 === 0);
let setPares = new Set(pares);
console.log(setPares);
```

**Comprobación:** Set con 2; no cambia el juego.

### Ejercicio 34

**Posible enunciado:** Transformar Set y volver a Set

**Dónde:** Después de crear sinRepetidos.

```javascript
let setDobles = new Set(Array.from(sinRepetidos).map(n => n * 2));
console.log(setDobles);
```

**Comprobación:** 14, 4, 10, 6.

### Ejercicio 35

**Posible enunciado:** Desestructurar array en una línea (PRIORIDAD)

**Dónde:** Después de sort; sustituye desestructuración original y usa los mismos nombres.

```javascript
let [primero, segundo, tercero, cuarto] = ordenados; // Posiciones 0 a 3
```

**Comprobación:** 2, 3, 5, 7.

### Ejercicio 36

**Posible enunciado:** Desestructurar primer par de Map

**Dónde:** Después del último pistas.set.

```javascript
let [[lugar, numero]] = Array.from(pistas);
console.log(lugar, numero);
```

**Comprobación:** cajon, 7.

### Ejercicio 37

**Posible enunciado:** Desestructurar saltando posiciones

**Dónde:** Después de sort.

```javascript
let [menor, , terceroValor] = ordenados;
console.log(menor, terceroValor);
```

**Comprobación:** 2, 5.

### Ejercicio 38

**Posible enunciado:** Desestructurar con rest

**Dónde:** Después de sort.

```javascript
let [menor, ...resto] = ordenados;
console.log(menor, resto);
```

**Comprobación:** 2 y [3,5,7].

### Ejercicio 39

**Posible enunciado:** Recorrer Map con for of y desestructuración

**Dónde:** Dentro de mostrarPistas, sustituye su contenido.

```javascript
let texto = "";
for (let [lugar, numero] of pistas.entries()) {
    texto += lugar + ": " + numero + " | ";
}
document.getElementById("mensaje").textContent = texto;
```

**Comprobación:** Muestra lugar y número de cada pista.

### Ejercicio 40

**Posible enunciado:** Map y filter encadenados

**Dónde:** Después de numeros.

```javascript
let doblesValidos = numeros.filter(n => n <= 9).map(n => n * 2);
console.log(doblesValidos);
```

**Comprobación:** [14,4,10,4,6].

### Ejercicio 41

**Posible enunciado:** Filter con función normal

**Dónde:** Sustituye declaración validos.

```javascript
let validos = numeros.filter(function(numero) {
    return numero <= 9; // true conserva elemento
});
```

**Comprobación:** Código 2357.

### Ejercicio 42

**Posible enunciado:** Filtrar rango válido de dígitos

**Dónde:** Sustituye declaración validos.

```javascript
let validos = numeros.filter(n => Number.isInteger(n) && n >= 0 && n <= 9);
```

**Comprobación:** Descarta negativos y decimales además de mayores de 9.

### Ejercicio 43

**Posible enunciado:** Orden descendente

**Dónde:** Sustituye sort y cambia instrucción en sala2.html a mayor a menor.

```javascript
ordenados.sort((a, b) => b - a);
```

**Comprobación:** Código 7532.

### Ejercicio 44

**Posible enunciado:** Código de longitud variable

**Dónde:** Sustituye declaración codigo; conserva desestructuración original si es requisito.

```javascript
let codigo = ordenados.join(""); // Une todos los dígitos
```

**Comprobación:** 2357; permite añadir más pistas válidas.

### Ejercicio 45

**Posible enunciado:** Añadir pista al Map

**Dónde:** Antes de numeros. Aplica también el ejercicio 44 (sustituye la declaración de codigo por let codigo = ordenados.join("")) para usar todas las pistas.

```javascript
pistas.set("caja", 4);
```

**Comprobación:** Con join de todos: 23457.

### Ejercicio 46

**Posible enunciado:** Eliminar pista del Map

**Dónde:** Antes de numeros. Aplica también el ejercicio 44 para que el código tenga tres dígitos.

```javascript
pistas.delete("armario");
```

**Comprobación:** Con join de todos: 237.

### Ejercicio 47

**Posible enunciado:** Consultar Map con get y has

**Dónde:** Después del último pistas.set.

```javascript
console.log(pistas.has("mesa"));
console.log(pistas.get("mesa"));
```

**Comprobación:** true y 2.

### Ejercicio 48

**Posible enunciado:** Añadir y eliminar elementos de Set

**Dónde:** Después de crear sinRepetidos, como prueba sobre copia.

```javascript
let prueba = new Set(sinRepetidos);
prueba.add(4);
prueba.delete(7);
console.log(prueba.has(4), prueba.size);
```

**Comprobación:** true, 4.

### Ejercicio 49

**Posible enunciado:** Combinar arrays con spread

**Dónde:** Después de numeros.

```javascript
let combinados = [...numeros, ...[4, 8]];
console.log(combinados);
```

**Comprobación:** Añade 4 y 8 sin modificar numeros.

### Ejercicio 50

**Posible enunciado:** Rest en función y spread al llamar

**Dónde:** Después de numeros.

```javascript
function mostrarNumeros(...valores) {
    for (let n of valores) console.log(n);
}
mostrarNumeros(...numeros);
```

**Comprobación:** Imprime los seis números; ejercicio 6.

### Ejercicio 51

**Posible enunciado:** Reemplazar elemento con splice

**Dónde:** Después de numeros, prueba sobre copia.

```javascript
let prueba = [...numeros];
prueba.splice(1, 1, 8);
console.log(prueba);
```

**Comprobación:** [7,8,5,2,15,3].

### Ejercicio 52

**Posible enunciado:** Copiar segmento con slice

**Dónde:** Después de numeros.

```javascript
let segmento = numeros.slice(1, 3);
console.log(segmento);
```

**Comprobación:** [2,5]; índice final excluido.

### Ejercicio 53

**Posible enunciado:** Concatenar arrays

**Dónde:** Después de numeros.

```javascript
let ampliado = numeros.concat([4,8]);
console.log(ampliado);
```

**Comprobación:** [7,2,5,2,15,3,4,8].

### Ejercicio 54

**Posible enunciado:** Buscar con find e índice con findIndex

**Dónde:** Después de numeros.

```javascript
console.log(numeros.find(n => n > 9));
console.log(numeros.findIndex(n => n > 9));
```

**Comprobación:** 15 e índice 4.

### Ejercicio 55

**Posible enunciado:** Comprobar includes e indexOf

**Dónde:** Después de numeros.

```javascript
console.log(numeros.includes(5));
console.log(numeros.indexOf(2));
```

**Comprobación:** true y 1.

### Ejercicio 56

**Posible enunciado:** Sumar y calcular promedio con reduce

**Dónde:** Después de numeros.

```javascript
let suma = numeros.reduce((total, n) => total + n, 0);
console.log(suma, suma / numeros.length);
```

**Comprobación:** 34 y 5.666...

### Ejercicio 57

**Posible enunciado:** Convertir texto en array con split

**Dónde:** Después de numeros.

```javascript
let texto = "7,2,5,2,15,3";
let lista = texto.split(",").map(Number);
console.log(Array.isArray(lista), lista);
```

**Comprobación:** true y array de números.

### Ejercicio 58

**Posible enunciado:** WeakMap y WeakSet con objetos

**Dónde:** Después del último pistas.set; demostración independiente.

```javascript
let pista = {lugar: "mesa"};
let privado = new WeakMap([[pista, 2]]);
let vistas = new WeakSet([pista]);
console.log(privado.get(pista), vistas.has(pista));
```

**Comprobación:** 2 y true; no se usan números como claves de WeakMap.

### Ejercicio 59

**Posible enunciado:** Convertir sala 2 en módulo (PRIORIDAD)

**Dónde:** Mueve declaración Map y seis set a js/pistas.js, exportando pistas; elimina esas líneas de sala2.js.

```javascript
// js/pistas.js: primera línea del bloque trasladado
export let pistas = new Map();
// Conserva debajo los seis pistas.set originales.
// js/sala2.js: primera línea
import { pistas } from "./pistas.js";
// Al final de sala2.js:
document.getElementById("botonPista").addEventListener("click", mostrarPistas);
document.getElementById("botonAbrir").addEventListener("click", comprobar);
```

**Comprobación:** Aplica también el ejercicio 60 (HTML para módulo de sala2.html). No reasignes la variable importada.


## sala2.html

### Ejercicio 60

**Posible enunciado:** HTML para módulo (PRIORIDAD)

**Dónde:** Sustituye ambos botones y script; conserva input y párrafo.

```html
<button id="botonPista">Ver pistas</button>
<button id="botonAbrir">Desbloquear puerta</button>
<script type="module" src="js/sala2.js"></script>
```

**Comprobación:** Usa junto al ejercicio de módulo de sala2.js.

### Ejercicio 61

**Posible enunciado:** Mostrar instrucciones de orden descendente

**Dónde:** Sustituye párrafo de instrucciones.

```html
<p>Elimina los números mayores que 9, los repetidos y ordena de mayor a menor.</p>
```

**Comprobación:** Aplica también sort descendente en JS.


## js/puerta.js

### Ejercicio 62

**Posible enunciado:** Getter y setter reales para código privado (PRIORIDAD)

**Dónde:** Dentro de PuertaSeguridad, después del constructor.

```javascript
get codigo() {
    return this.#codigo; // Lee campo privado
}
set codigo(valor) {
    if (typeof valor === "string" && /^\d{4}$/.test(valor)) this.#codigo = valor;
}
```

**Comprobación:** Desde sala3.js: puertaFinal.codigo = "1990"; console.log(puertaFinal.codigo); actualiza pista si cambias código.

### Ejercicio 63

**Posible enunciado:** Getter de estado sin recursión (PRIORIDAD)

**Dónde:** Dentro de Puerta, después de abrir.

```javascript
get estado() {
    return this.cerrada ? "Cerrada" : "Abierta";
}
```

**Comprobación:** Desde sala3.js: console.log(puertaFinal.estado); sin paréntesis.

### Ejercicio 64

**Posible enunciado:** Convertir cerrada en campo privado con getter y setter (PRIORIDAD)

**Dónde:** Dentro de Puerta añade campo y accesores; conserva constructor y abrir.

```javascript
 #cerrada;
get cerrada() { return this.#cerrada; }
set cerrada(valor) {
    if (typeof valor === "boolean") this.#cerrada = valor;
}
```

**Comprobación:** Las asignaciones originales this.cerrada pasan por setter; evita this.cerrada dentro del propio setter.

### Ejercicio 65

**Posible enunciado:** Getter y setter con métodos normales

**Dónde:** Dentro de PuertaSeguridad.

```javascript
getCodigo() { return this.#codigo; }
setCodigo(valor) {
    if (typeof valor === "string") this.#codigo = valor;
}
```

**Comprobación:** Se invocan con paréntesis, a diferencia de get/set.

### Ejercicio 66

**Posible enunciado:** Validar setter lanzando excepción

**Dónde:** Dentro de PuertaSeguridad.

```javascript
set codigo(valor) {
    if (typeof valor !== "string" || !/^\d{4}$/.test(valor)) {
        throw new Error("Código de cuatro dígitos obligatorio");
    }
    this.#codigo = valor;
}
```

**Comprobación:** Prueba en sala3.js dentro de try/catch: puertaFinal.codigo = "abc"; lanza error.

### Ejercicio 67

**Posible enunciado:** Contador estático de puertas (PRIORIDAD)

**Dónde:** En Puerta, añade campo estático y método; añade incremento al constructor.

```javascript
// Dentro de Puerta, fuera del constructor:
static totalPuertas = 0;
static mostrarTotal() { return Puerta.totalPuertas; }
// Dentro del constructor, al final:
Puerta.totalPuertas++;
```

**Comprobación:** Importa Puerta en sala3.js y consulta Puerta.mostrarTotal(); inicialmente 1.

### Ejercicio 68

**Posible enunciado:** Añadir método cerrar

**Dónde:** Dentro de Puerta.

```javascript
cerrar() {
    this.cerrada = true;
}
```

**Comprobación:** puertaFinal.cerrar() vuelve a cerrar el objeto.

### Ejercicio 69

**Posible enunciado:** Sobrescribir método abrir

**Dónde:** Dentro de PuertaSeguridad.

```javascript
abrir() {
    super.abrir(); // Ejecuta el método padre
    console.log("Puerta de seguridad abierta");
}
```

**Comprobación:** Conserva el cambio de estado y añade mensaje.

### Ejercicio 70

**Posible enunciado:** Método mostrarInfo y sobrescritura

**Dónde:** Dentro de Puerta y PuertaSeguridad respectivamente.

```javascript
// Dentro de Puerta:
mostrarInfo() { return this.nombre; }
// Dentro de PuertaSeguridad:
mostrarInfo() { return super.mostrarInfo() + " (seguridad)"; }
```

**Comprobación:** puertaFinal.mostrarInfo() devuelve Puerta de salida (seguridad).

### Ejercicio 71

**Posible enunciado:** Método privado de validación

**Dónde:** Dentro de PuertaSeguridad; sustituye comprobarCodigo y añade método privado.

```javascript
 #esCorrecto(respuesta) { return respuesta === this.#codigo; }
comprobarCodigo(respuesta) { return this.#esCorrecto(respuesta); }
```

**Comprobación:** Mismo comportamiento; método privado no accesible fuera.

### Ejercicio 72

**Posible enunciado:** Cambiar static a método de instancia

**Dónde:** Dentro de PuertaSeguridad, elimina static de obtenerPista.

```javascript
obtenerPista() {
    return "El código es el año siguiente a 1985.";
}
```

**Comprobación:** En sala3.js cambia PuertaSeguridad.obtenerPista() por puertaFinal.obtenerPista(); conserva algún otro static si el enunciado lo exige.

### Ejercicio 73

**Posible enunciado:** Añadir mixin como ejercicio 10

**Dónde:** Al final de puerta.js, fuera de las clases.

```javascript
let mixinEstado = {
    mostrarEstado() { return this.cerrada ? "Cerrada" : "Abierta"; }
};
Object.assign(PuertaSeguridad.prototype, mixinEstado);
```

**Comprobación:** puertaFinal.mostrarEstado() devuelve Cerrada inicialmente.

### Ejercicio 74

**Posible enunciado:** Export default de clase hija

**Dónde:** Sustituye solo cabecera de PuertaSeguridad.

```javascript
export default class PuertaSeguridad extends Puerta {
    // Conserva TODO el cuerpo original de la clase.
}
```

**Comprobación:** En sala3.js sustituye import por import PuertaSeguridad from "./puerta.js"; sin llaves.

### Ejercicio 75

**Posible enunciado:** Separar padre e hija en dos módulos

**Dónde:** Crea js/puertaBase.js y mueve allí clase Puerta completa con export; en puerta.js deja hija e importa padre.

```javascript
// Primera línea de puerta.js:
import { Puerta } from "./puertaBase.js";
// Debajo conserva export class PuertaSeguridad extends Puerta y todo su cuerpo.
```

**Comprobación:** sala3.js conserva su import original.


## js/sala3.js

### Ejercicio 76

**Posible enunciado:** Comprobar instanceof

**Dónde:** Amplía import original y añade prueba después de new.

```javascript
// Sustituye import original:
import { Puerta, PuertaSeguridad } from "./puerta.js";
// Después de crear puertaFinal:
console.log(puertaFinal instanceof Puerta, puertaFinal instanceof PuertaSeguridad);
```

**Comprobación:** true, true.

### Ejercicio 77

**Posible enunciado:** Validar campo vacío con throw

**Dónde:** Dentro de try, antes del if existente.

```javascript
if (respuesta.trim() === "") {
    throw new Error("Introduce un código");
}
```

**Comprobación:** catch muestra el mensaje.

### Ejercicio 78

**Posible enunciado:** Validar cuatro dígitos

**Dónde:** Dentro de try, antes del if existente.

```javascript
if (!/^\d{4}$/.test(respuesta)) {
    throw new Error("Introduce cuatro dígitos");
}
```

**Comprobación:** Rechaza letras y longitudes incorrectas.

### Ejercicio 79

**Posible enunciado:** Mostrar excepción en HTML

**Dónde:** Sustituye alert(error.message) del catch.

```javascript
document.getElementById("mensaje").textContent = error.message;
```

**Comprobación:** Error aparece en el párrafo.

### Ejercicio 80

**Posible enunciado:** Añadir finally

**Dónde:** Después de cerrar catch, antes de cerrar comprobar.

```javascript
finally {
    console.log("Comprobación terminada");
}
```

**Comprobación:** Se ejecuta tanto si acierta como si falla.

### Ejercicio 81

**Posible enunciado:** Cambiar código final

**Dónde:** Sustituye creación de puertaFinal.

```javascript
let puertaFinal = new PuertaSeguridad("Puerta de salida", "1990");
```

**Comprobación:** Cambia también return de obtenerPista en puerta.js a "1985 más 5".

### Ejercicio 82

**Posible enunciado:** Cambiar código mediante setter (PRIORIDAD)

**Dónde:** Después de new; requiere el getter/setter codigo del ejercicio 62 de puerta.js.

```javascript
puertaFinal.codigo = "1990"; // Llama al setter
console.log(puertaFinal.codigo); // Llama al getter
```

**Comprobación:** 1990; actualiza pista en puerta.js.

### Ejercicio 83

**Posible enunciado:** Comprobar al pulsar Enter

**Dónde:** Al final del archivo.

```javascript
document.getElementById("respuesta").addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") comprobar();
});
```

**Comprobación:** Enter ejecuta comprobar.

### Ejercicio 84

**Posible enunciado:** Crear segunda instancia

**Dónde:** Después de puertaFinal.

```javascript
let puertaExtra = new PuertaSeguridad("Auxiliar", "1234");
console.log(puertaExtra.comprobarCodigo("1234"));
```

**Comprobación:** true; puertaFinal conserva su propio código.

### Ejercicio 85

**Posible enunciado:** Importar con alias

**Dónde:** Sustituye import y las dos referencias a la clase en sala3.js.

```javascript
import { PuertaSeguridad as PuertaFinal } from "./puerta.js";
// En new usa PuertaFinal; en mostrarPista usa PuertaFinal.obtenerPista().
```

**Comprobación:** Misma clase con otro nombre local.


## sala3.html

### Ejercicio 86

**Posible enunciado:** Añadir botón de recarga

**Dónde:** Antes del script.

```html
<button onclick="window.location.reload()">Reiniciar sala</button>
```

**Comprobación:** Recarga y reinicia el estado de la sala.

### Ejercicio 87

**Posible enunciado:** Añadir botón de estado

**Dónde:** Antes del script.

```html
<button id="botonEstado">Consultar estado</button>
<p id="estado"></p>
```

**Comprobación:** En sala3.js al final añade document.getElementById("botonEstado").addEventListener("click", () => { document.getElementById("estado").textContent = puertaFinal.cerrada ? "Cerrada" : "Abierta"; });


## index.html y victoria.html

### Ejercicio 88

**Posible enunciado:** Reiniciar juego mediante JavaScript

**Dónde:** En victoria.html sustituye enlace Volver a jugar.

```html
<button onclick="window.location.href = 'index.html'">Volver a jugar</button>
```

**Comprobación:** Regresa al inicio.

### Ejercicio 89

**Posible enunciado:** Añadir botón para comenzar

**Dónde:** En index.html sustituye enlace Comenzar juego.

```html
<button onclick="window.location.href = 'sala1.html'">Comenzar juego</button>
```

**Comprobación:** Abre sala 1.
