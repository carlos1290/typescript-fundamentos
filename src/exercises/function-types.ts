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

// Nota de implementación: la sintaxis `function(nombre: string): number` no
// es válida como anotación de tipo en TypeScript. El tipo de una función se
// escribe con flecha, o declarando una interfaz con firma de llamada. Acá se
// usa la forma con flecha, que es la idiomática para variables.
export type SumarNombres = (nombre: string, apellido: string) => number

export const sumar: SumarNombres = (nombre, apellido) =>
  nombre.length + apellido.length

export type Division = (a: number, b: number) => number

export const dividir: Division = (a, b) => {
  if (b === 0) {
    throw new Error('No se puede dividir por cero')
  }
  return a / b
}

export function ejecutar(f: (n: number) => string, valor: number): string {
  return f(valor)
}

export function ejercicioFunctionTypes() {
  // `ejecutar` solo acepta funciones `(n: number) => string`: ni `sumar` ni
  // `dividir` tienen esa firma, así que pasarlas directo no compila (paso 5).
  // La salida es adaptarlas con un wrapper, como hace `adaptada` abajo.
  const adaptada = (n: number): string =>
    `${n} + suma de longitudes = ${n + sumar('Ada', 'Byron')}`

  let mensajeDivisionPorCero = ''
  try {
    dividir(10, 0)
  } catch (e) {
    mensajeDivisionPorCero = e instanceof Error ? e.message : String(e)
  }

  return {
    sumaDeLongitudes: sumar('Ada', 'Byron'),
    division: dividir(10, 2),
    ejecucion: ejecutar((n) => `valor=${n}`, 5),
    adaptada: ejecutar(adaptada, 5),
    mensajeDivisionPorCero,
  }
}

// Conclusión: la palabra clave `function` declara funciones (con hoisting y,
// si hace falta, overloads); el tipo flecha `(a: number) => number` describe
// la *forma* que debe tener cualquier valor-función: qué recibe y qué
// devuelve. Las firmas incompatibles no se convierten solas: el compilador
// las rechaza y toca adaptarlas, que es justo la protección que buscábamos.
