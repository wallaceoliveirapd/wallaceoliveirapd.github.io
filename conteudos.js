// Adicione novos conteúdos aqui — cada objeto vira automaticamente um card no Hub.
const CONTEUDOS = [
  {
    id: "trip-search",
    categoria: "Skills",
    badge: "Skill · Viagens",
    destaque: true,
    data: "Nov 2026",
    titulo: "Trip Search (decolar-trip)",
    descricao:
      "Skill para agentes de IA que busca preços reais no navegador, caça o mês e a semana mais baratos nos próximos 12 meses, compara pacote vs. separado e entrega links prontos.",
    destaques: [
      "Varredura automática de datas flexíveis (até 12 meses)",
      "Comparativo real: pacote vs. voo + hotel separado",
      "Ranking de hotéis e carros por categoria + cupons e pontos",
      "Instalação em 1 passo colando um prompt direto no Claude"
    ],
    guiaUrl: "guias/trip-search.html",
    pdfUrl: "pdfs/Guia-Trip-Search.pdf",
    repoUrl: "https://github.com/wallaceoliveirapd/trip-search"
  }

  // Exemplo para adicionar o próximo conteúdo:
  // {
  //   id: "meu-proximo-guia",
  //   categoria: "Guias", // "Skills" | "Guias" | "Automações"
  //   badge: "Guia · IA",
  //   destaque: false,
  //   data: "Dez 2026",
  //   titulo: "Título do novo conteúdo",
  //   descricao: "Resumo curto em 2 linhas explicando o que o usuário ganha.",
  //   guiaUrl: "guias/meu-proximo-guia.html",
  //   pdfUrl: "pdfs/Meu-Proximo-Guia.pdf", // opcional
  //   repoUrl: "https://github.com/wallaceoliveirapd/..." // opcional
  // }
];
