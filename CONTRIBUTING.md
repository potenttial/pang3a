# Cómo alimentar Pang3a · How to contribute

## La base: Curioxoma
Pang3a parte de Curioxoma: la curiosidad sostenida que hace las preguntas correctas para entender, no para juzgar. Cada sistema lleva una sección **Preguntas Curioxoma** con al menos 3 preguntas que lleven de la conducta al sistema. Ver `conceptos/curioxoma.md`.

## Regla de oro
**Los hechos pesan más que las palabras.** Cada rasgo de un sistema debe citar evidencia. Lo que alguien hace (y consta) pesa más que lo que dice.

| Tipo | Qué es | Peso |
|---|---|---|
| **H1** | Hecho verificable: fuente pública, documento, estudio, registro con URL | 1.0 |
| **H2** | Hecho observado con fecha y contexto, sin fuente pública | 0.6 |
| **P** | Palabra: declaración, promesa, autodescripción | 0.25 |
| **I** | Inferencia del observador (debe apoyarse en un hecho) | 0.1 |

- **Índice de hechos** = peso de H1 + H2 ÷ peso total (0 a 1).
- **Solidez de un rasgo:** *sólido* (tiene H1 y peso ≥ 1) · *sostenido* (tiene algún hecho) · *hipótesis* (solo palabras o inferencias).
- Un H1 sin URL no se acepta. Las líneas `[ilustrativo:: sí]` son ejemplos y no cuentan.

## Lectura sin juicio
- La conducta es **síntoma** del sistema, no un fenómeno aislado. Cada conducta se registra con `[sintoma_de:: ]`.
- Juicio funcional, no moral: entender el origen para inhibir o impulsar, no para etiquetar.
- Nada de diagnósticos clínicos.

## Consentimiento (obligatorio para SPH)
| Valor | Cuándo |
|---|---|
| `autoobservacion` | La persona escribe su propio SPH |
| `consentido` | La persona aprobó por escrito que se documente su SPH |
| `figura-publica` | Solo hechos públicos y verificables de su rol público; nada de salud ni vida privada |
| `arquetipo` | Patrón compuesto; no es una persona real |
| `no-aplica` | SPAn, SPC, SPA y SP cuando no describen a una persona |

No se aceptan fichas de personas privadas identificables sin su consentimiento, ni fichas hechas para perfilar, manipular o exponer a alguien.

## Autoría
Cada archivo lleva `autores: N3 Labs de Engel Fonseca Mallen`. Quien aporta queda registrado en `contribuyente:`.

## Flujo
1. Copia `_plantillas/sistema.md` (en Obsidian: *Insertar plantilla*) en su carpeta:
   - `sistemas/SPB/SPH` humanos y `sistemas/SPB/SPAn` animales (nivel organismo) · `sistemas/SPB/SPC` celulares (nivel subcelular). SPB = biológicos, organizados por nivel de organización biológica.
   - `sistemas/SPA` artificiales
   - `sistemas/SP` otros (organizaciones, ecosistemas, sistemas colectivos…)
2. Sigue los 5 pasos Thinktech: objetivación → significados y símbolos → ingredientes → arquitectura → plan de acción.
3. **Si escribes un SPC**, declara en el propio archivo la traducción funcional de los cuatro ingredientes antes de usarlos. Miedos, sesgos, paradigmas y tabúes fueron construidos para sistemas con experiencia subjetiva; una célula no tiene ninguno en sentido literal. Un SPC que atribuya intención, deseo o miedo literal se rechaza en revisión.
4. Corre `node scripts/build.mjs`: valida, calcula índices y regenera `index.json` y `llms.txt`.
5. Abre un *pull request*. Un curador revisa las fuentes antes de aceptar.

¿Sin Obsidian ni Git? Usa el formulario **Alimentar** en la web: genera el markdown y abre la propuesta en GitHub.
