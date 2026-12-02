/* =========================================================
   Fornerart — lógica da agenda (datas e horários disponíveis)
   Os dados editáveis ficam em assets/data/agenda.js (AGENDA).
   ========================================================= */

const Agenda = (() => {
  const cfg = Object.assign(
    { abertura: "09:00", fechamento: "20:00", intervaloMinutos: 30, diasDaSemanaFechados: [], diasFechados: [], horariosBloqueados: [] },
    typeof AGENDA !== "undefined" ? AGENDA : {}
  );

  const pad = (n) => String(n).padStart(2, "0");
  const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fromMin = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
  const at = (date, time = "00:00") => {
    const [y, mo, d] = date.split("-").map(Number);
    const [h, mi] = time.split(":").map(Number);
    return new Date(y, mo - 1, d, h, mi);
  };

  /** Dia inteiro fechado (lista de dias ou dia da semana fixo). */
  function dayClosed(date) {
    return cfg.diasFechados.includes(date) || cfg.diasDaSemanaFechados.includes(at(date).getDay());
  }

  /**
   * Horários livres em um dia, a partir de `earliest` (Date).
   * `janela` opcional ({ abertura, fechamento }) troca o horário padrão (ex.: retirada do Natal).
   */
  function slots(date, earliest, janela = {}) {
    if (!date) return [];
    const blocks = cfg.horariosBloqueados
      .filter((b) => b.data === date)
      .map((b) => [toMin(b.inicio), toMin(b.fim)]);
    const step = Math.max(5, cfg.intervaloMinutos || 30);
    const ini = toMin(janela.abertura || cfg.abertura);
    const fim = toMin(janela.fechamento || cfg.fechamento);

    // Faixas [de, até] (inclusive) dentro deste dia do calendário.
    const faixas = [];
    if (fim > ini) {
      if (!dayClosed(date)) faixas.push([ini, fim]);
    } else {
      // Expediente vira a madrugada: 00:00 até o fechamento pertence ao expediente do dia anterior.
      const ontem = at(date); ontem.setDate(ontem.getDate() - 1);
      if (!dayClosed(isoDate(ontem))) faixas.push([0, fim]);
      if (!dayClosed(date)) faixas.push([ini, 24 * 60 - 1]);
    }

    const out = [];
    for (const [de, ate] of faixas) {
      for (let t = de; t <= ate; t += step) {
        if (blocks.some(([a, b]) => t >= a && t < b)) continue;
        const hhmm = fromMin(t);
        if (at(date, hhmm) < earliest) continue;
        out.push(hhmm);
      }
    }
    return out;
  }

  /** Horário da madrugada de um expediente que passa da meia-noite (ex.: 01:00 com loja das 11h às 2h). */
  function madrugada(hhmm) {
    const ini = toMin(cfg.abertura), fim = toMin(cfg.fechamento);
    return fim <= ini && toMin(hhmm) <= fim;
  }

  /** Primeiro dia com horário livre a partir de `earliest`. */
  function firstDate(earliest, maxDays = 180) {
    const d = new Date(earliest);
    for (let i = 0; i < maxDays; i++) {
      const iso = isoDate(d);
      if (slots(iso, earliest).length) return iso;
      d.setDate(d.getDate() + 1);
    }
    return null;
  }

  /** "terça-feira, 22/12 às 15:00" */
  function label(date, time) {
    const dia = at(date).toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" });
    return time ? `${dia} às ${time}` : dia;
  }

  /**
   * Liga um <input type="date"> + <select> de horário.
   * getEarliest(): Date mínima permitida (recalculada a cada uso, pois o tempo passa).
   * Retorna { refresh, validate } — validate() devolve { ok, date, time, error, field }.
   */
  function bindPicker({ dateInput, timeSelect, getEarliest, onHint }) {
    function fill(options, placeholder, disabled) {
      timeSelect.innerHTML = `<option value="">${placeholder}</option>` +
        options.map((t) => `<option value="${t}">${t}${madrugada(t) ? " (madrugada)" : ""}</option>`).join("");
      timeSelect.disabled = disabled;
    }

    function refresh() {
      const earliest = getEarliest();
      dateInput.min = isoDate(earliest);
      const date = dateInput.value;
      const keep = timeSelect.value;
      if (!date) { fill([], "Escolha o dia", true); onHint && onHint(""); return; }
      if (date < dateInput.min) { fill([], "Data indisponível", true); onHint && onHint("Essa data é anterior ao prazo mínimo."); return; }
      if (dayClosed(date)) { fill([], "Fechado neste dia", true); onHint && onHint("A loja não abre nesse dia — escolha outra data."); return; }
      const free = slots(date, earliest);
      if (!free.length) { fill([], "Sem horários neste dia", true); onHint && onHint("Não há mais horários livres nesse dia — escolha outra data."); return; }
      fill(free, "Escolha o horário", false);
      if (free.includes(keep)) timeSelect.value = keep;
      onHint && onHint("");
    }

    function validate() {
      refresh();
      const date = dateInput.value;
      const time = timeSelect.value;
      if (!date || timeSelect.disabled && !time) return { ok: false, field: dateInput, error: "Escolha uma data disponível." };
      if (!time) return { ok: false, field: timeSelect, error: "Escolha um horário." };
      if (at(date, time) < getEarliest()) return { ok: false, field: timeSelect, error: "Esse horário não está mais disponível." };
      return { ok: true, date, time };
    }

    dateInput.addEventListener("change", refresh);
    dateInput.addEventListener("input", refresh);
    refresh();
    return { refresh, validate };
  }

  return { cfg, isoDate, at, dayClosed, slots, firstDate, label, bindPicker };
})();
