/* =========================================================
   ✏️ AGENDA DA LOJA — horários de atendimento e bloqueios

   Usada pelo seletor de data/horário dos pedidos: dias e horários
   bloqueados aqui NÃO aparecem para o cliente escolher.

   Formatos:
   - Datas:    "AAAA-MM-DD"  (ex.: "2026-12-25")
   - Horários: "HH:MM", 24h, horário de Brasília (ex.: "18:30")
   ========================================================= */

const AGENDA = {
  // Horário em que é possível retirar/receber pedidos (todos os dias abertos).
  // Se o fechamento for menor que a abertura (ex.: 11:00 às 02:00), a loja
  // fecha na madrugada do dia seguinte.
  abertura: "11:00",
  fechamento: "02:00",

  // De quantos em quantos minutos aparecem as opções de horário.
  intervaloMinutos: 30,

  // Dias da semana em que a loja SEMPRE fecha.
  // 0 = domingo, 1 = segunda, 2 = terça, 3 = quarta, 4 = quinta, 5 = sexta, 6 = sábado
  // Ex.: [0] fecha todo domingo; [0, 1] fecha domingo e segunda.
  diasDaSemanaFechados: [],

  // Dias INTEIROS fechados (feriados, folgas, viagens...).
  diasFechados: [
    // "2026-12-25", // Natal
    // "2027-01-01", // Ano-novo
  ],

  // Faixas de horário bloqueadas em um dia específico.
  // O horário de "inicio" fica bloqueado; o de "fim" volta a ficar livre.
  horariosBloqueados: [
    // { data: "2026-12-24", inicio: "16:00", fim: "20:00", motivo: "Véspera de Natal" },
    // { data: "2026-12-10", inicio: "09:00", fim: "13:00", motivo: "Compromisso" },
  ],
};
