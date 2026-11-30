/* =========================================================
   Fornerart — configurações compartilhadas pelas páginas
   (index.html e natal.html)
   ========================================================= */

/**
 * ✏️ CONFIGURE AQUI O WHATSAPP
 * WHATSAPP_NUMBER: só números, com código do país (55) + DDD.
 *   Exemplo: "5531999999999"
 *   Enquanto estiver vazio, os botões abrem o WhatsApp para escolher o contato.
 * PHONE_DISPLAY: como o número aparece escrito no site.
 */
const WHATSAPP_NUMBER = "5531980569504";
const PHONE_DISPLAY = "(31) 98056-9504";

/** ✏️ Link da loja no iFood */
const IFOOD_URL =
  "https://www.ifood.com.br/delivery/belo-horizonte-mg/fornerart-confeitaria-serra/4ffc37e4-3bd2-4866-9c41-ee7255e575e5";

/** Monta o link do WhatsApp com uma mensagem pré-preenchida. */
function waLink(message) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  // Emojis "novos" (fora do plano básico do Unicode) chegam como "�" em algumas versões
  // do WhatsApp (ex.: WhatsApp Desktop via wa.me). Removemos para a mensagem chegar limpa.
  const limpa = String(message)
    .replace(/[\u{1F000}-\u{1FAFF}\u{1F900}-\u{1F9FF}]|️|‍/gu, "")
    .split("\n").map((l) => l.replace(/ {2,}/g, " ").trimEnd()).join("\n");
  return `${base}?text=${encodeURIComponent(limpa)}`;
}

/** Aplica os links de WhatsApp/iFood e o telefone em qualquer página. */
function applyContactLinks(root = document) {
  root.querySelectorAll(".js-wa").forEach((el) => {
    el.href = waLink(el.dataset.waMsg || "Olá! Vim pelo site da Fornerart 🧁");
    el.target = "_blank";
    el.rel = "noopener";
  });
  root.querySelectorAll(".js-ifood").forEach((el) => {
    el.href = IFOOD_URL;
    el.target = "_blank";
    el.rel = "noopener";
  });
  root.querySelectorAll(".js-phone").forEach((el) => (el.textContent = PHONE_DISPLAY));
}
