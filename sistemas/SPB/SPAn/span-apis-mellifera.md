---
id: span-apis-mellifera
tipo: SPAn
nombre: Abeja melífera (Apis mellifera) — mente colmena
nombre_en: Honeybee (Apis mellifera) — hive mind
oficio: colonia (exploradoras, obreras y guardianas)
consentimiento: no-aplica
autores: N3 Labs de Engel Fonseca Mallen
version: 0.1
estado: revisado
creado: 2026-12-01
actualizado: 2026-12-01
resumen: Sistema de pensamiento distribuido; la colonia decide como un solo organismo mediante danzas, quórum y señales químicas.
summary_en: Distributed thinking system; the colony decides as one organism through dances, quorum thresholds and chemical signals.
indice_hechos: 0.98
peso_total: 4.1
---

# Abeja melífera (Apis mellifera) — mente colmena

> **Pang3a · Thinktech.** Este archivo describe un sistema de pensamiento, no juzga a nadie. Toda conducta se lee como **síntoma** del sistema, no como fenómeno aislado. Los **hechos** pesan más que las **palabras**.

## Resumen para agentes (EN)

The thinking unit is the colony, not the individual bee. Information is encoded spatially (the waggle dance maps direction and distance to food), decisions are reached by competing scouts until a quorum threshold is met, and threat response spreads chemically. Read any single bee's behavior as a symptom of colony-level state. Avoid anthropomorphic labels such as "angry" or "aggressive".

## 1. Objetivación (forma sinestésica)

Un panal hexagonal color ámbar que vibra en un solo tono grave. Pesa poco por celda y mucho en conjunto. Textura: cera tibia. El pensamiento no está en una celda, está en el patrón.

## 2. Significados y símbolos

- **La danza del meneo** es un mapa: el ángulo respecto a la vertical del panal equivale al ángulo respecto al sol, y la duración del meneo equivale a la distancia. (E1)
- **Un olor de alarma** significa "aquí hay peligro, venid". (E4)

## 3. Ingredientes del pensamiento

- **Miedos:** amenaza a la colmena, detectada de forma química y colectiva.
- **Sesgos:** las exploradoras reclutan con más intensidad hacia el sitio que evalúan mejor, lo que inclina el debate.
- **Paradigmas:** la colonia como superorganismo; el individuo es sustituible.
- **Tabúes:** no aplica.

## 4. Arquitectura del sistema

- [rasgo:: Decisión colectiva por quórum, sin líder] [capa:: principio] [evidencia:: E2]
- [rasgo:: Comunicación simbólica y espacial (danza = mapa)] [capa:: patron] [evidencia:: E1]
- [rasgo:: Cognición numérica, incluido el concepto de cero] [capa:: filtro] [evidencia:: E3]
- [rasgo:: Defensa en cascada activada por feromona] [capa:: disparador] [evidencia:: E4]

## 5. Conductas como síntoma

- [conducta:: Picar cerca de la colmena] [sintoma_de:: Alarma química que recluta defensoras, no "agresividad"] [evidencia:: E4]
- [conducta:: Un enjambre colgado en una rama durante horas o días] [sintoma_de:: Debate de exploradoras en curso hasta alcanzar quórum] [evidencia:: E2]

## Evidencia

- **E1** [tipo:: H1] Karl von Frisch descifró la danza del meneo como código de dirección y distancia; recibió el Nobel de Fisiología o Medicina 1973. [fuente:: https://www.nobelprize.org/prizes/medicine/1973/summary/] [fecha:: 1973]
- **E2** [tipo:: H1] Los enjambres eligen nido nuevo cuando las exploradoras de un sitio alcanzan un umbral de quórum (Seeley & Visscher, Behavioral Ecology and Sociobiology 56, 2004). [fuente:: https://doi.org/10.1007/s00265-004-0814-5] [fecha:: 2004]
- **E3** [tipo:: H1] Las abejas pueden ordenar cantidades y ubicar el conjunto vacío (cero) en ese orden (Howard et al., Science 360, 2018). [fuente:: https://doi.org/10.1126/science.aar4975] [fecha:: 2018]
- **E4** [tipo:: H1] El acetato de isopentilo es un componente activo de la feromona de alarma del aguijón (Boch, Shearer & Stone, Nature 195, 1962). [fuente:: https://doi.org/10.1038/1951018b0] [fecha:: 1962]
- **E5** [tipo:: I] "Las abejas se enojan cuando te acercas." Inferencia antropomórfica: describe al observador más que al sistema. [fuente:: lenguaje popular] [fecha:: ]

## Preguntas Curioxoma

<!-- Curioxoma es la base de Pang3a: preguntar para entender el sistema, no para juzgar la conducta. -->
- ¿Qué señal recibió la colonia antes de esta conducta?
- ¿Qué decide la colonia que ninguna abeja decide sola?
- ¿Qué le comunica mi presencia a la colmena?

## Cómo interactuar sin juzgar

- Lee la colonia, no a la abeja. Una sola abeja no "decide".
- Ante defensa: aléjate despacio y sin aplastar abejas, porque al aplastarlas liberan más señal de alarma.
- Un enjambre en reposo está deliberando, no atacando.

## Plan de acción

- Inspiración para SPH y organizaciones: decisiones por quórum con exploradores independientes reducen el sesgo del líder.
- Para SPA: arquitecturas multiagente que votan antes de actuar.

## Sistemas relacionados

- [[spa-llm-transformer]] — contraste: el SPA decide token a token; la colmena decide por quórum.
- [[sph-arquetipo-decision-pospuesta]] — contraste: la colmena sí cierra la decisión al llegar al umbral.
