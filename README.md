# TypeScript Fundamentos

Repo personal con siete ejercicios de TypeScript **resueltos**: cada archivo
trae el enunciado original como comentario y la solución implementada debajo,
con una función `ejercicio*()` que devuelve el resultado para poder verlo en
vivo en la demo.

🌐 **Demo en vivo:** <https://carlos1290.github.io/typescript-fundamentos/>
(ejecuta las siete funciones en el navegador y muestra lo que devuelven)

## Ejercicios

| Archivo | Conceptos | Función demo |
| --- | --- | --- |
| `src/exercises/tipos-basicos.ts` | Primitivos, inferencia, `unknown` vs `any`, aserciones | `ejercicioTiposBasicos()` |
| `src/exercises/interfaces.ts` | `interface` vs `type`, opcionales, `readonly`, unions de rol | `ejercicioInterfaces()` |
| `src/exercises/clases-generics.ts` | Clase genérica `Repositorio<T>`, `T \| null` | `ejercicioClasesGenerics()` |
| `src/exercises/never.ts` | `never` vs `void`, switch exhaustivo con chequeo en `never` | `ejercicioNever()` |
| `src/exercises/tuplas.ts` | Tuplas de longitud fija, acceso por índice tipado | `ejercicioTuplas()` |
| `src/exercises/union-types.ts` | Uniones `string \| number`, narrowing con `typeof`, `null` y `?.` | `ejercicioUnionTypes()` |
| `src/exercises/function-types.ts` | Firmas de función como tipo, adaptación de firmas incompatibles | `ejercicioFunctionTypes()` |

Los errores deliberados de los enunciados quedan marcados con
`@ts-expect-error` (reasignar un `readonly`, tupla de 3 elementos, `null` en
una unión): si el compilador deja de ver ese error, el `@ts-expect-error`
sobra y `tsc` lo señala. Este repo usa `strict: true` en `tsconfig.json`.

## Estructura

```
index.html                  # Página de la demo
vite.config.js              # base '/typescript-fundamentos/' para Pages
src/
├── main.ts                 # Renderiza la demo: corre las 7 funciones y muestra el resultado
├── demo.css
├── index.ts                # Barrel: reexporta los siete ejercicios
└── exercises/              # Enunciado (comentario) + solución exportada
```

## Desarrollo local

Requiere Node ≥ 24 (ver `.nvmrc` y `engines`).

```
npm ci
npm run typecheck   # tsc --noEmit sobre todo src/
npm run test:run    # Vitest (hoy sin archivos de test: --passWithNoTests)
npm run dev         # http://localhost:5173/typescript-fundamentos/
npm run build       # typecheck + vite build a dist/
npm run preview
```

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml` con Node 24:
`npm ci`, typecheck, tests, build y publicación del artefacto en GitHub
Pages. La demo no tiene dependencias de runtime: solo Vite como dev server
y TypeScript en compilación.

## Objetivos a futuro

- [#2 Escribir tests de los ejercicios](https://github.com/carlos1290/typescript-fundamentos/issues/2)
