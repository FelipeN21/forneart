/* =========================================================
   Fornerart — interações da página inicial
   WhatsApp, telefone e iFood ficam em assets/js/config.js
   ========================================================= */

/**
 * ✏️ AVALIAÇÕES DO IFOOD (copiadas do app/site do iFood)
 * A seção só aparece no site quando houver pelo menos uma avaliação aqui.
 * Exemplo de item:
 *   { name: "Maria", text: "Melhor cookie de BH!", stars: 5, date: "nov/2026" },
 * IFOOD_RATING: nota geral (ex. "4,9") e IFOOD_RATING_COUNT: total de avaliações (ex. 120).
 * Deixe vazio ("" / 0) para não mostrar o resumo.
 */
const REVIEWS = [
  { name: "Carla", text: "Mil folhas de morango delicioso, as folhas tava bem crocantes, morangos frescos e os cremes muito gostosos.", stars: 5, date: "20/11/2026" },
  { name: "Mariana", text: "Maravilhosas as sobremesas, gostei muito. Doce na medida certa. Virei cliente. Foi ótimo quebrar a dieta com vcs...kkk", stars: 5, date: "12/11/2026" },
  { name: "Lucas", text: "O bolo nuvem é MARAVILHOSO", stars: 5, date: "27/11/2026" },
  { name: "João", text: "Sobremesa fantástica. Excelente sabor. Surpreendeu muito", stars: 5, date: "12/11/2026" },
  { name: "Priscila", text: "Cookies PERFEITOS.", stars: 5, date: "14/11/2026" },
  { name: "Luiza", text: "Pedi o bolo nuvem e estava uma delícia", stars: 5, date: "27/11/2026" },
];
const IFOOD_RATING = "";
const IFOOD_RATING_COUNT = 0;

