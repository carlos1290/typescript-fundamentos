// Ejercicio: Tipos básicos
//
// Objetivo: Practicar la declaración de tipos primitivos, la inferencia,
// `any`, `unknown` y assertions de tipo.
//
// 1. Declará tres variables: `edad` (number), `nombre` (string) y `activo` (boolean).
// 2. Sumá 1 a `edad` y guardá el resultado en `edadMasUno`.
// 3. Creá una variable `desconocido` de tipo `unknown` y asigná el resultado de
//    `typeof nombre` a ella.
// 4. Intentá pasar `desconocido` directamente a una función que espere `string`:
//    observá el error y luego corregí usando type assertion (`as string`).
// 5. Declará una variable `cualquiera` con tipo `any` y usála en operaciones
//    sin tipado (intentá PURPOSELY una operación incorrecta y después,
//    en un segundo commit, corregila).
// 6. Escribí un comentario al final del archivo explicando qué aprendiste
//    o en qué te fijaste al pasar de `unknown` a `string`.

export const nombre: string = 'Ada'
export const edad: number = 29
export const activo: boolean = true

export const edadMasUno: number = edad + 1

export const desconocido: unknown = typeof nombre

// Esto NO compila (error buscado a propósito en el enunciado):
// const saludoIncorrecto: string = desconocido
// `unknown` no es asignable a `string` sin comprobar o afirmar el tipo antes.
export const nombreConfirmado: string = desconocido as string

export const cualquiera: any = '123'
// Con `any` el chequeo de tipos queda desactivado: esto compila aunque la
// operación no tenga sentido para todos los valores posibles de `cualquiera`.
export const cualquieraComoNumero: number = Number(cualquiera) + 1

export function ejercicioTiposBasicos() {
  return {
    nombre,
    edad,
    activo,
    edadMasUno,
    tipoDeDesconocido: typeof desconocido,
    valorAfirmado: nombreConfirmado,
    saludo: `Hola, ${nombre}`,
    cualquieraComoNumero,
  }
}

// Conclusión: `unknown` es el tipo seguro para valores que todavía no
// conocemos, porque obliga a comprobar o afirmar antes de usarlos como otro
// tipo. `any` hace lo contrario: apaga el typechecker y los errores pasan a
// runtime. La aserción `as string` es una promesa al compilador: si la
// promesa es falsa, el error explota en ejecución, no en compilación.
