import { ejercicioClasesGenerics } from './exercises/clases-generics'
import { ejercicioFunctionTypes } from './exercises/function-types'
import { ejercicioInterfaces } from './exercises/interfaces'
import { ejercicioNever } from './exercises/never'
import { ejercicioTiposBasicos } from './exercises/tipos-basicos'
import { ejercicioTuplas } from './exercises/tuplas'
import { ejercicioUnionTypes } from './exercises/union-types'
import './demo.css'

interface Demo {
  titulo: string
  archivo: string
  conceptos: string
  resultado: unknown
}

const demos: Demo[] = [
  {
    titulo: 'Tipos básicos',
    archivo: 'src/exercises/tipos-basicos.ts',
    conceptos: 'Primitivos, inferencia, unknown vs any y aserciones de tipo.',
    resultado: ejercicioTiposBasicos(),
  },
  {
    titulo: 'Interfaces',
    archivo: 'src/exercises/interfaces.ts',
    conceptos: 'interface vs type, propiedades opcionales y readonly.',
    resultado: ejercicioInterfaces(),
  },
  {
    titulo: 'Clases y generics',
    archivo: 'src/exercises/clases-generics.ts',
    conceptos: 'Clase genérica Repositorio<T>, sin restricción porque no opera sobre T.',
    resultado: ejercicioClasesGenerics(),
  },
  {
    titulo: 'El tipo never',
    archivo: 'src/exercises/never.ts',
    conceptos: 'Funciones que nunca retornan, switch exhaustivo y diferencia con void.',
    resultado: ejercicioNever(),
  },
  {
    titulo: 'Tuplas',
    archivo: 'src/exercises/tuplas.ts',
    conceptos: 'Longitud fija conocida en compilación y acceso por índice tipado.',
    resultado: ejercicioTuplas(),
  },
  {
    titulo: 'Union types',
    archivo: 'src/exercises/union-types.ts',
    conceptos: 'Uniones con |, narrowing con typeof y el caso null con ??.',
    resultado: ejercicioUnionTypes(),
  },
  {
    titulo: 'Function types',
    archivo: 'src/exercises/function-types.ts',
    conceptos: 'Firmas de función como tipo, adaptación de firmas incompatibles.',
    resultado: ejercicioFunctionTypes(),
  },
]

const contenedor = document.querySelector<HTMLElement>('#resultados')
if (!contenedor) {
  throw new Error('No se encontró el contenedor #resultados')
}

for (const demo of demos) {
  const tarjeta = document.createElement('article')
  tarjeta.className = 'tarjeta'

  const titulo = document.createElement('h2')
  titulo.textContent = demo.titulo

  const archivo = document.createElement('p')
  archivo.className = 'archivo'
  const codigo = document.createElement('code')
  codigo.textContent = demo.archivo
  archivo.append(codigo)

  const conceptos = document.createElement('p')
  conceptos.textContent = demo.conceptos

  const salida = document.createElement('pre')
  salida.textContent = JSON.stringify(demo.resultado, null, 2)

  tarjeta.append(titulo, archivo, conceptos, salida)
  contenedor.append(tarjeta)
}
