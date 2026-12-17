// Ejercicio: Tuplas
//
// Objetivo: Practicar la sintaxis de tuplas en TypeScript.
//
// 1. Declará una tupla `par` que represente un par coordenado [number, number],
//    inicializada con [0, 0].
// 2. Asigná a `par` el valor [10, 5] y verificá que TypeScript permite
//    el acceso por índice: `par[0]` es number y `par[1]` es number.
// 3. Intentá asignar a `par` un valor de tres elementos, p. ej. [1, 2, 3].
//    Observá el error en tiempo de compilación.
// 4. Definí una función `destacarCoordenadas([x, y]: [number, number])` que
//    reciba la tupla y retorne la cadena `Coordenadas: x=X, y=Y`.
// 5. Llamá a la función con `par` y mostrá el resultado.
//
// Escribí un comentario final indicando si TypeScript dejó asignar la tupla
// de tres elementos y por qué las tuplas tienen longitud fija conocida en
// tiempo de compilación.

export type Coordenada = [number, number]

export let par: Coordenada = [0, 0]
par = [10, 5]

export function destacarCoordenadas([x, y]: Coordenada): string {
  return `Coordenadas: x=${x}, y=${y}`
}

export function ejercicioTuplas() {
  return {
    par,
    x: par[0],
    y: par[1],
    texto: destacarCoordenadas(par),
  }
}

// @ts-expect-error: una tupla [number, number] tiene longitud fija de 2.
export const tripleInvalida: Coordenada = [1, 2, 3]

// Conclusión: no, TypeScript no dejó asignar tres elementos. La tupla
// declara su forma exacta en compilación: cantidad de elementos y tipo de
// cada posición. Por eso `par[0]` y `par[1]` se conocen como `number`, a
// diferencia de un array común `number[]`, donde cualquier índice es válido.
