# TypeScript Fundamentos

Repo personal con ejercicios propios para practicar y consolidar los fundamentos del lenguaje TypeScript.

## Qué contiene

Cada carpeta de `src/exercises/` es un ejercicio independiente con:

- Un problema o enunciado en un comentario al inicio del archivo
- Una solución parcial o completa
- Un `test` opcional con `vitest` o `ts-expect-error` para verificar el comportamiento
- Un `README` interno (dentro de la carpeta) que explica la decisión y qué tipo se inferió

## Ejercicios actuales

| Ejercicio | Enfoque |
|-----------|---------|
| `tipos-basicos` | Tipos primitivos, `any`, `unknown`, type assertions |
| `interfaces` | Interfaces vs type aliases, opcionales, readonly |
| `clases-generics` | Classes, herencia, generics básicos |
| `never` | El tipo never y sus casos de uso |
| `tuplas` | Tuplas, acceso por índice, longitud fija, destructuring |
| `union-types` | Union types, narrowing con typeof, string | number |
| `function-types` | Firmas de llamada, funciones de orden superior, `=>` vs `function` |

## Cómo correr

```bash
# Instalar dependencias
npm install

# Type-check
npm run typecheck

# Tests (si los hay)
npm run test:run
```

## Stack

- TypeScript 5.x
- Vitest (para tests de tipo y runtime)
- VS Code recomendado (con extensiones oficials)