(function () {
  // ---- Avaliações ----
  const reviewsSection = document.getElementById("avaliacoes");
  if (reviewsSection && REVIEWS.length) {
    const grid = document.getElementById("reviews-grid");
    REVIEWS.forEach((r) => {
      const stars = Math.max(1, Math.min(5, r.stars || 5));
      const card = document.createElement("figure");
      card.className = "review";
      card.innerHTML = `
        <div class="review__stars" aria-label="${stars} de 5 estrelas">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</div>
        <blockquote class="review__text"></blockquote>
        <figcaption class="review__meta">
          <span class="review__avatar" aria-hidden="true"></span>
          <span><strong class="review__name"></strong><small class="review__date"></small></span>
          <span class="review__badge">iFood</span>
        </figcaption>`;
      // textContent evita que o texto colado seja interpretado como HTML
      card.querySelector(".review__text").textContent = `“${r.text}”`;
      card.querySelector(".review__name").textContent = r.name || "Cliente iFood";
      card.querySelector(".review__date").textContent = r.date || "";
      card.querySelector(".review__avatar").textContent = (r.name || "C").trim().charAt(0).toUpperCase();
      grid.appendChild(card);
    });
    if (IFOOD_RATING) {
      const summary = reviewsSection.querySelector(".reviews__summary");
      summary.textContent = `★ ${IFOOD_RATING} no iFood` + (IFOOD_RATING_COUNT ? ` · ${IFOOD_RATING_COUNT} avaliações` : "");
      summary.hidden = false;
    }
    reviewsSection.hidden = false;
  }

  // ---- Links do WhatsApp / iFood / telefone (definidos em config.js) ----
  applyContactLinks();

  // ---- Natal fora do ar (assets/data/eventos.js): remove faixa, link, destaque, filtro e cards ----
  if (typeof eventoNoAr === "function" && !eventoNoAr("natal")) {
    document.querySelectorAll("[data-natal]").forEach((el) => el.remove());
  }

  // ---- Faixa sazonal: esconde depois da data ----
  document.querySelectorAll("[data-until]").forEach((el) => {
    if (Date.now() > new Date(el.dataset.until).getTime()) el.hidden = true;
  });

  // ---- Cardápio: monta as fileiras a partir de assets/data/cardapio.js ----
  const IMG_CARDAPIO = "assets/img/cardapio/";
  const secoes = typeof CARDAPIO !== "undefined" ? CARDAPIO : [];
  const products = secoes.flatMap((s) => s.itens).map((i) => ({
    id: i.id, name: i.nome, img: IMG_CARDAPIO + i.img, price: typeof i.preco === "number" ? i.preco : null,
    desc: i.desc, serve: i.serve, tag: i.tag, novidade: i.novidade, esgotado: i.esgotado,
  }));
  const $menu = document.querySelector("[data-menu]");
  const fmtBRL = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  function cardHTML(p) {
    const tag = p.tag ? `<span class="tag tag--hot">${p.tag}</span>` : p.novidade ? `<span class="tag">Novidade</span>` : "";
    const serve = p.serve ? `<p class="card__serve">Serve ${p.serve} ${p.serve > 1 ? "pessoas" : "pessoa"}</p>` : "";
    return `<article class="card" data-id="${p.id}">
        <div class="card__media"><img src="${p.img}" alt="${p.name}" loading="lazy" width="800" height="734" />${tag}</div>
        <div class="card__body">
          <h4 class="card__title"><button type="button" class="card__open" aria-haspopup="dialog">${p.name}</button></h4>
          <p class="card__desc">${p.desc}</p>
          ${serve}
          <div class="card__foot" data-foot="${p.id}">${p.price != null ? `<span class="card__price">${fmtBRL(p.price)}</span>` : ""}</div>
        </div>
      </article>`;
  }
  function rowHTML(id, nome, sub, itens) {
    return `<section class="menu-row" id="cat-${id}" aria-labelledby="t-${id}">
        <header class="menu-row__head">
          <div><h3 class="menu-row__title" id="t-${id}">${nome}</h3>${sub ? `<p class="menu-row__sub">${sub}</p>` : ""}</div>
          <div class="menu-row__arrows" aria-hidden="true">
            <button type="button" tabindex="-1" data-scroll="-1">‹</button><button type="button" tabindex="-1" data-scroll="1">›</button>
          </div>
        </header>
        <div class="menu-row__track">${itens.map(cardHTML).join("")}</div>
      </section>`;
  }
  if ($menu && secoes.length) {
    const byId = Object.fromEntries(products.map((p) => [p.id, p]));
    const novidades = products.filter((p) => p.novidade);
    const html = (novidades.length ? rowHTML("novidades", "Novidades", "Acabaram de sair do forno.", novidades) : "") +
      secoes.map((s) => rowHTML(s.id, s.nome, s.sub, s.itens.map((i) => byId[i.id]))).join("");
    const ancora = document.getElementById("cat-encomenda");
    ancora ? ancora.insertAdjacentHTML("beforebegin", html) : $menu.insertAdjacentHTML("beforeend", html);

    // setas das fileiras (computador)
    $menu.addEventListener("click", (e) => {
      const b = e.target.closest("[data-scroll]");
      if (!b) return;
      const track = b.closest(".menu-row").querySelector(".menu-row__track");
      track.scrollBy({ left: Number(b.dataset.scroll) * track.clientWidth * 0.85, behavior: "smooth" });
    });

    // atalhos para cada fileira
    const $nav = document.querySelector("[data-menu-nav]");
    $nav.innerHTML = [...$menu.querySelectorAll(".menu-row")].map((r) =>
      `<a class="chip" href="#${r.id}">${r.querySelector(".menu-row__title").textContent}</a>`).join("");
  }

  // ---- Pedido (carrinho) ----
  if (products.length && typeof Cart !== "undefined") {
    const cart = Cart.create({ storageKey: "fornerart-pedido", products });
    const brl = Cart.brl;
    const toast = Cart.makeToast(document.querySelector("[data-toast]"));
    const cartBtn = document.querySelector(".cart-btn");
    const drawer = document.getElementById("cart");
    const $ = (sel) => document.querySelector(sel);
    const $count = $("[data-cart-count]");
    const $bar = $("[data-cartbar]");
    const $lines = $("[data-cart-lines]");
    const $checkout = $("[data-checkout]");
    const waFloat = $(".wa-float");

    const priceTag = (p) => (p.price != null ? `<span class="card__price">${brl(p.price)}</span>` : "");

    function render() {
      const n = cart.count();
      const total = cart.total();
      products.forEach((p) => {
        const q = cart.qty(p.id);
        const ctrl = p.esgotado ? `<span class="card__soldout">Esgotado</span>`
          : q ? Cart.stepperHTML(p.id, q, p.name) : Cart.addButtonHTML(p.id, p.name, "Adicionar");
        // o mesmo produto pode aparecer em duas fileiras (ex.: Novidades)
        document.querySelectorAll(`[data-foot="${p.id}"]`).forEach((foot) => (foot.innerHTML = priceTag(p) + ctrl));
      });
      $count.textContent = n;
      $count.hidden = n === 0;
      $bar.hidden = n === 0 || drawer.open;
      if (waFloat) waFloat.hidden = n > 0 && !drawer.open; // a barra do pedido ocupa o lugar do botão
      $("[data-cart-summary]").textContent = `${n} ${n === 1 ? "item" : "itens"} no pedido`;
      $("[data-cart-total-label]").textContent = total != null ? brl(total) : "valores no atendimento";
      $("[data-cart-empty]").hidden = n > 0;
      $checkout.hidden = n === 0;
      $("[data-total-row]").hidden = total == null;
      $("[data-total-hint]").hidden = total != null;
      if (total != null) $("[data-cart-total]").textContent = brl(total);
      $lines.innerHTML = cart.entries().map(({ product: p, qty: q }) => `<li class="line">
          <img src="${p.img}" alt="" />
          <div><div class="line__name">${p.name}</div>${
            p.price != null ? `<div class="line__price">${q > 1 ? `${q} × ${brl(p.price)} = ${brl(p.price * q)}` : brl(p.price)}</div>` : ""
          }</div>
          ${Cart.stepperHTML(p.id, q, p.name)}
        </li>`).join("");
    }
    cart.onChange(render);

    document.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-inc]");
      const dec = e.target.closest("[data-dec]");
      if (inc) {
        const id = inc.dataset.inc;
        const wasEmpty = !cart.qty(id);
        cart.inc(id);
        Cart.bump(cartBtn);
        if (wasEmpty && !inc.closest(".drawer")) toast(`${cart.byId[id].name} no pedido ✦`);
        const foot = inc.closest("[data-foot]");
        if (foot) foot.querySelector("[data-inc]")?.focus({ preventScroll: true });
      } else if (dec) {
        const id = dec.dataset.dec;
        const foot = dec.closest("[data-foot]");
        cart.dec(id);
        if (foot) (foot.querySelector("[data-dec]") || foot.querySelector("[data-inc]"))?.focus({ preventScroll: true });
      }
    });

    // ---- Detalhes do produto: o card ampliado em um modal ----
    const pm = document.getElementById("produto");
    if (pm && $menu) {
      const pmEl = (k) => pm.querySelector(`[data-pm-${k}]`);
      let atual = null;
      const syncCartLink = () => { pmEl("cart").hidden = !atual || !cart.qty(atual); };

      function openProduct(id) {
        const p = cart.byId[id];
        if (!p) return;
        atual = id;
        const img = pmEl("img");
        img.src = p.img;
        img.alt = p.name;
        const tag = p.tag || (p.novidade ? "Novidade" : "");
        pmEl("tag").textContent = tag;
        pmEl("tag").hidden = !tag;
        pmEl("tag").classList.toggle("tag--hot", !!p.tag);
        pmEl("title").textContent = p.name;
        pmEl("serve").textContent = p.serve ? `Serve ${p.serve} ${p.serve > 1 ? "pessoas" : "pessoa"}` : "";
        pmEl("serve").hidden = !p.serve;
        pmEl("desc").textContent = p.desc || "";
        pmEl("foot").dataset.foot = id; // render() preenche preço + Adicionar/quantidade, como nos cards
        render();
        syncCartLink();
        if (typeof pm.showModal === "function") pm.showModal(); else pm.setAttribute("open", "");
        pm.querySelector(".pmodal__body").scrollTop = 0;
        pm.scrollTop = 0;
      }

      // clique em qualquer parte do card (menos nos botões de pedido) abre os detalhes
      $menu.addEventListener("click", (e) => {
        const card = e.target.closest(".card[data-id]");
        if (!card || e.target.closest("[data-foot]")) return;
        openProduct(card.dataset.id);
      });
      pm.addEventListener("click", (e) => { if (e.target === pm) pm.close(); });
      pm.addEventListener("close", () => { delete pmEl("foot").dataset.foot; atual = null; });
      pmEl("cart").addEventListener("click", () => pm.close());
      cart.onChange(syncCartLink);
    }

    Cart.wireDrawer(drawer, document.querySelectorAll("[data-open-cart]"), render);
    drawer.addEventListener("close", render);
    document.querySelectorAll("[data-close-cart]").forEach((a) => a.addEventListener("click", () => drawer.close()));

    // data + horário: hoje em diante, só horários futuros, respeitando a agenda (assets/data/agenda.js)
    const f = $checkout.elements;
    const $hint = $("[data-date-hint]");
    const picker = Agenda.bindPicker({
      dateInput: f.data,
      timeSelect: f.horario,
      getEarliest: () => new Date(),
      onHint: (msg) => { $hint.textContent = msg; $hint.hidden = !msg; },
    });
    document.querySelectorAll("[data-open-cart]").forEach((b) => b.addEventListener("click", picker.refresh));

    // "O quanto antes" (padrão, como no iFood) ou "Agendar dia e horário"
    const $agendar = $("[data-agendar]");
    const agendado = () => f.quando.value === "agendar";
    const syncQuando = () => {
      $agendar.hidden = !agendado();
      if (!agendado()) {
        $hint.hidden = true;
        f.data.closest(".field").classList.remove("is-invalid");
        f.horario.closest(".field").classList.remove("is-invalid");
      } else picker.refresh();
    };
    [...f.quando].forEach((r) => r.addEventListener("change", syncQuando));

    $checkout.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = f.nome.value.trim();
      const nomeOk = nome.split(/\s+/).filter(Boolean).length >= 2;
      f.nome.closest(".field").classList.toggle("is-invalid", !nomeOk);
      if (!nomeOk) return f.nome.focus();

      let quando = "o quanto antes (pronta entrega)";
      if (agendado()) {
        const when = picker.validate();
        f.data.closest(".field").classList.toggle("is-invalid", !when.ok && when.field === f.data);
        f.horario.closest(".field").classList.toggle("is-invalid", !when.ok && when.field === f.horario);
        if (!when.ok) {
          const err = $(`[data-error-for="${when.field.name}"]`);
          if (err) err.textContent = when.error;
          return when.field.focus();
        }
        quando = Agenda.label(when.date, when.time);
      }

      const total = cart.total();
      const obs = f.obs.value.trim();
      const msg = [
        "Olá! Vim pelo site e quero fazer um pedido 🧁",
        "",
        ...cart.entries().map(({ product: p, qty: q }) => `• ${q}x ${p.name}${p.price != null ? ` — ${brl(p.price * q)}` : ""}`),
        "",
        total != null ? `*Total: ${brl(total)}*` : "Pode me passar os valores e confirmar a disponibilidade?",
        "",
        `Nome: ${nome}`,
        `Para: ${quando}`,
        `Recebimento: ${f.receber.value}`,
        obs ? `Obs.: ${obs}` : null,
      ].filter((l) => l !== null).join("\n");

      const url = waLink(msg);
      window.open(url, "_blank", "noopener");
      Cart.finishOrder({ cart, form: $checkout, drawer, url });
      syncQuando();
      picker.refresh();
    });

    render();
  }

  // ---- Ano no rodapé ----
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---- Header com sombra ao rolar ----
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ---- Menu mobile ----
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    // abre logo abaixo do header (que pode estar abaixo da faixa de aviso)
    if (open) nav.style.top = `${header.getBoundingClientRect().bottom}px`;
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // ---- Animação de entrada ao rolar ----
  const revealTargets = document.querySelectorAll(
    ".section__head, .menu-row, .seasonal__media, .seasonal__text, .about__media, .about__text, .step, .insta__item, .final__card"
  );
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("is-visible");
            io.unobserve(el);
            // depois de aparecer, devolve as transições originais (hover dos cards etc.)
            setTimeout(() => {
              el.classList.remove("reveal", "is-visible");
              el.style.transitionDelay = "";
            }, 1000);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
  }
})();
