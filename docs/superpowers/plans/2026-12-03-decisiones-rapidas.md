# Más decisiones rápidas: plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Subir las decisiones con reloj de 3 a 21, buenas y malas, a unas 6 por vida, con escenarios reutilizables y consecuencias que vuelven.

**Architecture:** Todo en `src/el-analista.jsx`. Los sustos son datos en `SUSTOS`; `sustoPosible` filtra por condiciones; `generarAno` tira `SUSTO_PROB`. `EscenaSusto` dibuja los 3 viejos por `tipo` y los nuevos por `ev.escena.fondo`. Las consecuencias nuevas van en `CONSECUENCIAS` y llegan con el `luego` de siempre.

**Tech Stack:** React 18 en un solo JSX; pruebas en Node con `pruebas/banco.js` y `compilado.js`.

**Spec:** `docs/superpowers/specs/2026-12-03-decisiones-rapidas-design.md`

## Global Constraints

- Un solo import (`react`), estilos bajo `.ea-root`, sin claves nuevas de `localStorage` ni temporizadores nuevos.
- Ids de sustos 9870-9887; de consecuencias 7801-7812. Ninguno puede chocar con otro id del archivo.
- Español latino, textos literales para todo público, nombres de empresas inventados.
- `npm run sintaxis`, `robustez` (27/27) y `quine` (21/21) en verde; `index.html` regenerado con `npm run build`.

## Review Focus

- Un guardado con un susto nuevo en la cola sigue cargando (la cola acepta `IDS_SUSTO`). → prueba en Task 1.
- Una partida sin familia no recibe el secuestro virtual; sin jefe, ni el jefe falso ni la fecha atrasada. → Task 1.
- Dejar correr el reloj en una buena no quita nada (el `porTi` de las buenas no tiene efectos negativos). → Task 1.
- Toda consecuencia que nombra un `luego` existe en CONSECUENCIAS. → Task 1.
- Un susto sin `escena` válida se dibuja igual (cae a un escenario por defecto). → Task 2.

---

### Task 1: Datos, condiciones, frecuencia y la prueba `npm run sustos`

**Files:**
- Modify: `src/el-analista.jsx` (SUSTOS, `sustoPosible`, la tirada en `generarAno`, CONSECUENCIAS, `PLATA_FIJA`)
- Create: `pruebas/sustos.js`; Modify: `package.json` (script `sustos`), `pruebas/cobertura.js` (marcadores)

**Interfaces:**
- Produces: `SUSTO_PROB = 0.33`; cada susto nuevo `{ id, min, max, susto, seg, k, t, x, o, porTi, escena: { fondo, ... }, bueno?, cartera?, conJefe?, familia? }`; `sustoPosible(st)` respeta `conJefe` (`!sinJefe(st)`) y `familia` (`hijos > 0` o pareja `casado`/`noviazgo`).

- [ ] Escribir `pruebas/sustos.js`: 21 sustos; ids únicos y sin choque con `ESCENAS_FIJAS`, `IDS_FIRMA`, `ID_CAMINO`; cada uno con 2-3 opciones, `seg` entre 4 y 9, `porTi`; al menos 9 con `bueno: true` y el `porTi` de esos sin `cash`, `rep`, `animo` negativos; todo `luego` apunta a CONSECUENCIAS; `sustoPosible` excluye familia/jefe/cartera según corresponda; `sanear` conserva un id nuevo en la cola; vidas simuladas de 22 etapas con `SUSTO_PROB` dan entre 5 y 8 sustos de media.
- [ ] Correr `node pruebas/sustos.js`: falla (no hay SUSTO_PROB ni sustos nuevos).
- [ ] Escribir los 18 sustos, las 11 consecuencias (7801-7804, 7806-7812), `SUSTO_PROB` y las condiciones.
- [ ] Correr `npm run sustos` y `npm run sintaxis`: verde.
- [ ] Commit.

### Task 2: Escenarios reutilizables

**Files:** Modify `src/el-analista.jsx` (`EscenaSusto`)

**Interfaces:**
- Consumes: `ev.escena` de Task 1. `EscenaSusto({ tipo, escena, genero, apurado })`; fondos: `calle`, `pantallas`, `casa`, `oficina`, `auto`, `edificio`, `aeropuerto`. Detalles: `pantalla` (texto), `cifra`, `rojo` (bool), `otro` (cara de la otra persona), `objeto`.

- [ ] Añadir a `pruebas/sustos.js`: render con `react-test-renderer` de cada susto sin lanzar, y de uno con `escena` inventada.
- [ ] Implementar los 7 fondos; los 3 sustos viejos siguen por `tipo`.
- [ ] `npm run sustos`: verde. Commit.

### Task 3: Batería, build y medida

- [ ] `npm run build`, `sintaxis`, `robustez`, `quine`, `cobertura`, `finales`.
- [ ] Commit con `index.html` regenerado y las cifras en el mensaje. PR.
