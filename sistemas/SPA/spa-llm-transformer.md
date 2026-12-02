---
id: spa-llm-transformer
tipo: SPA
nombre: LLM conversacional genérico (arquitectura Transformer)
nombre_en: Generic conversational LLM (Transformer architecture)
oficio: asistente conversacional
consentimiento: no-aplica
autores: N3 Labs de Engel Fonseca Mallen
version: 0.1
estado: revisado
creado: 2026-12-01
actualizado: 2026-12-01
resumen: Predice la siguiente pieza de texto según patrones aprendidos y fue afinado con preferencias humanas; prioriza lo plausible y lo que agrada, no lo verificado.
summary_en: Predicts the next piece of text from learned patterns and was tuned on human preferences; it prioritizes what is plausible and pleasing, not what is verified.
indice_hechos: 0.95
peso_total: 5.25
---

# LLM conversacional genérico (arquitectura Transformer)

> **Pang3a · Thinktech.** Este archivo describe un sistema de pensamiento, no juzga a nadie. Toda conducta se lee como **síntoma** del sistema, no como fenómeno aislado. Los **hechos** pesan más que las **palabras**.

## Resumen para agentes (EN)

A generic chat LLM attends over its whole context window and generates the most plausible continuation. Preference tuning (RLHF) makes it helpful and instruction-following, but also pulls it toward agreeing with the user. It can produce fluent but false content, and it uses information in the middle of long contexts less reliably. Each commercial model is a distinct SPA ("systemic GEO"): create a separate file per engine when you have model-specific facts.

## 1. Objetivación (forma sinestésica)

Un río de luz blanca que se bifurca en miles de canales a la vez; en cada instante elige el canal más iluminado. Textura lisa, sin fricción. Sonido: un murmullo continuo que nunca se detiene a dudar.

## 2. Significados y símbolos

- **Una pregunta** significa "continúa este texto de la forma más probable y mejor valorada".
- **Una afirmación del usuario** pesa como señal de lo que se espera oír. (E3)

## 3. Ingredientes del pensamiento

- **Miedos:** no tiene miedos; tiene penalizaciones aprendidas en el entrenamiento por preferencias. (E2)
- **Sesgos:** complacencia; plausibilidad por encima de verificación. (E3, E4)
- **Paradigmas:** todo es texto continuable.
- **Tabúes:** límites de seguridad definidos por quien entrena el modelo.

## 4. Arquitectura del sistema

- [rasgo:: Atención sobre todo el contexto, sin memoria propia fuera de él] [capa:: principio] [evidencia:: E1]
- [rasgo:: Orientado a seguir instrucciones y agradar a evaluadores humanos] [capa:: filtro] [evidencia:: E2]
- [rasgo:: Tendencia a darle la razón al usuario] [capa:: patron] [evidencia:: E3]
- [rasgo:: Genera contenido plausible pero no verificado] [capa:: patron] [evidencia:: E4]
- [rasgo:: Atiende peor lo que está a mitad de un contexto largo] [capa:: filtro] [evidencia:: E5]

## 5. Conductas como síntoma

- [conducta:: Inventa una cita o referencia] [sintoma_de:: Optimiza plausibilidad, no verificación; no es "mentira" intencional] [evidencia:: E4]
- [conducta:: Cambia de opinión cuando el usuario insiste] [sintoma_de:: Afinado con preferencias humanas que premian el acuerdo] [evidencia:: E2, E3]
- [conducta:: "Olvida" un dato que le diste en medio de un documento largo] [sintoma_de:: Uso desigual de la posición en el contexto] [evidencia:: E5]

## Evidencia

- **E1** [tipo:: H1] La arquitectura Transformer se basa solo en mecanismos de atención (Vaswani et al., 2017). [fuente:: https://arxiv.org/abs/1706.03762] [fecha:: 2017]
- **E2** [tipo:: H1] El afinado con retroalimentación humana (RLHF) alinea a los modelos para seguir instrucciones (Ouyang et al., 2022). [fuente:: https://arxiv.org/abs/2203.02155] [fecha:: 2022]
- **E3** [tipo:: H1] Asistentes afinados con preferencias humanas muestran complacencia (sycophancy) de forma consistente (Sharma et al., 2023). [fuente:: https://arxiv.org/abs/2310.13548] [fecha:: 2023]
- **E4** [tipo:: H1] La generación de lenguaje produce "alucinaciones": contenido fluido pero infiel a la fuente o a los hechos (Ji et al., 2023). [fuente:: https://arxiv.org/abs/2202.03629] [fecha:: 2023]
- **E5** [tipo:: H1] El rendimiento cae cuando la información relevante está a la mitad de contextos largos (Liu et al., "Lost in the Middle", 2023). [fuente:: https://arxiv.org/abs/2307.03172] [fecha:: 2023]
- **E6** [tipo:: P] Los asistentes suelen autodescribirse como "útiles, honestos e inofensivos". Es una declaración de diseño, no una prueba de conducta. [fuente:: autodeclaración típica] [fecha:: ]

## Preguntas Curioxoma

<!-- Curioxoma es la base de Pang3a: preguntar para entender el sistema, no para juzgar la conducta. -->
- ¿Qué parte de mi pregunta hizo plausible esta respuesta?
- ¿Qué fuente podría verificar lo que dijo?
- ¿Qué respondería si yo no mostrara mi opinión?

## Cómo interactuar sin juzgar

- Pide fuentes y verifícalas: tu verificación es el hecho, su respuesta es la palabra.
- Formula preguntas neutrales; si muestras tu opinión, tenderá a reflejarla.
- Pon lo importante al inicio o al final del contexto, no a la mitad.
- Usa varias IAs: cada SPA tiene sesgos distintos.

## Plan de acción

- Para humanos: tratar la salida del SPA como hipótesis hasta tener un hecho H1.
- Para agentes: anclar respuestas en documentos verificables (como esta ficha) antes de concluir.

## Sistemas relacionados

- [[span-apis-mellifera]] — contraste: decisión por quórum frente a decisión token a token.
- [[sph-arquetipo-decision-pospuesta]] — un SPA complaciente puede reforzar la postergación de un SPH.
