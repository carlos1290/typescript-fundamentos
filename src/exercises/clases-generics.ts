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

export class Repositorio<T> {
  private items: T[] = []

  agregar(item: T): void {
    this.items.push(item)
  }

  obtener(): T | null {
    // Sin restricción (sin `extends ...`): la clase no opera sobre `T`,
    // solo lo guarda y lo devuelve. Por eso no hace falta acotar el genérico.
    return this.items.length > 0 ? this.items[this.items.length - 1] : null
  }
}

export function ejercicioClasesGenerics() {
  const numeros = new Repositorio<number>()
  for (const n of [1, 5, 10]) {
    numeros.agregar(n)
  }

  const palabras = new Repositorio<string>()
  for (const p of ['hola', 'mundo']) {
    palabras.agregar(p)
  }

  const vacio = new Repositorio<number>()

  return {
    ultimoNumero: numeros.obtener(),
    ultimaPalabra: palabras.obtener(),
    vacio: vacio.obtener(),
  }
}

// Conclusión: el genérico deja que una sola clase sirva para muchos tipos
// conservando la seguridad (no hace falta castear al recuperar). El retorno
// es `T | null` y no `T` porque un repositorio vacío no tiene "último
// elemento": obligar a devolver un `T` ahí sería mentirle al compilador.
