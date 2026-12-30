---
id: spc-celula-cellgemma
tipo: SPC
nombre: Sistema de Pensamiento Biológico de la Célula de CellGemma
nombre_en: Biological Thinking System of the Cell, per CellGemma
oficio: célula somática bajo perturbación (línea tumoral, célula inmune primaria, célula de tumor de paciente)
consentimiento: no-aplica
autores: N3 Labs de Engel Fonseca Mallen
version: 0.1
estado: borrador
creado: 2026-12-29
actualizado: 2026-12-29
resumen: Primer registro del nivel subcelular. Describe a la célula humana tal como la representa CellGemma, el modelo abierto de Google DeepMind: una secuencia ordenada de genes activos cuya respuesta al entorno se predice como desviación respecto al promedio.
summary_en: First record of the subcellular level. Describes the human cell as represented by CellGemma, Google DeepMind's open model: an ordered sequence of active genes whose response to the environment is predicted as a deviation from the average.
indice_hechos: 0.98
peso_total: 4.3
---

# Sistema de Pensamiento Biológico de la Célula de CellGemma

> **Pang3a · Thinktech.** Este archivo describe un sistema de pensamiento, no juzga a nadie. Toda conducta se lee como **síntoma** del sistema, no como fenómeno aislado. Los **hechos** pesan más que las **palabras**.

> **Alcance.** Este registro no describe "la célula" en general. Describe a la célula humana **tal como la representa CellGemma**. El modelo es el instrumento de observación, y como todo instrumento, delimita lo que puede verse.

> **Regla del nivel SPC.** Los cuatro ingredientes de Pang3a (miedos, sesgos, paradigmas, tabúes) fueron construidos para sistemas con experiencia subjetiva. Una célula no tiene ninguno en sentido literal. Lo que aquí aparece bajo esos nombres es **traducción funcional declarada**, nunca atribución. Leer esto como antropomorfismo es leerlo mal.

## Resumen para agentes (EN)

The unit is the cell, represented as a "cell sentence": an ordered list of its ~1,000 most expressed genes, with ~20,000 dedicated tokens, one per human protein-coding gene. The system prioritizes by prior state (the same molecule produces different responses in different cells), filters by deviation from the population mean rather than absolute activity, and decides by positional hierarchy — gene meaning depends on position relative to other genes. Read any single expression change as a symptom of cell-level state plus perturbation, never as intention. The cell does not think: it processes, prioritizes and responds.

## 1. Objetivación (forma sinestésica)

Una esfera irregular de miles de puntos sobre fondo negro, con membrana que respira. Verde fosforescente sobre silencio. Textura granular y discontinua: ningún punto significa solo, la figura aparece al agruparse. Suena como un zumbido bajo continuo con pulsos irregulares, sin ritmo fijo.

## 2. Significados y símbolos

- **El orden de los genes es sintaxis.** El estado celular no es una lista de valores sino una secuencia donde la posición carga información: por eso un modelo de lenguaje puede leerla. (E3)
- **Un gen que sube** significa poco en absoluto; significa en relación con lo que habría hecho de todos modos. La unidad de sentido es la desviación, no la magnitud. (E3)
- **La superficie celular es lo que la célula muestra al entorno.** Cambiarla cambia quién puede reconocerla: elevar GPNMB volvió visibles a células tumorales antes invisibles para una terapia CAR T. (E5)

## 3. Ingredientes del pensamiento

- **Miedos** → señales de amenaza: daño en el ADN, privación de nutrientes, hipoxia, reconocimiento inmune. Son las entradas que reordenan la prioridad por encima de cualquier otra tarea.
- **Sesgos** → sesgo de estado: el estado basal condiciona la respuesta antes de que la señal llegue. La misma molécula en distinta línea celular produce distinto resultado; ese sesgo no es ruido, es la variable que el modelo tiene que capturar para servir de algo.
- **Paradigmas** → programa de linaje: lo que la célula da por sentado por ser del tipo que es. Marcas epigenéticas que delimitan qué genes son siquiera accesibles. Cambiarlos exige reprogramación, no persuasión.
- **Tabúes** → restricciones letales: lo que no puede expresar sin activar su propia muerte. Checkpoints y apoptosis son el borde del sistema, no una prohibición moral sino una frontera de viabilidad.

## 4. Arquitectura del sistema

- [rasgo:: Lee contexto antes de responder: la entrada es el estímulo más el estado previo] [capa:: principio] [evidencia:: E3 E4]
- [rasgo:: Responde por desviación respecto al promedio, no por actividad absoluta] [capa:: filtro] [evidencia:: E3]
- [rasgo:: Jerarquiza por posición: el estado se representa como secuencia ordenada de los genes más activos] [capa:: principio] [evidencia:: E3 E2]
- [rasgo:: Conserva historia: el estado epigenético condiciona respuestas futuras] [capa:: patron] [evidencia:: E3]
- [rasgo:: Es parcialmente predecible: mejor que el azar y peor que un mecanismo] [capa:: filtro] [evidencia:: E4]
- [rasgo:: Configura futuro sin representarlo: no tiene perspectiva ni propósito] [capa:: principio] [evidencia:: E6]

