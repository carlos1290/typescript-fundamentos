// Ejercicio: El tipo never
//
// Objetivo: Comprender cuándo y por qué se usa `never` y cómo se diferencia
// de `void` y `any`.
//
// 1. Escribí una función `error(mensaje: string): never` que lance un error
//    y nunca retorne. Usá `throw new Error(mensaje)`.
// 2. Escribí una función `fallo(): never` que tenga un `switch` sobre un
//    tipo discriminado que no cubra todos los casos (usa `// @ts-never-detect`)
//    y lanza un error en el `default`.
// 3. Comprobá que el tipo de retorno `never` impida que la función se use
//    donde se espere un valor normal (ej. no podés asignarla a una variable
//    de tipo `string` ni usarla en `if (x nunca)`).
// 4. Compará: `function foo(): void` vs `function bar(): never`.
//    Escribí 2 líneas explicando la diferencia principal.
//
// Escribí un comentario final resumiendo el caso de uso principal de `never`.
