/* ============================================================
   LAS DECISIONES RÁPIDAS
   «Súbele un poco el porcentaje de aparición de las decisiones
   rápidas, ya sean buenas o malas... basate en cosas que hayan
   pasado en la vida real, busca influencia de otros juegos»
   (Alessandro, 3-dic-2026). Comprueba que los sustos y las
   oportunidades con reloj estén bien armados, que solo te toquen
   los que tienen sentido para tu vida, que cada uno se pueda dibujar,
   y cuántos salen en una vida.

   Se corre con:  npm run sustos
   ============================================================ */
const path = require("path");
const fs = require("fs");
console.error = () => {}; console.warn = () => {};

const { cargar } = require(path.join(__dirname, "banco.js"));
cargar(path.join(__dirname, "..", "src", "el-analista.jsx"));
const comp = path.join(__dirname, "compilado.js");
const tmp = path.join(__dirname, "probeSustos.js");
fs.writeFileSync(tmp, fs.readFileSync(comp, "utf8").replace("module.exports = ElAnalista;",
  "module.exports = { SUSTOS, IDS_SUSTO, SUSTO_PROB: typeof SUSTO_PROB === 'number' ? SUSTO_PROB : null, sustoPosible, CONSECUENCIAS, IDS_CONSEC, ESCENAS_FIJAS, IDS_FIRMA, ID_CAMINO, ID_PRE, ID_MENTOR, ID_CLASE, ID_ARQ, PLATA_FIJA, sanear, EscenaSusto, FONDOS_SUSTO: typeof FONDOS_SUSTO !== 'undefined' ? FONDOS_SUSTO : [] };"));
const J = require(tmp);
const React = require("react");
const TR = require("react-test-renderer");

let fallos = 0;
const ok = (c, m) => { console.log("  " + (c ? "ok   " : "FALLO") + "  " + m); if (!c) fallos++; };

/* --- los datos --- */
const S = J.SUSTOS;
const nuevos = S.filter((e) => e.id >= 9870 && e.id <= 9887);
ok(S.length >= 21 && nuevos.length === 18, "hay 21 decisiones con reloj, 18 nuevas (" + S.length + ", " + nuevos.length + " nuevas)");
const ids = S.map((e) => e.id);
ok(new Set(ids).size === ids.length, "ningún id se repite entre las decisiones rápidas");
const otros = J.ESCENAS_FIJAS.map((e) => e.id).concat(J.IDS_FIRMA, [J.ID_CAMINO, J.ID_PRE, J.ID_MENTOR, J.ID_CLASE, J.ID_ARQ]);
const choques = ids.filter((id) => otros.indexOf(id) >= 0);
ok(!choques.length, "ningún id choca con otra escena del juego" + (choques.length ? " (" + choques.join(", ") + ")" : ""));
const mal = S.filter((e) => !(e.t && e.k && Array.isArray(e.o) && e.o.length >= 2 && e.o.length <= 3
  && e.o.every((o) => o.t && (o.d || o.azar || o.chk)) && e.porTi && e.porTi.t && e.porTi.d
  && e.seg >= 4 && e.seg <= 9));
ok(!mal.length, "cada una tiene título, contexto, 2 o 3 opciones con efecto, qué pasa si no eliges y un reloj de 4 a 9 s"
  + (mal.length ? " (" + mal.map((e) => e.id).join(", ") + ")" : ""));
const titulos = S.map((e) => e.t);
ok(new Set(titulos).size === titulos.length, "no hay dos con el mismo título");

/* buenas y malas, como pidió Alessandro */
const buenas = S.filter((e) => e.bueno === true);
ok(buenas.length >= 9, "al menos 9 son oportunidades buenas o tentadoras (" + buenas.length + ")");
const castiga = (d) => numero(d.cash) < 0 || numero(d.rep) < 0 || numero(d.animo) < -1 || numero(d.car) < 0 || numero(d.mercado) < 0;
function numero(x) { return typeof x === "number" ? x : 0; }
const castigan = buenas.filter((e) => castiga(e.porTi.d));
ok(!castigan.length, "en las buenas, dejar correr el reloj solo te hace perder la oportunidad"
  + (castigan.length ? " (" + castigan.map((e) => e.id).join(", ") + ")" : ""));

/* las consecuencias que vuelven, como en Telltale */
const luegos = [];
const juntar = (o) => [].concat((o && o.luego) || [], (o && o.d && o.d.luego) || []);
S.forEach((e) => e.o.concat([e.porTi]).forEach((o) => {
  juntar(o).forEach((x) => { if (x.id != null) luegos.push(x.id); (x.azar || []).forEach((a) => luegos.push(a.id)); });
  if (o.azar) o.azar.esc.forEach((z) => juntar(z).forEach((x) => luegos.push(x.id)));
}));
const huerfanos = luegos.filter((id) => J.IDS_CONSEC.indexOf(id) < 0);
ok(luegos.length > 0 && !huerfanos.length, "todo lo que vuelve después existe en las consecuencias (" + new Set(luegos).size + " distintas)"
  + (huerfanos.length ? " — faltan " + huerfanos.join(", ") : ""));
