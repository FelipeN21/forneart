/* =========================================================
   Fornerart — configurações e interações
   ========================================================= */

/**
 * ✏️ CONFIGURE AQUI O WHATSAPP
 * WHATSAPP_NUMBER: só números, com código do país (55) + DDD.
 *   Exemplo: "5531999999999"
 *   Enquanto estiver vazio, os botões abrem o WhatsApp para escolher o contato.
 * PHONE_DISPLAY: como o número aparece escrito no site.
 */
const WHATSAPP_NUMBER = "";
const PHONE_DISPLAY = "XX xxxx-xxxx";

/** ✏️ Link da loja no iFood */
const IFOOD_URL =
  "https://www.ifood.com.br/delivery/belo-horizonte-mg/fornerart-confeitaria-serra/4ffc37e4-3bd2-4866-9c41-ee7255e575e5";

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

  // ---- Links do WhatsApp (mensagem pré-preenchida por produto) ----
  const waBase = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  document.querySelectorAll(".js-wa").forEach((el) => {
    const msg = el.dataset.waMsg || "Olá! Vim pelo site da Fornerart 🧁";
    el.href = `${waBase}?text=${encodeURIComponent(msg)}`;
    el.target = "_blank";
    el.rel = "noopener";
  });
  document.querySelectorAll(".js-ifood").forEach((el) => {
    el.href = IFOOD_URL;
    el.target = "_blank";
    el.rel = "noopener";
  });
  document.querySelectorAll(".js-phone").forEach((el) => (el.textContent = PHONE_DISPLAY));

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
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // ---- Filtro do cardápio ----
  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll("#product-grid .card");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-selected", String(active));
      });
      cards.forEach((card) => {
        const show = f === "todos" || card.dataset.category === f || card.dataset.category === "sempre";
        card.classList.toggle("is-hidden", !show);
      });
    })
  );

  // ---- Animação de entrada ao rolar ----
  const revealTargets = document.querySelectorAll(
    ".section__head, .card, .seasonal__media, .seasonal__text, .about__media, .about__text, .step, .insta__item, .final__card"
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
