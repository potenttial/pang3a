// Pang3a build: lee /sistemas/**.md, calcula índices de evidencia y genera
// index.json, llms.txt y llms-full.txt para humanos y agentes.
// Uso: node scripts/build.mjs   (PANG3A_BASE=https://tu-dominio/ para cambiar la URL base)
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.env.PANG3A_BASE || 'https://n3.potenttial.com/pang3a/').replace(/\/?$/, '/');
const PESOS = { H1: 1, H2: 0.6, P: 0.25, I: 0.1 };
const TIPOS = { SPH: 'Sistema de Pensamiento Humano', SPAn: 'Sistema de Pensamiento Animal', SPC: 'Sistema de Pensamiento Celular', SPA: 'Sistema de Pensamiento Artificial', SP: 'Otros sistemas de pensamiento', SPF: 'Sistema de Pensamiento Ficticio (ejercicio de creatividad, sin fundamento científico)' };
const FAMILIA = { SPH: 'SPB', SPAn: 'SPB', SPC: 'SPB', SPA: 'SPA', SP: 'SP', SPF: 'SP' };
const FAMILIA_NOMBRE = { SPB: 'Sistemas de Pensamiento Biológico', SPA: 'Sistemas de Pensamiento Artificial', SP: 'Otros sistemas de pensamiento' };
const CONSENT = ['autoobservacion', 'consentido', 'figura-publica', 'arquetipo', 'no-aplica'];

const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []; });
const field = (line, k) => { const m = line.match(new RegExp(`\\[${k}::\\s*([^\\]]*)\\]`)); return m ? m[1].trim() : ''; };
const strip = line => line.replace(/\[[\w_]+::[^\]]*\]/g, '').replace(/^\s*-\s*(\*\*E\d+\*\*)?/, '').replace(/\s+/g, ' ').trim();
const r2 = n => Math.round(n * 100) / 100;

const errores = [], avisos = [], sistemas = [];