const conEco = nuevos.filter((e) => e.o.concat([e.porTi]).some((o) => juntar(o).length));
ok(conEco.length >= 6, "al menos un tercio de las nuevas deja algo que vuelve años después (" + conEco.length + " de 18)");
const ecos = J.CONSECUENCIAS.filter((e) => e.id >= 7801 && e.id <= 7899);
ok(ecos.every((e) => e.t && e.x && Array.isArray(e.o) && e.o.length >= 2), "las consecuencias nuevas tienen título, texto y dos opciones");
ok(ecos.every((e) => luegos.indexOf(e.id) >= 0), "ninguna consecuencia nueva queda sin una decisión que la traiga");

/* la plata que no escala con el cargo */
const fijas = nuevos.filter((e) => e.plataFija).map((e) => e.id);
ok(fijas.length >= 2 && fijas.every((id) => J.PLATA_FIJA.indexOf(id) >= 0),
  "la billetera y el vuelo pagan lo mismo a un pasante que a un socio");

/* --- a quién le toca --- */
const base = { turno: 6, rango: 2, vistos: [], cartera: 0, hijos: 0, pareja: "solo", propia: false, startup: false };
const idsDe = (st) => J.sustoPosible(st).map((e) => e.id);
const familia = S.filter((e) => e.familia).map((e) => e.id);
const conJefe = S.filter((e) => e.conJefe).map((e) => e.id);
const conCartera = S.filter((e) => e.cartera).map((e) => e.id);
ok(familia.length >= 1 && familia.every((id) => idsDe(base).indexOf(id) < 0)
  && familia.every((id) => idsDe({ ...base, hijos: 1 }).indexOf(id) >= 0)
  && familia.every((id) => idsDe({ ...base, pareja: "casado" }).indexOf(id) >= 0),
  "el secuestro virtual solo le toca a quien tiene familia");
ok(conJefe.length >= 2 && conJefe.every((id) => idsDe({ ...base, propia: true }).indexOf(id) < 0)
  && conJefe.every((id) => idsDe(base).indexOf(id) >= 0),
  "lo de oficina con jefe no le toca a quien ya es su propio jefe (" + conJefe.length + ")");
ok(conCartera.length >= 3 && conCartera.every((id) => idsDe(base).indexOf(id) < 0)
  && conCartera.every((id) => idsDe({ ...base, cartera: 50000 }).indexOf(id) >= 0),
  "lo de la bolsa solo le toca a quien tiene cartera (" + conCartera.length + ")");
ok(idsDe({ ...base, vistos: ids.slice() }).length === 0, "ninguna se repite en la misma vida");

/* --- el guardado --- */
const g = J.sanear({ turno: 4, cola: [9875, 9886, 123456] });
ok(Array.isArray(g.cola) && g.cola.indexOf(9875) >= 0 && g.cola.indexOf(9886) >= 0 && g.cola.indexOf(123456) < 0,
  "un guardado con una decisión rápida en la cola la conserva al recargar");

/* --- cuántas salen en una vida --- */
ok(J.SUSTO_PROB != null && J.SUSTO_PROB >= 0.3 && J.SUSTO_PROB <= 0.36, "la probabilidad por etapa sube de 16% a un tercio (" + J.SUSTO_PROB + ")");
let semilla = 7;
const rnd = () => { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; };
const vidas = 400, conteos = [];
for (let v = 0; v < vidas; v++) {
  const st = { ...base, turno: 0, vistos: [], cartera: 20000, hijos: v % 2, pareja: v % 3 ? "casado" : "solo", propia: v % 5 === 0 };
  let n = 0;
  for (let t = 0; t < 22; t++) {
    st.turno = t;
    if (t >= 2 && rnd() < (J.SUSTO_PROB || 0.16)) {
      const ps = J.sustoPosible(st);
      if (ps.length) { st.vistos.push(ps[Math.floor(rnd() * ps.length)].id); n++; }
    }
  }
  conteos.push(n);
}
const media = conteos.reduce((a, x) => a + x, 0) / vidas;
ok(media >= 5 && media <= 8, "en una vida de 20 a 65 salen unas 6 (media " + media.toFixed(1) + ", mínimo " + Math.min(...conteos) + ", máximo " + Math.max(...conteos) + ")");

/* --- cada una se puede dibujar --- */
const dibuja = (ev) => {
  try {
    let r;
    TR.act(() => { r = TR.create(React.createElement("svg", null, React.createElement(J.EscenaSusto, { tipo: ev.susto, escena: ev.escena, genero: "f", apurado: true }))); });
    const n = r.root.findAll(() => true).length;
    r.unmount();
    return n > 5;
  } catch (e) { return false; }
};
const noDibuja = S.filter((e) => !dibuja(e)).map((e) => e.id);
ok(!noDibuja.length, "las 21 escenas se dibujan" + (noDibuja.length ? " (fallan " + noDibuja.join(", ") + ")" : ""));
const fondos = new Set(nuevos.map((e) => e.escena && e.escena.fondo));
ok(J.FONDOS_SUSTO.length === 7 && [...fondos].every((f) => J.FONDOS_SUSTO.indexOf(f) >= 0),
  "las nuevas usan los siete escenarios (" + [...fondos].join(", ") + ")");
ok(dibuja({ susto: "inventado", escena: { fondo: "luna" } }) && dibuja({ susto: "x" }),
  "un escenario que no existe se dibuja igual, con el de siempre");

try { fs.unlinkSync(tmp); } catch (e) {}
console.log("");
console.log(fallos ? "  " + fallos + " FALLOS" : "  todo en verde");
process.exit(fallos ? 1 : 0);
