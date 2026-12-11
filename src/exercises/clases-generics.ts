// Ejercicio: Clases y Generics
//
// Objetivo: Practicar la sintaxis de clases y el uso de generics.
//
// 1. Declará una clase genérica `Repositorio<T>` con:
//    - Una propiedad privada `items: T[]`.
//    - Un método `agregar(item: T): void` que empuje el ítem.
//    - Un método `obtener(): T | null` que retorne el último elemento
//      o null si el array está vacío.
// 2. Instanciá `Repositorio<number>` y agregá los números 1, 5, 10.
//    Llamá a `obtener()` y guardá el resultado.
// 3. Instanciá `Repositorio<string>` y agregá "hola", "mundo".
//    Llamá a `obtener()` y registrá el resultado.
// 4. Probá sin tipar el parámetro <T> y observá el error; luego, añadí la
//    restricción adecuada.
//
// Escribí un comentario al final explicando el patrón que usaste y por qué
// el tipo de retorno de `obtener()` es `T | null` y no solo `T`.
