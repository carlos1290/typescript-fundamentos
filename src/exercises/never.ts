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

export function error(mensaje: string): never {
  throw new Error(mensaje)
}

export type Resultado = 'ok' | 'error-red'

export function fallo(resultado: Resultado): never {
  switch (resultado) {
    case 'ok':
      throw new Error('La operación fue cancelada')
    case 'error-red':
      throw new Error('Falló la conexión')
    default: {
      // Acá el compilador sabe que `resultado` ya no puede ser nada más:
      // si en el futuro se agrega un caso a `Resultado` y se olvida tratarlo
      // acá, esta asignación a `never` deja de compilar.
      const exhaustivo: never = resultado
      throw new Error(`Caso no contemplado: ${String(exhaustivo)}`)
    }
  }
}

export function registrarEvento(): void {
  // Una función `void` sí retorna: simplemente no devuelve un valor útil.
}

export function ejercicioNever() {
  let mensajeError = ''
  try {
    error('esto nunca retorna: siempre lanza')
  } catch (e) {
    mensajeError = e instanceof Error ? e.message : String(e)
  }

  let mensajeFallo = ''
  try {
    fallo('ok')
  } catch (e) {
    mensajeFallo = e instanceof Error ? e.message : String(e)
  }

  return {
    mensajeError,
    mensajeFallo,
    tipoRegistrarEvento: typeof registrarEvento,
  }
}

// Conclusión: `never` es el tipo de lo que no puede terminar normalmente
// (lanza, entra en loop infinito o agota un switch). A diferencia de `void`,
// que sí retorna pero sin valor, una función `never` nunca entrega un
// resultado: por eso sirve para que el compilador detecte ramas inalcanzables
// y casos no contemplados. Matiz sobre el punto 3 del enunciado: como `never`
// es el tipo mínimo, asignarlo a otra variable compila, pero en runtime
// siempre lanza antes de producir valor alguno.
