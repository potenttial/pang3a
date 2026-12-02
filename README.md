# Pang3a

**Repositorio abierto de sistemas de pensamiento — biológicos (SPB: humanos SPH y animales SPAn), artificiales (SPA) y otros (SP) — basado en [Thinktech](https://neuronamagazine.com/que-es-thinktech/).**
*Open repository of biological (human, animal), artificial and other thinking systems, readable by people and AI agents.*

Objetivo: que los humanos entiendan cómo piensan los demás **sin juzgar**, leyendo la conducta como **síntoma** del sistema y no como fenómeno aislado. Un supercontinente de mentes: una sola Pangea donde cada forma de pensar es un territorio que se puede observar.

> **Pensar es tecnología, y la tecnología necesita entender más la vida para funcionar mejor.** *Thinking is technology, and technology needs to understand life better to work better.*
>
> **Plataforma de investigación colaborativa, no una sentencia.** Ningún resultado es 100% acertado. Pang3a no justifica generalizar ni construir puntos ciegos hacia el sistema de pensamiento de una persona o grupo de personas, y no es una herramienta para inhibir la curiosidad: úsala para preguntar más, no para dejar de preguntar.
> *A collaborative research platform, not a verdict. No result is 100% accurate; it does not justify generalizing or building blind spots toward any individual or group, and it is not a tool to inhibit curiosity.*

## Estructura
```
sistemas/SPB/SPH|SPAn/*.md   biológicos: humanos y animales
sistemas/SPA/*.md            artificiales
sistemas/SP/*.md             otros (incluye SPF: ficticios — objetos, juguetes, seres imaginarios;
                             EN: FTS, Fictional Thinking System. Sin fundamento científico: ejercicio de creatividad)
                             un sistema = un archivo markdown (la fuente de verdad)
_plantillas/sistema.md       plantilla Thinktech de 5 pasos
_pang3a/Panel.md             panel Dataview (Obsidian)
scripts/build.mjs            valida, calcula índices y genera los endpoints para agentes
index.html                   plataforma web
index.json · llms.txt · llms-full.txt   endpoints para agentes (generados)
```

## Para agentes de IA
- `llms.txt` — índice del repositorio
- `index.json` — catálogo con índices, rasgos y conductas-síntoma
- `sistemas/<tipo>/<id>.md` — el sistema completo en markdown
- `llms-full.txt` — todos los sistemas en un archivo

## Usar con Obsidian
1. Clona el repo y ábrelo como bóveda (*Open folder as vault*).
2. Instala los plugins comunitarios **Dataview** y **Obsidian Git**.
3. Activa en Dataview "Enable JavaScript queries" para el panel en vivo.
4. Nuevo sistema: *Insertar plantilla → sistema*.

## Publicar
GitHub Pages con la acción incluida (`.github/workflows/pages.yml`): en cada push a `main` corre el build y publica. Cambia la URL base con la variable `PANG3A_BASE`.

Reglas para contribuir: [CONTRIBUTING.md](CONTRIBUTING.md).

Autor: N3 Labs de Engel Fonseca Mallen. Una iniciativa de Thinktech · N3 Labs · Potenttial Group.
