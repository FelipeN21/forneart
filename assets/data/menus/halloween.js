/* =========================================================
   ✏️ MENU DE HALLOWEEN (template) — liga/desliga e datas em assets/data/eventos.js
   Veja assets/data/menus/LEIA-ME.md. Visualize em halloween.html?preview
   ========================================================= */
const MENU = {
  slug: "halloween",
  prazo: "2027-10-27T23:59:59-03:00",
  retirada: { datas: ["2027-10-30", "2027-10-31"], abertura: "10:00", fechamento: "19:00" },
  mensagem: "Olá! Quero encomendar do *Menu de Halloween* 👻🎃",

  // Preços em reais. ⚠️ Todos PROVISÓRIOS (exemplo).
  produtos: [
    { id: "brownie-fantasma", category: "doces", name: "Brownie Fantasminha", price: 1, emoji: "👻",
      desc: "Brownie molhadinho com um fantasminha de marshmallow tostado por cima. Assustadoramente fofo." },
    { id: "cupcake-abobora", category: "doces", name: "Cupcake de Abóbora", price: 1, tag: "4 unidades", emoji: "🎃",
      desc: "Massa de abóbora com especiarias e cobertura de cream cheese laranja." },
    { id: "cookie-monstro", category: "doces", name: "Cookie Monstro", price: 1, emoji: "👀",
      desc: "Cookie gigante com gotas de chocolate e olhinhos de confeito — ele está te olhando." },
    { id: "bolo-teia", category: "bolos", name: "Bolo Teia de Aranha", price: 1, wide: true, emoji: "🕸️",
      desc: "Bolo de chocolate com ganache escura e uma teia de chocolate branco desenhada à mão." },
    { id: "doces-travessuras", category: "presentes", name: "Caixa Doces ou Travessuras", price: 1, wide: true, reverse: true, tag: "12 docinhos", emoji: "🍬",
      desc: "Brigadeiros de abóbora, olhos de monstro e fantasminhas de Ninho. Para quem bater na sua porta." },
  ],
};
