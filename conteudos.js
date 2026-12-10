// Adicione novos conteúdos aqui — cada objeto vira automaticamente um card no Hub.
const CONTEUDOS = [
  {
    id: "editor-de-video-ia",
    categoria: "Guias",
    badge: "Guia · Claude Code",
    destaque: true,
    data: "Dez 2026",
    titulo: "Motor de Edição de Vídeo com IA (5 Prompts Completos)",
    descricao:
      "A versão completa dos prompts do vídeo: crie um motor profissional no Claude Code com CLAUDE.md, design.md, design.html, consistência visual, economia máxima de tokens e revisão automática.",
    destaques: [
      "Passo 1: Estrutura de pastas + CLAUDE.md com regras de economia de tokens",
      "Passo 2: Instalação, teste e scripts locais para as 6 ferramentas/skills",
      "Passo 3: Engenharia reversa de 3 referências gerando design.md + design.html",
      "Passos 4 e 5: Motor de edição com storyboard + QA visual em contact sheet + PDF A4"
    ],
    guiaUrl: "guias/editor-de-video-ia.html",
    pdfUrl: "pdfs/Motor-Editor-Video-IA.pdf"
  },
  {
    id: "manual-muse",
    categoria: "Guias",
    badge: "Guia · Meta AI",
    destaque: false,
    data: "Dez 2026",
    titulo: "Manual Completo da MUSE (Meta AI)",
    descricao:
      "Tutorial completo e prático da nova IA da Meta: conecte Instagram e Meta Ads, gere vídeos do seu clone direto no chat, crie campanhas pausadas e analise concorrentes.",
    destaques: [
      "Passo a passo visual com prints reais circulados da MUSE",
      "Como gerar vídeos do seu clone no chat (Parte 1 + Parte 2, sem legenda)",
      "Fluxo seguro para criar anúncios pausados e auditar Pixel na fonte",
      "75 prompts prontos (entrevista + memória + Canva, IG, DM, Threads e Meta Ads) + PDF A4"
    ],
    guiaUrl: "guias/muse.html",
    pdfUrl: "pdfs/Manual-MUSE.pdf",
    thumbUrl: "img/muse/thumb-muse.jpg"
  },
  {
    id: "nuvem-cobaia",
    categoria: "Guias",
    badge: "Guia · Nuvem de fotos",
    destaque: false,
    data: "Dez 2026",
    titulo: "Nuvem Cobaia: sua nuvem de fotos grátis",
    descricao:
      "Transforme um notebook parado (ou o seu Mac) num iCloud só seu: fotos e vídeos pelo celular, guardados em casa, ocupando menos espaço e sem mensalidade.",
    destaques: [
      "Passo a passo para Linux e para Mac",
      "Instalação colando um pedido no Claude Code",
      "Fotos ~21% menores sem perder nenhum bit",
      "Abre no celular como app, no Wi-Fi de casa"
    ],
    guiaUrl: "guias/nuvem-cobaia.html",
    repoUrl: "https://github.com/luisalves23/nuvem-cobaia"
  },
  {
    id: "trip-search",
    categoria: "Skills",
    badge: "Skill · Viagens",
    destaque: false,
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
