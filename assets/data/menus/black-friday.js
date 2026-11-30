/* =========================================================
   ✏️ BLACK FRIDAY (template) — liga/desliga e datas em assets/data/eventos.js
   Veja assets/data/menus/LEIA-ME.md. Visualize em black-friday.html?preview
   precoDe = preço normal (aparece riscado e vira o selo de desconto).
   ========================================================= */
const MENU = {
  slug: "black-friday",
  prazo: "2027-11-28T23:59:59-03:00",
  // sem abertura/fechamento = usa o horário de assets/data/agenda.js
  retirada: { datas: ["2027-11-26", "2027-11-27", "2027-11-28"] },
  mensagem: "Olá! Quero aproveitar a *Black Friday Fornerart* 🖤",

  // Preços em reais. ⚠️ Todos PROVISÓRIOS (exemplo).
  produtos: [
    { id: "bf-cookie-da-ana", category: "doces", name: "Cookie da Ana", price: 0.8, precoDe: 1,
      img: "cookie-da-ana.jpg", desc: "Cookie crocante, brownie macio e recheio cremoso de leite Ninho." },
    { id: "bf-colheradas", category: "doces", name: "Colheradas Gigantes", price: 0.8, precoDe: 1,
      img: "colheradas.jpg", desc: "Sobremesa no copo: creme, farofinha crocante e chantilly." },
    { id: "bf-banoffee", category: "doces", name: "Banoffee de Travessa", price: 0.7, precoDe: 1,
      img: "torta-travessa.jpg", desc: "Base crocante, banana, doce de leite e creme leve." },
    { id: "bf-bolo-morangos", category: "bolos", name: "Bolo Chocolate com Morangos", price: 0.75, precoDe: 1,
      img: "bolo-morangos.jpg", desc: "Cobertura farta de chocolate, morangos frescos e docinhos por cima." },
    { id: "bf-bolo-avela", category: "bolos", name: "Bolo Chocolate & Avelã", price: 0.75, precoDe: 1,
      img: "bolo-chocolate.jpg", desc: "Chocolate em todas as camadas, finalizado com bombons e castanhas." },
  ],
};
