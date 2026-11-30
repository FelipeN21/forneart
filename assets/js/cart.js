/* =========================================================
   Fornerart — núcleo do carrinho (compartilhado)
   Usado por main.js (página inicial) e natal.js (Menu de Natal).
   Cada página tem o seu próprio pedido (storageKey diferente).
   ========================================================= */

const Cart = (() => {
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  /**
   * products: [{ id, name, price?: number|null, ... }]
   * Preço opcional: sem preço, o item entra no pedido e o total fica "a confirmar".
   */
  function create({ storageKey, products, max = 20 }) {
    const byId = Object.fromEntries(products.map((p) => [p.id, p]));
    const listeners = [];
    let items = {};

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      for (const [id, q] of Object.entries(saved)) if (byId[id] && q > 0) items[id] = Math.min(q, max);
    } catch (_) { items = {}; }

    const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch (_) {} };
    const emit = (id) => listeners.forEach((fn) => fn(id));

    return {
      byId,
      qty: (id) => items[id] || 0,
      set(id, q) {
        q = Math.max(0, Math.min(max, q));
        if (q === 0) delete items[id]; else items[id] = q;
        save();
        emit(id);
      },
      inc(id) { this.set(id, this.qty(id) + 1); },
      dec(id) { this.set(id, this.qty(id) - 1); },
      clear() { items = {}; save(); emit(null); },
      entries: () => Object.entries(items).map(([id, q]) => ({ product: byId[id], qty: q })),
      count: () => Object.values(items).reduce((a, b) => a + b, 0),
      /** Total em reais, ou null se algum item não tem preço definido. */
      total() {
        let sum = 0;
        for (const [id, q] of Object.entries(items)) {
          const price = byId[id].price;
          if (typeof price !== "number") return null;
          sum += price * q;
        }
        return sum;
      },
      onChange(fn) { listeners.push(fn); },
    };
  }

  const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

  function stepperHTML(id, qty, name) {
    return `<div class="stepper" role="group" aria-label="Quantidade de ${name}">
      <button type="button" data-dec="${id}" aria-label="Remover um ${name}">${icon("minus")}</button>
      <output aria-live="polite">${qty}</output>
      <button type="button" data-inc="${id}" aria-label="Adicionar mais um ${name}">${icon("plus")}</button>
    </div>`;
  }

  function addButtonHTML(id, name, label = "Adicionar") {
    return `<button type="button" class="add" data-inc="${id}" aria-label="Adicionar ${name} ao pedido">${icon("plus")} ${label}</button>`;
  }

  /** Mensagem curta no topo da tela. */
  function makeToast(el) {
    let timer;
    return (text) => {
      if (!el) return;
      el.textContent = text;
      el.classList.add("is-visible");
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove("is-visible"), 1800);
    };
  }

  /** Abre/fecha um <dialog> lateral, com fallback para navegadores antigos. */
  /**
   * Depois de abrir o WhatsApp: esvazia o carrinho, limpa o formulário e mostra
   * na gaveta uma confirmação com link para reabrir a conversa (caso o app não abra).
   */
  function finishOrder({ cart, form, drawer, url }) {
    cart.clear();
    form.reset();
    form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    let box = drawer.querySelector("[data-sent]");
    if (!box) {
      box = document.createElement("div");
      box.className = "drawer__sent";
      box.dataset.sent = "";
      box.setAttribute("role", "status");
      drawer.querySelector(".drawer__body").prepend(box);
    }
    box.innerHTML = `
      <p class="drawer__sent-title">Pedido enviado ✦</p>
      <p>Agora é só mandar a mensagem no WhatsApp e aguardar a nossa confirmação. Seu carrinho foi esvaziado.</p>
      <p><a href="${url}" target="_blank" rel="noopener">O WhatsApp não abriu? Toque aqui</a></p>`;
    drawer.classList.add("is-sent");
    drawer.addEventListener("close", () => drawer.classList.remove("is-sent"), { once: true });
  }

  function wireDrawer(drawer, openers, onOpen) {
    openers.forEach((b) =>
      b.addEventListener("click", () => {
        if (typeof drawer.showModal === "function") drawer.showModal(); else drawer.setAttribute("open", "");
        onOpen && onOpen();
      })
    );
    drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.close(); });
  }

  /** Pequena animação no ícone da sacola. */
  function bump(el) {
    if (!el) return;
    el.classList.remove("is-bump"); void el.offsetWidth; el.classList.add("is-bump");
  }

  return { create, brl, icon, stepperHTML, addButtonHTML, makeToast, wireDrawer, finishOrder, bump };
})();
