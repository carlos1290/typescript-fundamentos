// Ejercicio: Function Types
//
// Objetivo: Practicar la declaración de tipos de funciones, firmas de llamada
// y tipos de retorno.
//
// 1. Declara una variable `sumar` con tipo `function(nombre: string, apellido: string): number` y asignale una función flecha que sume la longitud de ambos nombres.
// 2. Declara una variable `dividir` con tipo `(a: number, b: number) => number` y asignale una función que retorne `a / b` (maneja el caso b === 0 lanzando un error).
// 3. Escribí una función `ejecutar(f: (n: number) => string, valor: number)` que llame a `f(valor)` y retorne el resultado.
// 4. Llamá a `ejecutar` pasando `sumar` convertida a tipo compatible y el valor `5`; después,llamá pasando `dividir` con `10` y `2`.
// 5. Intentá pasar una función con firma distinta y observá el error en tiempo de compilación.
//
// Escribí un comentario final explicando la diferencia entre declarar una función
// con `function` vs el tipo de flecha `=>`, y cuándo conviene usar cada sintaxis
// para los parámetros y el retorno.
