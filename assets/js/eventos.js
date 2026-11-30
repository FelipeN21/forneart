/* =========================================================
   Fornerart — lógica dos eventos (lê assets/data/eventos.js)
   ========================================================= */

/** Data de "hoje" (ou a de ?hoje=AAAA-MM-DD, para testes). */
function hojeEventos() {
  const teste = new URLSearchParams(location.search).get("hoje");
  return teste ? new Date(teste + "T12:00:00") : new Date();
}

/** true se o evento está ligado (ativo) e hoje está entre inicio e fim (inclusive). */
function eventoNoAr(slug, agora = hojeEventos()) {
  const ev = typeof EVENTOS !== "undefined" && EVENTOS[slug];
  if (!ev || !ev.ativo) return false;
  const p = (n) => String(n).padStart(2, "0");
  const iso = `${agora.getFullYear()}-${p(agora.getMonth() + 1)}-${p(agora.getDate())}`;
  const anual = ev.inicio.length === 5;
  const hoje = anual ? iso.slice(5) : iso;
  const { inicio, fim } = ev;
  // datas anuais podem virar o ano (ex.: 12-20 até 01-10)
  return anual && inicio > fim ? hoje >= inicio || hoje <= fim : hoje >= inicio && hoje <= fim;
}
