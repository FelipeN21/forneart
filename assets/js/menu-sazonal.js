/* =========================================================
   Fornerart — motor dos menus sazonais (Páscoa, Halloween, Black Friday…)
   Cada página carrega os seus dados em assets/data/menus/<menu>.js (const MENU)
   e este arquivo monta cardápio, carrinho, retirada e envio pelo WhatsApp.

   LIGA/DESLIGA: assets/data/eventos.js (ativo + inicio/fim). Fora do ar, a
   página redireciona para o site. Para ver/editar o template, abra com ?preview
   (ex.: pascoa.html?preview).
   ========================================================= */

const MenuSazonal = (() => {
  const params = new URLSearchParams(location.search);
  const preview = params.has("preview");

  // ---- Guarda: roda já no <head>, antes de qualquer coisa aparecer ----
  const noAr = typeof MENU !== "undefined" && typeof eventoNoAr === "function" && eventoNoAr(MENU.slug);
  const visivel = typeof MENU !== "undefined" && (noAr || preview);
  if (!visivel) location.replace("index.html");

  function init() {
    if (!visivel) return;
    const M = MENU;
    const IMG = M.pastaImagens || "assets/img/";
    const brl = Cart.brl;
    const icon = Cart.icon;
    const deadline = M.prazo ? new Date(M.prazo) : null;
    const closed = deadline ? Date.now() > deadline.getTime() : false;
    const cart = Cart.create({ storageKey: `fornerart-${M.slug}-pedido`, products: M.produtos });
    const byId = cart.byId;

    applyContactLinks();

    if (preview) {
      const bar = document.createElement("div");
      bar.className = "preview-bar";
      const ev = (typeof EVENTOS !== "undefined" && EVENTOS[M.slug]) || {};
      bar.innerHTML = noAr
        ? `<strong>Pré-visualização</strong> · este menu está no ar.`
        : `<strong>Pré-visualização</strong> · fora do ar (${ev.ativo ? `no ar de ${ev.inicio} a ${ev.fim}` : "ativo: false"} em assets/data/eventos.js). Clientes não veem esta página.`;
      document.body.prepend(bar);
    }

    // ---------------- Cards ----------------
    const off = (p) => (p.precoDe && p.precoDe > p.price ? Math.round((1 - p.price / p.precoDe) * 100) : 0);

    function priceHTML(p) {
      const de = p.precoDe ? `<s class="price__from">${brl(p.precoDe)}</s>` : "";
      const valor = Number.isInteger(p.price) ? p.price : p.price.toFixed(2).replace(".", ",");
      return `<span class="price">${de}<small>R$</small>${valor}</span>`;
    }
    function controlHTML(p) {
      if (closed || p.soldOut) return `${priceHTML(p)}<span class="muted">${p.soldOut ? "Esgotado" : "Encerrado"}</span>`;
      const q = cart.qty(p.id);
      return priceHTML(p) + (q ? Cart.stepperHTML(p.id, q, p.name) : Cart.addButtonHTML(p.id, p.name));
    }
    function mediaHTML(p) {
      if (!p.img) return `<div class="prod__ph" aria-hidden="true"><span>${p.emoji || "✦"}</span><small>foto em breve</small></div>`;
      const inside = p.imgInside
        ? `<img class="prod__alt" src="${IMG + p.imgInside}" alt="" loading="lazy" />
           <button type="button" class="peek" data-peek aria-pressed="false">Ver por dentro</button>` : "";
      return `<img src="${IMG + p.img}" alt="${p.alt || p.name}" loading="lazy" />${inside}`;
    }
    function cardHTML(p) {
      const flip = p.imgInside ? " prod--flip" : "";
      const wide = p.wide ? " prod--wide" + (p.reverse ? " prod--reverse" : "") : "";
      const pct = off(p);
      const badge = pct ? `<span class="badge badge--off">−${pct}%</span>`
        : p.weight ? `<span class="badge">${icon("scale")} ≈ ${p.weight}</span>`
        : p.tag ? `<span class="badge">${p.tag}</span>` : "";
      return `
        <article class="prod${flip}${wide}" id="p-${p.id}">
          <div class="prod__media">${mediaHTML(p)}${badge}</div>
          <div class="prod__body">
            <h3 class="prod__name">${p.name}</h3>
            <p class="prod__desc">${p.desc}</p>
            <div class="prod__foot" data-foot="${p.id}">${controlHTML(p)}</div>
          </div>
        </article>`;
    }
    document.querySelectorAll("[data-category]").forEach((grid) => {
      grid.innerHTML = M.produtos.filter((p) => p.category === grid.dataset.category).map(cardHTML).join("");
    });

    document.addEventListener("click", (e) => {
      const peek = e.target.closest("[data-peek]");
      if (!peek) return;
      const card = peek.closest(".prod");
      const on = card.classList.toggle("is-inside");
      peek.setAttribute("aria-pressed", String(on));
      peek.textContent = on ? "Ver inteiro" : "Ver por dentro";
    });

    // ---------------- + / − ----------------
    const countBtn = document.querySelector(".cart-btn");
    const toast = Cart.makeToast(document.querySelector("[data-toast]"));
    document.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-inc]");
      const dec = e.target.closest("[data-dec]");
      if (inc) {
        const id = inc.dataset.inc;
        const wasEmpty = !cart.qty(id);
        cart.inc(id);
        Cart.bump(countBtn);
        if (wasEmpty && !inc.closest(".drawer")) toast(`${byId[id].name} adicionado ✦`);
        document.querySelector(`[data-foot="${id}"] [data-inc]`)?.focus({ preventScroll: true });
      } else if (dec) {
        const id = dec.dataset.dec;
        cart.dec(id);
        (document.querySelector(`[data-foot="${id}"] [data-dec]`) || document.querySelector(`[data-foot="${id}"] [data-inc]`))?.focus({ preventScroll: true });
      }
    });

    // ---------------- Render ----------------
    const $ = (s) => document.querySelector(s);
    const $count = $("[data-cart-count]");
    const $bar = $("[data-cartbar]");
    const $lines = $("[data-cart-lines]");
    const $checkout = $("[data-checkout]");
    const drawer = document.getElementById("cart");

    function render() {
      const n = cart.count();
      M.produtos.forEach((p) => {
        const foot = document.querySelector(`[data-foot="${p.id}"]`);
        if (foot) foot.innerHTML = controlHTML(p);
      });
      $count.textContent = n;
      $count.hidden = n === 0;
      $bar.hidden = n === 0 || drawer.open;
      $("[data-cart-summary]").textContent = `${n} ${n === 1 ? "item" : "itens"}`;
      document.querySelectorAll("[data-cart-total]").forEach((el) => (el.textContent = brl(cart.total() || 0)));
      $("[data-cart-empty]").hidden = n > 0;
      $checkout.hidden = n === 0 || closed;
      $lines.innerHTML = cart.entries().map(({ product: p, qty: q }) => `<li class="line">
          ${p.img ? `<img src="${IMG + p.img}" alt="" />` : `<span class="line__ph" aria-hidden="true">${p.emoji || "✦"}</span>`}
          <div><div class="line__name">${p.name}</div><div class="line__price">${q > 1 ? `${q} × ${brl(p.price)} = ${brl(p.price * q)}` : brl(p.price)}</div></div>
          ${Cart.stepperHTML(p.id, q, p.name)}
        </li>`).join("");
    }
    cart.onChange(render);
    Cart.wireDrawer(drawer, document.querySelectorAll("[data-open-cart]"), () => ($bar.hidden = true));
    drawer.addEventListener("close", render);

    // ---------------- Retirada: datas da lista + horários livres ----------------
    const f = $checkout.elements;
    const R = M.retirada;
    const janela = { abertura: R.abertura, fechamento: R.fechamento };
    const livres = (data) => Agenda.slots(data, new Date(), janela);
    const datasLivres = () => R.datas.filter((d) => livres(d).length);

    function fillDatas() {
      const keep = f.data.value;
      const ds = datasLivres();
      f.data.innerHTML = (ds.length > 1 ? `<option value="">Escolha o dia</option>` : "") +
        ds.map((d) => `<option value="${d}">${Agenda.label(d)}</option>`).join("");
      if (!ds.length) f.data.innerHTML = `<option value="">Sem datas livres</option>`;
      f.data.disabled = ds.length < 2;
      if (ds.includes(keep)) f.data.value = keep;
      fillHorarios();
    }
    function fillHorarios() {
      const keep = f.horario.value;
      const free = f.data.value ? livres(f.data.value) : [];
      f.horario.innerHTML = `<option value="">${f.data.value ? (free.length ? "Escolha o horário" : "Sem horários livres") : "Escolha o dia primeiro"}</option>` +
        free.map((t) => `<option value="${t}">${t}</option>`).join("");
      f.horario.disabled = !free.length;
      if (free.includes(keep)) f.horario.value = keep;
    }
    f.data.addEventListener("change", fillHorarios);
    fillDatas();
    document.querySelectorAll("[data-open-cart]").forEach((b) => b.addEventListener("click", fillDatas));

    // ---------------- Envio pelo WhatsApp ----------------
    $checkout.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = f.nome.value.trim();
      const nomeOk = nome.split(/\s+/).filter(Boolean).length >= 2;
      f.nome.closest(".field").classList.toggle("is-invalid", !nomeOk);
      if (!nomeOk) return f.nome.focus();

      fillHorarios();
      const dataOk = datasLivres().includes(f.data.value);
      const horaOk = dataOk && livres(f.data.value).includes(f.horario.value);
      f.data.closest(".field").classList.toggle("is-invalid", !dataOk);
      f.horario.closest(".field").classList.toggle("is-invalid", dataOk && !horaOk);
      if (!dataOk) return f.data.focus();
      if (!horaOk) return f.horario.focus();

      const obs = f.obs.value.trim();
      const msg = [
        M.mensagem,
        "",
        ...cart.entries().map(({ product: p, qty: q }) => `• ${q}x ${p.name} — ${brl(p.price * q)}`),
        "",
        `*Total: ${brl(cart.total())}*`,
        "",
        `Nome: ${nome}`,
        `Retirada: ${Agenda.label(f.data.value, f.horario.value)}`,
        obs ? `Obs.: ${obs}` : null,
        "",
        "Aguardo a confirmação 💙",
      ].filter((l) => l !== null).join("\n");

      const url = waLink(msg);
      window.open(url, "_blank", "noopener");
      Cart.finishOrder({ cart, form: $checkout, drawer, url });
      fillDatas();
    });

    // ---------------- Prazo ----------------
    const $deadline = $("[data-deadline]");
    if ($deadline && deadline) {
      const days = Math.ceil((deadline - Date.now()) / 86400000);
      $deadline.hidden = false;
      if (closed) {
        $deadline.textContent = "Encomendas encerradas — obrigado!";
        $deadline.classList.add("is-closed");
      } else if (days <= 1) {
        $deadline.textContent = "Último dia para encomendar!";
      } else {
        $deadline.textContent = `Faltam ${days} dias para o fim das encomendas`;
      }
    }

    // ---------------- Sub-navegação ativa + entrada dos cards ----------------
    const links = [...document.querySelectorAll(".subnav__link")];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
    const track = $(".subnav__inner");
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => {
          const on = a.getAttribute("href") === `#${en.target.id}`;
          if (on === a.classList.contains("is-active")) return;
          a.classList.toggle("is-active", on);
          if (on && track.scrollWidth > track.clientWidth) {
            track.scrollTo({ left: a.offsetLeft - (track.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
          }
        });
      }), { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach((s) => s && spy.observe(s));

      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
        setTimeout(() => en.target.classList.remove("reveal", "is-visible"), 900);
      }), { threshold: 0.12 });
      document.querySelectorAll(".prod, .steps li, .info__card").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
    }

    render();

    if (location.hash) {
      const target = document.querySelector(location.hash);
      const go = () => target && target.scrollIntoView({ block: "start", behavior: "instant" });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
      window.addEventListener("load", go, { once: true });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
  return { noAr };
})();
