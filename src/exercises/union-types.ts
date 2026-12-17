// Ejercicio: Union Types
//
// Objetivo: Practicar el tipo union (|) y los narrowing de tipos.
//
// 1. Declará una variable `id` con tipo `string | number` y asignale el valor `"123"`.
// 2. Escribí una función `mostrarId(id: string | number)` que imprima el id
//    precedido de "ID: ".
// 3. Dentro de la función, usá tipo narrowing con `typeof` para verificar si `id`
//    es string o number y mostrá un mensaje distinto en cada caso:
//    - Si es string: "El ID es un string: <id>"
//    - Si es number: "El ID es un número: <id>"
// 4. Llamá a la función con `"456"` y luego con `789`.
// 5. Intentá asignar `id = null` sin chequeo y observá el error;
//    luego, intentá con `id | null` y usá `?.` opcional.
//
// Escribí un comentario final explicando la diferencia entre `string | number`
// y `string | null | undefined`, y cuándo conviene usar cada uno.

export type Id = string | number

export function mostrarId(id: Id): string {
  if (typeof id === 'string') {
    return `ID: El ID es un string: ${id}`
  }
  return `ID: El ID es un número: ${id}`
}

export function ejercicioUnionTypes() {
  const id: Id = '456'
  const idNulo: Id | null = null

  // El optional chaining se expresa sobre el tipo declarado, no sobre el
  // valor ya estrechado: por eso va dentro de una función tipada.
  const mostrarOpcional = (valor: Id | null): string =>
    valor?.toString() ?? 'sin id'

  return {
    idString: mostrarId(id),
    idNumero: mostrarId(789),
    idNulo: idNulo ?? 'sin id',
    idOpcional: mostrarOpcional(idNulo),
  }
}

// @ts-expect-error: `null` no es asignable a `string | number`.
export const idNuloInvalido: Id = null

// Conclusión: `string | number` dice "uno de estos dos valores, siempre hay
// uno". Al cambiar a `string | number | null` agregás el caso "no hay valor",
// y el compilador obliga a tratarlo (con `??`, `?.` o un if) antes de usar el
// dato. `undefined` suele reservarse para propiedades opcionales o retornos
// que todavía no llegaron; `null` para "valor deliberadamente vacío".