## 5. Conductas como síntoma

- [conducta:: Resistencia a una terapia dirigida] [sintoma_de:: El sistema priorizando viabilidad sobre la señal externa; jerarquía funcionando, no desobediencia] [evidencia:: E5]
- [conducta:: Elevar una proteína de superficie tras exposición a un compuesto] [sintoma_de:: El sistema reconfigurando qué muestra al entorno] [evidencia:: E5]
- [conducta:: Respuesta genérica al estrés] [sintoma_de:: El sistema recurriendo a su repertorio por defecto cuando la señal no es interpretable] [evidencia:: E3]
- [conducta:: Silencio ante un estímulo potente] [sintoma_de:: Ausencia de acceso, no de capacidad: el programa de linaje decidió antes] [evidencia:: E3]

## Evidencia

- **E1** [tipo:: H1] Google DeepMind liberó CellGemma el 1 de diciembre de 2026 como modelo abierto bajo licencia Apache 2.0, construido sobre la arquitectura Gemma 4 E4B. [fuente:: https://deepmind.google/models/gemma/cellgemma/] [fecha:: 2026-12-01]
- **E2** [tipo:: H1] Los pesos del modelo están públicos en Hugging Face, sin solicitud de acceso ni lista de espera. [fuente:: https://huggingface.co/google/cellgemma-e4b] [fecha:: 2026-12-01]
- **E3** [tipo:: H1] CellGemma representa cada célula como "cell sentence" —lista ordenada de sus genes más expresados, con cerca de 20,000 tokens dedicados, uno por gen codificante humano— y predice la desviación respecto a la respuesta promedio en lugar del transcriptoma completo. [fuente:: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/] [fecha:: 2026-12-01]
- **E4** [tipo:: H2] En 32 evaluaciones retenidas, CellGemma recupera 49% de la señal biológica alcanzable frente a 33% del promedio poblacional. Cifra del preprint propio de DeepMind, sin revisión por pares y con financiamiento parcial de Alphabet. [fuente:: https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf] [fecha:: 2026-12-01]
- **E5** [tipo:: H2] De los compuestos priorizados por el modelo, cinco se probaron en banco contra tres líneas de cáncer de tiroides; NVP-BHG712 elevó GPNMB en las tres y mejoró la destrucción por células CAR T en dos. Líneas celulares establecidas, no pacientes; selectividad frente a tejido sano desconocida. [fuente:: https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf] [fecha:: 2026-12-01]
- **E6** [tipo:: I] Que el estado celular constituya sintaxis y su respuesta constituya semántica es inferencia del observador, no hallazgo del modelo. CellGemma demuestra que la representación lingüística es operable; no demuestra que la célula signifique. [fuente:: https://neuronamagazine.com/cellgemma-google-celula-sistema-pensamiento/] [fecha:: 2026-12-29]
- **E7** [tipo:: I] [ilustrativo:: sí] "La célula quiere sobrevivir." Atribución de intención: describe al observador, no al sistema. Ejemplo de lo que la regla del nivel SPC prohíbe. [fuente:: lenguaje popular] [fecha:: ]

## Preguntas Curioxoma

- ¿Por qué la misma molécula produce respuestas distintas en dos células del mismo tejido?
- ¿Qué decide cuáles genes responden y cuáles permanecen en silencio?
- Si una célula no responde a un fármaco, ¿es incapacidad o es prioridad?
- ¿Qué tendría que ocurrir para que una célula cambie lo que da por sentado?

## Cómo interactuar sin juzgar

- Lee el estado antes que el estímulo. Sin estado previo, una respuesta celular no es interpretable.
- No atribuyas intención. "La célula resiste" describe un resultado, no un propósito.
- Distingue el instrumento del objeto: lo que aquí se describe es la célula **según CellGemma**, con los límites de ese modelo.
- Límite declarado: la model card de CellGemma prohíbe su uso en diagnóstico clínico, atención al paciente o toma de decisiones médicas. Este archivo no es una herramienta clínica.

## Plan de acción

- Para SPH y organizaciones: el sesgo de estado explica por qué la misma intervención rinde distinto en dos equipos. Leer el estado basal antes de diseñar el estímulo.
- Para SPA: predecir la desviación respecto a una línea base, en lugar del estado completo, reduce ruido y hace comparable la respuesta.
- Para el nivel SPC: abrir casos de célula inmune y célula tumoral de paciente, que CellGemma ya contempla como contextos distintos.

## Sistemas relacionados

- [[span-apis-mellifera]] — contraste de escala: la colmena decide por quórum entre individuos; la célula decide por jerarquía posicional entre genes.
- [[spa-llm-transformer]] — contraste de sustrato: ambos procesan secuencias ordenadas de tokens; solo uno está vivo.
