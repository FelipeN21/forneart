/* =========================================================
   ✏️ MENU DE NATAL — produtos, prazo das encomendas e retirada
   Liga/desliga e datas em que o menu fica no ar: assets/data/eventos.js
   Fotos em assets/img/natal/ (img = foto inteira; imgInside = foto "por dentro", opcional)
   Campos dos produtos:
   - price: preço em reais · weight: peso aproximado (opcional)
   - tag: selo no canto da foto (opcional) · soldOut: true = esgotado
   - wide: destaque em card largo (reverse: foto do outro lado)
   ========================================================= */
const MENU = {
  slug: "natal",
  pastaImagens: "assets/img/natal/",
  prazo: "2026-12-20T23:59:59-03:00",   // fim das encomendas (horário de Brasília)
  // retirada: dia único; os bloqueios de assets/data/agenda.js também valem
  retirada: { datas: ["2026-12-22"], abertura: "12:00", fechamento: "23:00" },

  produtos: [
    { id: "choco-belga", category: "chocotones", name: "Chocotone Chocolate Belga", price: 145, img: "chocotone-belga.jpg", imgInside: "chocotone-belga-corte.jpg", alt: "Chocotone de chocolate belga com cobertura de chocolate",
      desc: "Chocotone macio, recheado com ganache de chocolate meio amargo, finalizado com uma fina camada de chocolate e granulado de chocolate nobre. Um clássico irresistível." },
    { id: "choco-caramelo", category: "chocotones", name: "Chocotone Caramelo Toffee", price: 155, img: "chocotone-caramelo.jpg", imgInside: "chocotone-caramelo-corte.jpg", alt: "Chocotone de caramelo toffee com cobertura de caramelo e flor de sal",
      desc: "Massa macia com gotas de chocolate, recheada com caramelo toffee sedoso e amanteigado. Finalizado com flor de sal, no equilíbrio perfeito entre doce e salgado." },
    { id: "choco-pistache", category: "chocotones", name: "Chocotone Pistache com Frutas Vermelhas", price: 165, img: "chocotone-pistache.jpg", imgInside: "chocotone-pistache-corte.jpg", alt: "Chocotone de pistache com cobertura verde e pistaches",
      desc: "Pasta de pistache com chocolate branco e geleia de frutas vermelhas no coração do recheio. Por cima, ganache de chocolate branco com pistache e muitos pistaches crocantes." },
    { id: "guirlanda", category: "sobremesas", name: "Guirlanda de Brownie", price: 175, wide: true, img: "guirlanda-brownie.jpg", alt: "Guirlanda de brownie decorada com morangos, cerejas e brigadeiros",
      desc: "Brownie de chocolate com cobertura cremosa de leite Ninho e morangos frescos. Finalizada com cerejas e pedacinhos de chocolate — a intensidade do brownie com a delicadeza do Ninho e o frescor das frutas." },
    { id: "ferrero", category: "sobremesas", name: "Brownie Ferrero Rocher", price: 190, weight: "1,4 a 1,6 kg", img: "brownie-ferrero.jpg", alt: "Torta de brownie com Ferrero Rocher e avelãs",
      desc: "Camadas de brownie com chocolate meio amargo, chocolate ao leite, avelãs e castanhas. Finalizada com creme de avelã, Ferrero Rocher e avelãs trituradas." },
    { id: "floresta", category: "sobremesas", name: "Floresta Negra", price: 190, weight: "1,4 a 1,6 kg", img: "floresta-negra.jpg", alt: "Floresta negra em camadas com raspas de chocolate e cerejas",
      desc: "Cremes de chocolate branco e ao leite com geleia de frutas vermelhas e biscoito champanhe. Finalizada com raspas de chocolate e cerejas." },
    { id: "banoffee", category: "sobremesas", name: "Torta Banoffee", price: 180, weight: "1,4 a 1,6 kg", img: "torta-banoffee.jpg", alt: "Torta banoffee com merengues e amêndoas",
      desc: "Base crocante de biscoito maltado, bananas e doce de leite. Por cima, creme de leitinho, merengue dourado e amêndoas laminadas." },
    { id: "maracuja", category: "sobremesas", name: "Maracujá Trufado", price: 190, weight: "1,4 a 1,6 kg", img: "maracuja-trufado.jpg", alt: "Torta de maracujá trufado coberta de brigadeiros",
      desc: "Creme de maracujá azedinho entre camadas de chocolate meio amargo. Por cima, muitos brigadeiros e geleia de maracujá." },
    { id: "tiramisu", category: "sobremesas", name: "Tiramisù", price: 210, weight: "1,4 a 1,6 kg", img: "tiramisu.jpg", alt: "Tiramisù com cobertura de cacau",
      desc: "Creme delicado de mascarpone com biscoitos champanhe embebidos em café, finalizado com uma camada generosa de cacau intenso." },
    { id: "charlotte", category: "sobremesas", name: "Torta Charlotte", price: 210, weight: "1,4 a 1,6 kg", img: "torta-charlotte.jpg", alt: "Torta charlotte com frutas vermelhas e laço vinho",
      desc: "Massa amanteigada de baunilha com recheio de chocolate branco e meio amargo, finalizada com morangos, blueberries, cerejas e amoras frescas." },
    { id: "brigadeiros", category: "brigadeiros", name: "Caixa de Brigadeiros de Natal", price: 79, wide: true, reverse: true, tag: "10 unidades", img: "brigadeiros.jpg", alt: "Caixa com 10 brigadeiros natalinos em formato de árvore",
      desc: "Uma seleção de 10 brigadeiros gourmet nos sabores chocolate 50% e Ninho com creme de avelã, finalizados com decorações de açúcar em tema natalino. Pequenos detalhes para adoçar e encantar." },
  ],
};
