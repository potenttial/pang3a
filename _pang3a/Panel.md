# Panel Pang3a

> Requiere el plugin comunitario **Dataview**. Los índices se calculan en vivo aquí y se escriben en cada archivo al correr `node scripts/build.mjs`.

## Laboratorio: todos los sistemas de pensamiento

```dataview
TABLE WITHOUT ID file.link AS Sistema, tipo AS Tipo, oficio AS Oficio, empresa AS Empresa, lugares AS Lugar, indice_acierto AS Acierto, evaluaciones AS Evaluaciones, creado AS Creado
FROM "laboratorio"
SORT creado DESC
```

## Laboratorio por tipo

```dataview
TABLE WITHOUT ID tipo AS Tipo, length(rows) AS Sistemas
FROM "laboratorio"
GROUP BY tipo
```

## Sistemas por índice de hechos

```dataview
TABLE WITHOUT ID file.link AS Sistema, tipo AS Tipo, consentimiento AS Consentimiento, indice_hechos AS "Índice de hechos", estado AS Estado
FROM "sistemas"
SORT indice_hechos DESC
```

## Hechos frente a palabras (en vivo)

```dataviewjs
const W = { H1: 1, H2: 0.6, P: 0.25, I: 0.1 };
const rows = dv.pages('"sistemas"').map(p => {
  const ev = p.file.lists.where(l => l.tipo && !String(l.ilustrativo || '').match(/^s/i));
  const tot = ev.array().reduce((s, l) => s + (W[l.tipo] || 0), 0);
  const hec = ev.where(l => String(l.tipo).startsWith('H')).array().reduce((s, l) => s + (W[l.tipo] || 0), 0);
  return [p.file.link, p.tipo, ev.where(l => l.tipo === 'H1').length, ev.where(l => l.tipo === 'P').length, tot ? Math.round(hec / tot * 100) + '%' : '—'];
});
dv.table(['Sistema', 'Tipo', 'H1', 'Palabras', 'Hechos'], rows);
```

## Rasgos y la evidencia que los sostiene

```dataview
TABLE WITHOUT ID file.link AS Sistema, L.rasgo AS Rasgo, L.evidencia AS Evidencia
FROM "sistemas"
FLATTEN file.lists AS L
WHERE L.rasgo
```

## Conductas leídas como síntoma

```dataview
TABLE WITHOUT ID L.conducta AS Conducta, L.sintoma_de AS "Síntoma de", file.link AS Sistema
FROM "sistemas"
FLATTEN file.lists AS L
WHERE L.conducta
```
