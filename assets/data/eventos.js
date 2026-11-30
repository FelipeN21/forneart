/* =========================================================
   ✏️ EVENTOS / MENUS SAZONAIS — quando cada menu fica no ar

   ativo  → true liga o menu; false desliga (some do site, mesmo dentro das datas)
   inicio → primeiro dia em que o menu aparece
   fim    → último dia em que o menu aparece (inclusive)

   Datas em dois formatos:
   - "AAAA-MM-DD" (ex.: "2027-03-28") → vale só naquele ano
   - "MM-DD"      (ex.: "11-28")      → repete todo ano

   Para testar como o site fica em outro dia, abra a página com
   ?hoje=AAAA-MM-DD no endereço (ex.: index.html?hoje=2026-12-22).
   ========================================================= */

const EVENTOS = {
  natal: {
    ativo: true,
    inicio: "11-28",       // todo ano, de 28/11…
    fim: "12-21",          // …até 21/12 (some a partir de 22/12)
  },

  pascoa: {
    ativo: false,
    inicio: "2027-02-22",
    fim: "2027-03-28",     // domingo de Páscoa 2027
  },

  halloween: {
    ativo: false,
    inicio: "2027-10-01",
    fim: "2027-10-31",
  },

  "black-friday": {
    ativo: false,
    inicio: "2027-11-22",
    fim: "2027-11-28",     // Black Friday 2027: 26/11
  },
};