for (const file of walk(join(ROOT, 'sistemas'))) {
  let src = readFileSync(file, 'utf8');
  const fm = src.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { errores.push(`${file}: sin frontmatter`); continue; }
  const meta = Object.fromEntries(fm[1].split('\n').filter(l => l.includes(':')).map(l => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  const rel = relative(ROOT, file).split('\\').join('/');
  const id = meta.id || rel.split('/').pop().replace('.md', '');
  if (!TIPOS[meta.tipo]) errores.push(`${id}: tipo inválido "${meta.tipo}" (SPH | SPAn | SPC | SPA | SP | SPF)`);
  if (!CONSENT.includes(meta.consentimiento)) errores.push(`${id}: consentimiento inválido "${meta.consentimiento}"`);
  if (meta.tipo === 'SPH' && meta.consentimiento === 'no-aplica') errores.push(`${id}: un SPH necesita autoobservacion, consentido, figura-publica o arquetipo`);

  const lines = src.split('\n');
  const evidencia = lines.filter(l => /^\s*-\s*\*\*E\d+\*\*/.test(l)).map(l => {
    const ev = { id: l.match(/\*\*(E\d+)\*\*/)[1], tipo: field(l, 'tipo'), texto: strip(l), fuente: field(l, 'fuente'), fecha: field(l, 'fecha'), ilustrativo: /^s[ií]/i.test(field(l, 'ilustrativo')) };
    if (!PESOS[ev.tipo]) errores.push(`${id} ${ev.id}: tipo de evidencia inválido "${ev.tipo}"`);
    if (ev.tipo === 'H1' && !/^https?:\/\//.test(ev.fuente)) errores.push(`${id} ${ev.id}: un H1 requiere fuente verificable (URL)`);
    ev.peso = ev.ilustrativo ? 0 : (PESOS[ev.tipo] || 0);
    return ev;
  });
  const byId = Object.fromEntries(evidencia.map(e => [e.id, e]));
  const refs = s => s.split(/[,\s]+/).filter(Boolean).map(x => byId[x] ? x : (avisos.push(`${id}: referencia ${x} no existe`), null)).filter(Boolean);

  const rasgos = lines.filter(l => l.includes('[rasgo::')).map(l => {
    const ev = refs(field(l, 'evidencia'));
    const peso = r2(ev.reduce((s, e) => s + byId[e].peso, 0));
    const h1 = ev.some(e => byId[e].tipo === 'H1' && !byId[e].ilustrativo);
    const hecho = ev.some(e => /^H/.test(byId[e].tipo) && !byId[e].ilustrativo);
    return { rasgo: field(l, 'rasgo'), capa: field(l, 'capa'), evidencia: ev, peso, solidez: h1 && peso >= 1 ? 'sólido' : hecho ? 'sostenido' : 'hipótesis' };
  }).filter(r => r.rasgo);
  const conductas = lines.filter(l => l.includes('[conducta::')).map(l => ({ conducta: field(l, 'conducta'), sintoma_de: field(l, 'sintoma_de'), evidencia: refs(field(l, 'evidencia')) })).filter(c => c.conducta);

  const total = evidencia.reduce((s, e) => s + e.peso, 0);
  const hechos = evidencia.filter(e => /^H/.test(e.tipo)).reduce((s, e) => s + e.peso, 0);
  const indice = total ? r2(hechos / total) : 0;
  if (!evidencia.some(e => e.tipo === 'H1' && !e.ilustrativo)) avisos.push(`${id}: no tiene ningún hecho verificable (H1) todavía`);

  // Escribe los índices calculados en las propiedades del archivo (visibles en Obsidian y para agentes)
  let fmText = fm[1];
  for (const [k, v] of [['indice_hechos', indice], ['peso_total', r2(total)]]) {
    fmText = new RegExp(`^${k}:.*$`, 'm').test(fmText) ? fmText.replace(new RegExp(`^${k}:.*$`, 'm'), `${k}: ${v}`) : `${fmText}\n${k}: ${v}`;
  }
  src = src.replace(fm[0], `---\n${fmText}\n---`);
  writeFileSync(file, src);

  const relacionados = [...new Set([...src.matchAll(/\[\[([^\]|#]+)/g)].map(m => m[1].trim()))];
  sistemas.push({
    id, tipo: meta.tipo, tipo_nombre: TIPOS[meta.tipo], oficio: meta.oficio || '', tipo_pensamiento: meta.tipo_pensamiento || undefined, afinidad_spa: meta.afinidad_spa || undefined, fuente_test: meta.fuente_test || undefined, familia: FAMILIA[meta.tipo], familia_nombre: FAMILIA_NOMBRE[FAMILIA[meta.tipo]], nombre: meta.nombre, nombre_en: meta.nombre_en,
    resumen: meta.resumen, summary_en: meta.summary_en, consentimiento: meta.consentimiento, estado: meta.estado,
    version: meta.version, autores: meta.autores, contribuyente: meta.contribuyente || undefined, actualizado: meta.actualizado,
    indice_hechos: indice, peso_total: r2(total),
    conteo: Object.fromEntries(Object.keys(PESOS).map(t => [t, evidencia.filter(e => e.tipo === t && !e.ilustrativo).length])),
    rasgos, conductas, relacionados, md: rel, url_md: BASE + rel,
  });
}

if (errores.length) { console.error('✗ Errores:\n  ' + errores.join('\n  ')); process.exit(1); }
const ORDEN = ['SPH', 'SPAn', 'SPC', 'SPA', 'SP', 'SPF'];
sistemas.sort((a, b) => ORDEN.indexOf(a.tipo) - ORDEN.indexOf(b.tipo) || b.indice_hechos - a.indice_hechos);

const generado = new Date().toISOString();
writeFileSync(join(ROOT, 'index.json'), JSON.stringify({
  nombre: 'Pang3a', autor: 'N3 Labs de Engel Fonseca Mallen', descripcion: 'Repositorio abierto de sistemas de pensamiento basado en Thinktech: SPB (biológicos: SPH humanos, SPAn animales y SPC celulares), SPA (artificiales) y SP (otros).',
  taxonomia: { SPB: { organismo: ['SPH', 'SPAn'], subcelular: ['SPC'] }, SPA: ['SPA'], SP: ['SP', 'SPF'] },
  description_en: 'Open repository of thinking systems based on Thinktech: SPB (biological, organized by level of biological organization: SPH human and SPAn animal at organism level, SPC cellular at subcellular level), SPA (artificial) and SP (other, including SPF / FTS: fictional thinking systems — a creativity exercise with no scientific basis).',
  base: BASE, generado, pesos: PESOS, total: sistemas.length, sistemas,
}, null, 2));

const linea = s => `- [${s.nombre}](${s.url_md})${s.oficio ? ` · role: ${s.oficio}` : ''}: ${s.summary_en || s.resumen} (facts index ${s.indice_hechos})`;
const grupo = t => sistemas.filter(s => s.tipo === t).map(linea).join('\n') || '- (none yet)';
const labFiles = (() => { const out = [], walk = d => { let l = []; try { l = readdirSync(d); } catch { return; } l.forEach(n => { const f = join(d, n); if (statSync(f).isDirectory()) walk(f); else if (n.endsWith('.md')) out.push(f); }); }; walk(join(ROOT, 'laboratorio'));
  return out.map(f => { const src = readFileSync(f, 'utf8'), g = k => (src.match(new RegExp('^' + k + ': (.*)$', 'm')) || [])[1] || ''; return {path: relative(ROOT, f).split('\\').join('/'), nombre: g('nombre'), tipo: g('tipo'), acierto: g('indice_acierto'), ev: g('evaluaciones')}; }).sort((x, y) => x.path.localeCompare(y.path)); })();
writeFileSync(join(ROOT, 'llms.txt'), `# Pang3a

> Open repository of thinking systems — biological (SPB, organized by level of biological organization: human SPH and animal SPAn at organism level, cellular SPC at subcellular level), artificial (SPA) and other (SP, including fictional FTS systems as a creativity exercise with no scientific basis) — built on Thinktech, "technological metacognition to observe thinking systems". Each system is one markdown file. Behavior is read as a symptom of the system, never judged as an isolated phenomenon. Verifiable facts outweigh words. Thinking is technology, and technology needs to understand life better to work better. Pang3a is a collaborative research platform: no profile is 100% accurate, none justifies generalizing or building blind spots toward any individual or group, and it must never be used to inhibit curiosity.

Repositorio abierto de sistemas de pensamiento basado en Thinktech: SPB (SPH humanos y SPAn animales en el nivel organismo, SPC celulares en el nivel subcelular), SPA (artificiales) y SP (otros). La conducta es síntoma, no fenómeno. Los hechos pesan más que las palabras.

Author / Autor: N3 Labs de Engel Fonseca Mallen.

## Purpose

Understanding life better through technology (ES: entender más la vida a través de la tecnología). Anyone who builds communication, websites or digital experiences should, at minimum, have access to and visibility of the thinking system of whoever they study: how they prioritize, what they fear and what moves them. Pang3a gives humans and AI agents that visibility.

## Foundation: Curioxoma
Pang3a is built on Curioxoma (Engel Fonseca): sustained curiosity that asks the right questions to understand, not to judge. Each system file includes "Preguntas Curioxoma": questions that lead from a behavior to the system that produces it. Use them before drawing conclusions.
- [Curioxoma, the base of Pang3a](${BASE}conceptos/curioxoma.md)

## How to read a system file
- Frontmatter: id, tipo, oficio (the role the system plays: e.g. politician, taxi driver; soldier ant, nurse ant; orchestrator agent, scraper), consentimiento, indice_hechos (0–1 share of evidence weight that comes from facts), peso_total.
- "Resumen para agentes (EN)": English summary for agents.
- Evidence weights: H1 verifiable fact = 1.0 · H2 observed fact = 0.6 · P words/statement = 0.25 · I inference = 0.1. Lines marked ilustrativo are examples and carry no weight.
- Traits (rasgo) cite evidence ids; solidity = sólido / sostenido / hipótesis. Do not present a hipótesis as fact.
- Ethics: describe, never diagnose or judge; do not use a file to profile, target or manipulate a person.

## Biological thinking systems (SPB)

### Human (SPH)
${grupo('SPH')}

### Animal (SPAn)
${grupo('SPAn')}

### Cellular (SPC)
<!-- Subcellular level of SPB. A cell does not think: it processes, prioritizes and responds. Fears/biases/paradigms/taboos are declared functional translations, never literal attributions. -->
${grupo('SPC')}

## Artificial thinking systems (SPA)
${grupo('SPA')}

## Other thinking systems (SP)
${grupo('SP')}

## Plans / Planes
- Free: browse the repository, Mapa SPH, self-observation, rate analyses in the Lab.
- Lab analysis with N3: by invitation (access code via WhatsApp).
- Premium (individual), Business (teams and organizations), API, data and certification: WhatsApp +52 55 2905 0452 with the message "Quiero Pang3a para mi negocio" (https://wa.me/525529050452?text=Quiero%20Pang3a%20para%20mi%20negocio).

## Lab hypotheses (community-rated, not 100% accurate)
${labFiles.length ? labFiles.map(x => `- [${x.nombre} (${x.tipo})](${BASE}${x.path})${x.acierto ? `: community accuracy ${Math.round(Number(x.acierto) * 100)}% · ${x.ev} ratings` : ''}`).join('\n') : '- (none yet)'}

## Concepts
- [Curioxoma: the foundation of Pang3a](${BASE}conceptos/curioxoma.md): ask to understand, not to judge; behavior is a symptom of the system.
- [Biosemiotics: animals also have language](${BASE}conceptos/biosemiotica.md): why SPB treats animal communication as sign systems, with evidence and limits.

## Optional
- [Full catalog as JSON](${BASE}index.json)
- [All systems in one file](${BASE}llms-full.txt)
- [Method and contribution rules](${BASE}CONTRIBUTING.md)
- [What is Thinktech](https://neuronamagazine.com/que-es-thinktech/)
`);

writeFileSync(join(ROOT, 'llms-full.txt'), `# Pang3a — all thinking systems (${generado})\n\n` + sistemas.map(s => `<!-- ${s.url_md} -->\n` + readFileSync(join(ROOT, s.md), 'utf8')).join('\n\n---\n\n'));

console.log(`✓ ${sistemas.length} sistemas · base ${BASE}`);
sistemas.forEach(s => console.log(`  ${s.tipo.padEnd(4)} ${s.id}  hechos ${s.indice_hechos}  rasgos ${s.rasgos.map(r => r.solidez[0]).join('')}`));
if (avisos.length) console.log('! Avisos:\n  ' + avisos.join('\n  '));
