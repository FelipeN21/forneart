/* =========================================================
   ✏️ MENU DE PÁSCOA (template) — liga/desliga e datas em assets/data/eventos.js
   Veja assets/data/menus/LEIA-ME.md. Visualize em pascoa.html?preview
   ========================================================= */
const MENU = {
  slug: "pascoa",
  prazo: "2027-03-21T23:59:59-03:00",              // fim das encomendas
  retirada: { datas: ["2027-03-26", "2027-03-27"], abertura: "10:00", fechamento: "18:00" },
  mensagem: "Olá! Quero encomendar do *Menu de Páscoa 2027* 🐣",

  // Preços em reais. ⚠️ Todos PROVISÓRIOS (exemplo).
  produtos: [
    { id: "ovo-colher-brigadeiro", category: "ovos", name: "Ovo de Colher Brigadeiro", price: 1, weight: "500 g", emoji: "🥚",
      desc: "Casca de chocolate ao leite recheada com brigadeiro cremoso e finalizada com granulado belga." },
    { id: "ovo-colher-ninho", category: "ovos", name: "Ovo de Colher Ninho com Avelã", price: 1, weight: "500 g", emoji: "🥚",
      desc: "Creme de leite Ninho com camadas de creme de avelã, numa casca de chocolate meio amargo." },
    { id: "ovo-pistache", category: "ovos", name: "Ovo Trufado de Pistache", price: 1, weight: "450 g", emoji: "🥚",
      desc: "Casca trufada com ganache de pistache e pistaches crocantes por cima." },
    { id: "bolo-cenoura", category: "sobremesas", name: "Bolo de Cenoura com Chocolate", price: 1, wide: true, emoji: "🥕",
      desc: "O clássico de Páscoa: massa fofinha de cenoura e cobertura farta de brigadeiro de chocolate." },
    { id: "colherada-pascoa", category: "sobremesas", name: "Colherada de Páscoa", price: 1, emoji: "🍫",
      desc: "Camadas de creme, chocolate e farofinha crocante no copo — edição especial de Páscoa." },
    { id: "mini-ovos", category: "presentes", name: "Caixa de Mini Ovos", price: 1, wide: true, reverse: true, tag: "6 unidades", emoji: "🐣",
      desc: "Seis mini ovos recheados em sabores sortidos, numa caixa pronta para presentear." },
  ],
};
