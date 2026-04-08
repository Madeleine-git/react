# Arquitectura Final — Sistema de Gestión Universitaria

## Descripción general

El presente documento describe las decisiones arquitectónicas adoptadas
durante el desarrollo del Sistema de Gestión Universitaria, implementado en TypeScript y React. Cada decisión está fundamentada en principios de ingeniería de software orientados a la reducción de errores en tiempo de ejecución, la mantenibilidad del código y la escalabilidad del sistema.

## 1. Genéricos — Componentes y servicios reutilizables

El componente `DataTable<T>` fue diseñado como una solución genérica
capaz de renderizar cualquier tipo de entidad del dominio sin duplicar
código. El parámetro genérico `T` permite al compilador verificar en
tiempo de compilación que las columnas configuradas corresponden
exactamente a las propiedades del tipo de dato proporcionado.

En JavaScript estándar, este tipo de componente operaría sobre datos
implícitamente tipados como `any`, lo que permite pasar propiedades
inexistentes sin ninguna advertencia. TypeScript convierte ese error
silencioso en un fallo de compilación detectado durante el desarrollo.

El mismo principio se aplicó al servicio `obtenerRecurso<T>` del Módulo
2, donde cada respuesta de red retorna un objeto fuertemente tipado
mediante la interfaz `RespuestaAPI<T>`, garantizando consistencia en
toda la capa de acceso a datos.

## 2. Uniones Discriminadas — Modelado de estados válidos

El estado de una matrícula universitaria fue modelado mediante una Unión
Discriminada, patrón que garantiza que cada estado del sistema contiene
únicamente las propiedades que le corresponden:

```typescript
type EstadoMatricula =
  | MatriculaActiva      // contiene 'asignaturas'
  | MatriculaSuspendida  // contiene 'motivo'
  | MatriculaFinalizada; // contiene 'notaMedia'
```

Este enfoque elimina la ambigüedad generada por interfaces con propiedades opcionales, donde propiedades como `motivo` podrían estar
presentes en estados donde carecen de significado. TypeScript impide en
tiempo de compilación el acceso a propiedades que no corresponden al
estado activo del objeto, una categoría de errores que en JavaScript
solo se manifestaría en producción.

## 3. Tipo `never` — Escalabilidad arquitectónica

La función `generarReporte` incorpora el patrón de análisis exhaustivo
mediante el tipo `never` en el bloque `default` del `switch`:

```typescript
default:
  const agotado: never = estado;
  throw new Error(`Estado no manejado: ${JSON.stringify(agotado)}`);
```

Este mecanismo garantiza que cualquier incorporación futura de un nuevo
estado a `EstadoMatricula` obligue al desarrollador a actualizar todas
las funciones que evalúan dicha unión. Si el nuevo estado no es
manejado, el proyecto no compilará. Este patrón protege la integridad
del sistema ante cambios futuros sin depender de convenciones o
documentación informal.

## 4. Tipos de utilidad — Precisión semántica en cada operación

### `Partial<T>`
El estado de edición del componente `DataTable<T>` utiliza `Partial<T>`
para reflejar con precisión la realidad de una operación de edición
parcial: el usuario puede haber modificado solo algunos campos del
objeto. Asumir que todos los campos están presentes durante la edición
sería una fuente frecuente de errores en JavaScript.

### `readonly`
Los identificadores de las entidades `Estudiante` y `Asignatura` fueron
declarados como `readonly`, comunicando de forma explícita e irrefutable
que un identificador no debe modificarse tras la creación del objeto.
TypeScript impide cualquier reasignación accidental en tiempo de
compilación.

### `RespuestaAPI<T>`
La combinación de genéricos e interfaces en `RespuestaAPI<T>` establece
un contrato uniforme para todas las respuestas del servidor,
independientemente del tipo de dato retornado. Esto centraliza el manejo
de respuestas y elimina inconsistencias entre distintos endpoints.

## Comparación con JavaScript estándar

| Característica | JavaScript | TypeScript |
|----------------|------------|------------|
| Genéricos | Errores silenciosos en runtime | Error detectado en compilación |
| Uniones Discriminadas | Acceso a propiedades incorrectas sin advertencia | Imposible por diseño |
| Tipo `never` | Estados nuevos sin manejar pasan desapercibidos | El proyecto no compila |
| `Partial<T>` | Campos asumidos completos sin garantía | Contrato explícito verificado |
| `readonly` | Mutaciones accidentales de identificadores | Prohibido en compilación |

## Conclusión

El uso sistemático de genéricos, Uniones Discriminadas, el tipo `never`
y los tipos de utilidad ha permitido construir un sistema donde la mayor parte de los errores posibles son detectados durante el desarrollo y no en producción. Cada decisión de diseño adoptada en este proyecto responde a un principio fundamental de ingeniería de software: hacer que los estados inválidos sean imposibles de representar, en lugar de simplemente improbables.