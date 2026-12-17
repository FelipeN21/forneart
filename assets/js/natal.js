/* =========================================================
   Fornerart — Menu de Natal 2026
   ========================================================= */

/* Os dados do menu (produtos, prazo e retirada) ficam em assets/data/menus/natal.js (const MENU),
   para poderem ser editados sem mexer neste código (inclusive pelo Editor do Cardápio). */
const ORDER_DEADLINE = new Date(MENU.prazo);
const RETIRADA_NATAL = { data: MENU.retirada.datas[0], abertura: MENU.retirada.abertura, fechamento: MENU.retirada.fechamento };
const PRODUCTS = MENU.produtos;

(function () {
  // Fora do ar (assets/data/eventos.js): mostra só o aviso de "volta em breve".
  if (typeof eventoNoAr === "function" && !eventoNoAr("natal")) {
    document.body.classList.add("is-offseason");
    document.querySelector("[data-offseason]").hidden = false;
    document.title = "Menu de Natal · volta em breve | Fornerart";
    applyContactLinks();
    return;
  }

  const IMG = MENU.pastaImagens || "assets/img/natal/";
  const brl = Cart.brl;
  const closed = Date.now() > ORDER_DEADLINE.getTime();
  const cart = Cart.create({ storageKey: "fornerart-natal-pedido", products: PRODUCTS });
  const byId = cart.byId;

  applyContactLinks();

  // ---------------- Cards de produto ----------------
  const icon = Cart.icon;

  function controlHTML(p) {
    const price = `<span class="price"><small>R$</small>${p.price}</span>`;
    if (closed || p.soldOut) return `${price}<span class="muted">${p.soldOut ? "Esgotado" : "Encerrado"}</span>`;
    const q = cart.qty(p.id);
    return price + (q ? Cart.stepperHTML(p.id, q, p.name) : Cart.addButtonHTML(p.id, p.name));
  }

  function cardHTML(p) {
    const flip = p.imgInside ? " prod--flip" : "";
    const wide = p.wide ? " prod--wide" + (p.reverse ? " prod--reverse" : "") : "";
    const badge = p.weight
      ? `<span class="badge">${icon("scale")} ≈ ${p.weight}</span>`
      : p.tag ? `<span class="badge">${p.tag}</span>` : "";
    const inside = p.imgInside
      ? `<img class="prod__alt" src="${IMG + p.imgInside}" alt="" loading="lazy" />
         <button type="button" class="peek" data-peek aria-pressed="false">Ver por dentro</button>`
      : "";
    return `
      <article class="prod${flip}${wide}" id="p-${p.id}">
        <div class="prod__media">
          <img src="${IMG + p.img}" alt="${p.alt}" loading="lazy" />
          ${inside}
          ${badge}
        </div>
        <div class="prod__body">
          <h3 class="prod__name">${p.name}</h3>
          <p class="prod__desc">${p.desc}</p>
          <div class="prod__foot" data-foot="${p.id}">${controlHTML(p)}</div>
        </div>
      </article>`;
  }

  document.querySelectorAll("[data-category]").forEach((grid) => {
    grid.innerHTML = PRODUCTS.filter((p) => p.category === grid.dataset.category).map(cardHTML).join("");
  });

  // "Ver por dentro" (telas de toque)
  document.addEventListener("click", (e) => {
    const peek = e.target.closest("[data-peek]");
    if (!peek) return;
    const card = peek.closest(".prod");
    const on = card.classList.toggle("is-inside");
    peek.setAttribute("aria-pressed", String(on));
    peek.textContent = on ? "Ver inteiro" : "Ver por dentro";
  });

  // + / − (cards e gaveta)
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

  // ---------------- Render geral ----------------
  const $count = document.querySelector("[data-cart-count]");
  const $bar = document.querySelector("[data-cartbar]");
  const $summary = document.querySelector("[data-cart-summary]");
  const $totals = document.querySelectorAll("[data-cart-total]");
  const $lines = document.querySelector("[data-cart-lines]");
  const $empty = document.querySelector("[data-cart-empty]");
  const $checkout = document.querySelector("[data-checkout]");
  const drawer = document.getElementById("cart");

  function render() {
    const n = cart.count();
    PRODUCTS.forEach((p) => {
      const foot = document.querySelector(`[data-foot="${p.id}"]`);
      if (foot) foot.innerHTML = controlHTML(p);
    });
    $count.textContent = n;
    $count.hidden = n === 0;
    $bar.hidden = n === 0 || drawer.open;
    $summary.textContent = `${n} ${n === 1 ? "item" : "itens"}`;
    $totals.forEach((el) => (el.textContent = brl(cart.total() || 0)));
    $empty.hidden = n > 0;
    $checkout.hidden = n === 0 || closed;
    $lines.innerHTML = cart.entries().map(({ product: p, qty: q }) => `<li class="line">
        <img src="${IMG + p.img}" alt="" />
        <div><div class="line__name">${p.name}</div><div class="line__price">${q > 1 ? `${q} × ${brl(p.price)} = ${brl(p.price * q)}` : brl(p.price)}</div></div>
        ${Cart.stepperHTML(p.id, q, p.name)}
      </li>`).join("");
  }
  cart.onChange(render);

  // ---------------- Gaveta ----------------
  Cart.wireDrawer(drawer, document.querySelectorAll("[data-open-cart]"), () => ($bar.hidden = true));
  drawer.addEventListener("close", render);

  // ---------------- Horário da retirada (dia fixo: 22/12) ----------------
  const f = $checkout.elements;
  const R = RETIRADA_NATAL;
  document.querySelector("[data-natal-date]").textContent = Agenda.label(R.data);
  const natalSlots = () => Agenda.slots(R.data, new Date(), R);
  function fillHorarios() {
    const keep = f.horario.value;
    const free = natalSlots();
    f.horario.innerHTML = `<option value="">${free.length ? "Escolha o horário" : "Sem horários livres"}</option>` +
      free.map((t) => `<option value="${t}">${t}</option>`).join("");
    f.horario.disabled = !free.length;
    if (free.includes(keep)) f.horario.value = keep;
  }
  fillHorarios();
  // ao abrir o pedido, recalcula (o "agora" muda enquanto a página fica aberta)
  document.querySelectorAll("[data-open-cart]").forEach((b) => b.addEventListener("click", fillHorarios));

  // ---------------- Envio pelo WhatsApp ----------------
  $checkout.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = f.nome.value.trim();
    const nomeOk = nome.split(/\s+/).filter(Boolean).length >= 2;
    f.nome.closest(".field").classList.toggle("is-invalid", !nomeOk);
    if (!nomeOk) return f.nome.focus();

    fillHorarios();
    const horaOk = natalSlots().includes(f.horario.value);
    f.horario.closest(".field").classList.toggle("is-invalid", !horaOk);
    if (!horaOk) return f.horario.focus();

    const linhas = cart.entries().map(({ product: p, qty: q }) => `• ${q}x ${p.name} — ${brl(p.price * q)}`);
    const obs = f.obs.value.trim();
    const msg = [
      "Olá! Quero encomendar do *Menu de Natal 2026* 🎄",
      "",
      ...linhas,
      "",
      `*Total: ${brl(cart.total())}*`,
      "",
      `Nome: ${nome}`,
      `Retirada: ${Agenda.label(R.data, f.horario.value)}`,
      obs ? `Obs.: ${obs}` : null,
      "",
      "Aguardo a confirmação 💙",
    ].filter((l) => l !== null).join("\n");

    const url = waLink(msg);
    window.open(url, "_blank", "noopener");
    Cart.finishOrder({ cart, form: $checkout, drawer, url });
    fillHorarios();
  });

  // ---------------- Prazo ----------------
  const $deadline = document.querySelector("[data-deadline]");
  if ($deadline) {
    const days = Math.ceil((ORDER_DEADLINE - Date.now()) / 86400000);
    $deadline.hidden = false;
    if (closed) {
      $deadline.textContent = "Encomendas encerradas — obrigado por fazer parte do nosso primeiro Natal!";
      $deadline.classList.add("is-closed");
    } else if (days <= 1) {
      $deadline.textContent = "Último dia para encomendar!";
    } else {
      $deadline.textContent = `Faltam ${days} dias para o fim das encomendas`;
    }
  }

  // ---------------- Sub-navegação ativa ----------------
  const links = [...document.querySelectorAll(".subnav__link")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  const subnavTrack = document.querySelector(".subnav__inner");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => {
          const on = a.getAttribute("href") === `#${en.target.id}`;
          if (on === a.classList.contains("is-active")) return;
          a.classList.toggle("is-active", on);
          // Rola SÓ a barra de categorias na horizontal (scrollIntoView também
          // rolaria a página inteira e brigaria com a rolagem do usuário).
          if (on && subnavTrack.scrollWidth > subnavTrack.clientWidth) {
            const left = a.offsetLeft - (subnavTrack.clientWidth - a.offsetWidth) / 2;
            subnavTrack.scrollTo({ left, behavior: "smooth" });
          }
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => s && spy.observe(s));

    // entrada suave dos cards
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      io.unobserve(en.target);
      setTimeout(() => en.target.classList.remove("reveal", "is-visible"), 900);
    }), { threshold: 0.12 });
    document.querySelectorAll(".prod, .steps li, .info__card").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }

  render();

  // Links com âncora (ex.: natal.html#chocotones): o cardápio é montado por JS e as
  // fontes chegam depois, então refaz a rolagem quando o layout estabiliza.
  if (location.hash) {
    const target = document.querySelector(location.hash);
    const go = () => target && target.scrollIntoView({ block: "start", behavior: "instant" });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
    window.addEventListener("load", go, { once: true });
  }
})();
