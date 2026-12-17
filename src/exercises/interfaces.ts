// Ejercicio: Interfaces
//
// Objetivo: Practicar la declaración de interfaces, la diferencia con `type`,
// propiedades opcionales y `readonly`.
//
// 1. Declará una interfaz `Usuario` con: `id: number`, `nombre: string`,
// `email?: string` (opcional) y `activo: boolean`.
// 2. Creá una función `saludar(usuario: Usuario)` que imprima `Hola, <nombre>!`.
//
// Extensiones (elegí una):
// - Añadi `rol: 'admin' | 'usuario'` a la interfaz y úsalo en la función.
// - Agregá `readonly id: number` y verificá que no se pueda reasignar.
// - Creá un `type AliasUsuario` idéntico y escribí un par de líneas explicando
//   cuándo preferís interface y cuándo type alias.
//
// Escribí un comentario al final indicando qué decisión tomás entre interface
// y type y por qué.

export interface Usuario {
  readonly id: number
  nombre: string
  email?: string
  activo: boolean
  rol: 'admin' | 'usuario'
}

// Alias idéntico: existe para comparar en el comentario final.
export type AliasUsuario = Usuario

export function saludar(usuario: Usuario): string {
  return `Hola, ${usuario.nombre}! (${usuario.rol})`
}

export function ejercicioInterfaces(): string {
  const usuario: Usuario = {
    id: 1,
    nombre: 'Ada',
    activo: true,
    rol: 'admin',
  }

  // @ts-expect-error: `id` es readonly, no se puede reasignar.
  usuario.id = 2

  const alias: AliasUsuario = usuario
  return saludar(alias)
}

// Conclusión: prefiero `interface` para formas de objetos que pueden crecer
// (se pueden declarar de nuevo y se fusionan, y modelan "contratos"), y
// `type` para uniones, tuplas e intersecciones. En este ejercicio concreto
// ambas formas son intercambiables, salvo por la declaración múltiple.
