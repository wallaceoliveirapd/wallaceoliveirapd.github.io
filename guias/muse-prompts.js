// Biblioteca Completa de 75 Prompts da MUSE (Meta AI) — @uolac1
// Todos os prompts incluem: Entrevista prévia + Salvamento na Memória + Uso dos Conectores Meta + Trava de Segurança.

const MUSE_PROMPT_CATEGORIES = [
  { id: "Todos", label: "Todos" },
  { id: "Posts & Canva", label: "Posts & Canva" },
  { id: "UGC & Clone", label: "UGC & Clone" },
  { id: "Postagens & Redes", label: "Postagens & Redes" },
  { id: "DM & Comentários", label: "DM & Comentários" },
  { id: "Tráfego Pago", label: "Tráfego Pago" },
  { id: "Análises & Pixel", label: "Análises & Pixel" },
  { id: "Concorrentes", label: "Concorrentes" },
  { id: "Memória & Rotina", label: "Memória & Rotina" }
];

const MUSE_PROMPTS = [
  // =========================================================================
  // 1. POSTS & CARROSSÉIS (COM E SEM CANVA) — 12 PROMPTS
  // =========================================================================
  {
    id: "p01",
    num: 1,
    cat: "Posts & Canva",
    conectores: ["Canva", "Instagram"],
    titulo: "Carrossel educativo completo criado direto no Canva",
    quando: "Quando você quer transformar um tema complexo em um carrossel pronto e visual no Canva.",
    texto: `Quero criar um carrossel educativo de alta retenção no Instagram usando o conector do Canva.

1. ENTREVISTA OBRIGATÓRIA (antes de criar qualquer coisa):
Me faça todas as perguntas necessárias em um único bloco numerado para descobrir:
- Qual é o tema exato do carrossel e o nível de consciência do meu público;
- Qual o objetivo principal (salvamentos, compartilhamentos, seguidores ou comentários com palavra-chave);
- Se já tenho um template/identidade visual no Canva (cores, fontes, @perfil) ou se quero criar do zero;
- Quantos slides prefiro (entre 6 e 10) e qual CTA final usar.

2. SALVAR NA MEMÓRIA:
Assim que eu responder, salve na sua memória permanente: minha paleta de cores, fontes preferidas, estilo visual do meu perfil e o link/nome dos meus templates padrão no Canva para os próximos carrosséis.

3. EXECUÇÃO APÓS MINHAS RESPOSTAS:
- Estruture a copy slide por slide (Slide 1: capa impossível de ignorar com contraste visual; Slides 2 a N-1: progressão lógica com no máximo 35 palavras por slide; Último slide: CTA claro).
- Use o conector do Canva para montar o design em 1080×1350px (4:5), mantendo hierarquia limpa e respiro visual.
- Escreva a legenda otimizada para SEO do Instagram (com gancho nas 2 primeiras linhas).
- Me envie o link do projeto no Canva e o resumo completo antes de qualquer publicação.`
  },
  {
    id: "p02",
    num: 2,
    cat: "Posts & Canva",
    conectores: ["Instagram"],
    titulo: "Carrossel minimalista SEM Canva (pronto para gerar imagens nativas)",
    quando: "Quando você não usa Canva e quer gerar as artes ou textos diretos pela própria MUSE.",
    texto: `Quero criar um carrossel completo para o Instagram SEM usar o Canva — gerando toda a direção visual e as artes diretamente por aqui.

1. ENTREVISTA OBRIGATÓRIA:
Antes de começar, me faça em um único bloco todas as perguntas necessárias para entender:
- Meu nicho, produto/serviço e o assunto exato do carrossel;
- O estilo visual que combina comigo (editorial limpo estilo Apple, bloco de notas/print, dark mode técnico, ou foto + texto);
- Qual dor ou mito do meu público vamos quebrar;
- Qual chamada para ação (CTA) quero no último slide.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu estilo estético preferido para carrosséis sem Canva, meu tom de voz (mais direto, técnico, bem-humorado ou provocativo) e minha assinatura/@.

3. EXECUÇÃO APÓS MINHAS RESPOSTAS:
- Crie a estrutura completa de 8 slides (1080×1350px) com gancho de capa, ritmo de leitura rápido e micro-ganchos no rodapé de cada slide ("Arrasta →") para puxar o próximo.
- Gere as imagens de cada slide mantendo consistência visual entre eles (ou, se preferir texto limpo, gere os backgrounds + texto exato de cada lâmina).
- Entregue também a legenda pronta + 5 ideias de primeiro comentário fixado para aumentar a entrega.`
  },
  {
    id: "p03",
    num: 3,
    cat: "Posts & Canva",
    conectores: ["Canva", "Instagram"],
    titulo: "Adaptar um post viral do meu Instagram em novo carrossel no Canva",
    quando: "Para pegar um conteúdo que já bombou no seu perfil e multiplicar o alcance em novo formato.",
    texto: `Use o conector do Instagram para analisar meus posts dos últimos 90 dias, identificar os 3 com maior taxa de salvamento/compartilhamento e transformar o melhor deles em um novo carrossel no Canva.

1. ENTREVISTA OBRIGATÓRIA:
Antes de montar o novo design, me pergunte em uma única mensagem:
- Se prefiro focar em posts que trouxeram mais seguidores, mais salvamentos ou mais DMs;
- Qual template do meu Canva devo usar como base;
- Se há alguma oferta ou palavra-chave atual que preciso encaixar no CTA final.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente quais formatos e temas historicamente performam melhor no meu Instagram (os "temas campeões" da conta) para reutilizarmos em futuros calendários.

3. EXECUÇÃO:
- Traga primeiro o ranking dos 3 posts campeões explicando POR QUE cada um funcionou (gancho, tema, estrutura).
- Após eu escolher qual reciclar, reescreva com um ângulo novo e mais profundo e monte o carrossel 4:5 no conector do Canva.
- Entregue o link editável do Canva + nova legenda otimizada, sem publicar nada ainda.`
  },
  {
    id: "p04",
    num: 4,
    cat: "Posts & Canva",
    conectores: ["Canva"],
    titulo: "Kit de 5 templates reutilizáveis da minha marca no Canva",
    quando: "Para padronizar o feed e nunca mais perder tempo escolhendo fonte e layout do zero.",
    texto: `Quero criar uma base profissional de 5 templates reutilizáveis para a minha marca usando o conector do Canva.

1. ENTREVISTA OBRIGATÓRIA:
Me faça todas as perguntas necessárias em um único bloco para mapear minha identidade:
- Nome da marca/@perfil, nicho e posicionamento (ex.: premium, jovem, técnico, acolhedor);
- Cores principais e secundárias (ou se quer que eu sugira 2 paletas);
- Referências de perfis cujo visual eu admiro;
- Quais formatos mais posto (carrossel 4:5, capa de Reel 9:16, post estático de frase/tweet, anúncio de oferta).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o "Brand Kit Oficial" da minha marca (cores hex, tipografia, estilo de borda/sombra, tom visual e o link dessa pasta de templates no Canva) para usar em TODO pedido futuro.

3. EXECUÇÃO:
Crie no Canva 5 modelos limpos e fáceis de editar:
1) Capa de carrossel de impacto (4:5);
2) Slide interno de conteúdo + checklist (4:5);
3) Capa de Reel com área segura para grade do feed (9:16);
4) Post estático de autoridade/comparativo "Antes vs. Depois" (4:5);
5) Criativo estático para anúncio pago com foco em clique.
Me envie os links para revisão.`
  },
  {
    id: "p05",
    num: 5,
    cat: "Posts & Canva",
    conectores: ["Instagram", "Google Docs"],
    titulo: "Post estático estilo 'Tweet / Nota' de alto compartilhamento (sem Canva)",
    quando: "Para posts rápidos de opinião forte ou verdades do nicho que geram muito envio no Direct.",
    texto: `Quero criar uma sequência de 5 posts estáticos estilo "print de pensamento / nota minimalista" (sem precisar do Canva) focados em compartilhamento nos Stories e Direct.

1. ENTREVISTA OBRIGATÓRIA:
Antes de escrever, me faça em um único bloco as perguntas essenciais:
- Qual é o meu nicho e quais são as 3 maiores "verdades incômodas" ou opiniões fortes que eu defendo;
- Quem é o público exato que precisa se identificar na hora ao ler;
- Qual nível de acidez/humor combina comigo (de 1 a 10);
- Se quero salvar esse banco de ideias também no Google Docs.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minhas crenças centrais, opiniões polarizadoras saudáveis e bordões/expressões que eu uso naturalmente, para que nenhum texto seu pareça genérico ou robótico.

3. EXECUÇÃO:
- Crie 5 artes limpas e legíveis (formato 4:5) com frases curtas e memoráveis (máximo 22 palavras por imagem).
- Para cada post, entregue uma legenda curta que aprofunda o raciocínio + pergunta final que puxa comentários reais.
- Se eu aprovar, salve a versão final em um documento no Google Docs.`
  },
  {
    id: "p06",
    num: 6,
    cat: "Posts & Canva",
    conectores: ["Canva", "Instagram"],
    titulo: "Carrossel de comparação 'Jeito Amador vs. Jeito Profissional' no Canva",
    quando: "Um dos formatos que mais gera salvamento e autoridade imediata em qualquer nicho.",
    texto: `Quero montar um carrossel no Canva usando o formato comparativo "Jeito Comum/Amador vs. Jeito Profissional" aplicado ao meu nicho.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas necessárias para montar comparações reais e específicas:
- Qual tema ou processo do meu nicho vamos comparar;
- Quais erros clássicos eu vejo iniciantes cometendo todo dia;
- Qual é o meu método ou diferencial que resolve esses erros;
- Qual produto, serviço ou isca gratuita quero conectar no último slide.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o nome do meu método/abordagem e os erros mais comuns do meu cliente ideal, para usarmos em conteúdos de quebra de objeção.

3. EXECUÇÃO:
- Estruture 8 slides: Capa polarizadora + 5 comparações lado a lado (esquerda: erro comum em vermelho/cinza; direita: jeito certo em destaque) + 1 resumo visual + 1 slide de CTA.
- Monte no Canva em 1080×1350px com alto contraste e leitura instantânea no celular.
- Entregue o link do Canva + legenda completa pronta para revisão.`
  },
  {
    id: "p07",
    num: 7,
    cat: "Posts & Canva",
    conectores: ["Canva", "Instagram"],
    titulo: "Carrossel de Estudo de Caso / Prova Social no Canva",
    quando: "Para transformar um resultado seu ou de cliente em um post que vende sem parecer panfleto.",
    texto: `Quero transformar um resultado real (meu ou de um cliente) em um carrossel de Estudo de Caso no Canva que gere pedidos no Direct.

1. ENTREVISTA OBRIGATÓRIA:
Antes de escrever, me pergunte tudo de uma vez em lista numerada:
- Qual foi o cenário inicial (antes), o que foi feito (processo) e o resultado final com números reais;
- Se posso mostrar o nome/print do cliente ou se preciso anonimizar dados sensíveis;
- Qual objeção esse resultado derruba na cabeça de quem está em dúvida de comprar de mim;
- Qual palavra-chave quero usar no CTA (ex.: "Comenta DIAGNÓSTICO").

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente esse estudo de caso estruturado (Antes, Processo, Resultado e Objeção quebrada) no meu "Banco de Provas Sociais" para reutilizarmos em anúncios e Stories.

3. EXECUÇÃO:
- Monte o roteiro em narrativa (Situação → Gargalo → Virada → Passo a passo → Resultado → Oferta/CTA).
- Crie o carrossel 4:5 no Canva destacando os números-chave com tipografia grande e espaços marcados para os prints.
- Escreva a legenda focada em conversão para DM.`
  },
  {
    id: "p08",
    num: 8,
    cat: "Posts & Canva",
    conectores: ["Instagram", "Browser"],
    titulo: "Carrossel de Notícia / Tendência Quente do Nicho (sem Canva)",
    quando: "Para surfar um assunto que acabou de sair hoje e ganhar alcance rápido.",
    texto: `Use o Browser integrado para pesquisar o assunto mais quente das últimas 72 horas no meu nicho e transforme em um carrossel opinativo e didático (sem Canva).

1. ENTREVISTA OBRIGATÓRIA:
Antes de buscar e redigir, me faça em um único bloco as perguntas necessárias:
- Qual é o meu nicho exato e quais temas/empresas acompanho de perto;
- Se já existe uma notícia específica que quero comentar ou se devo pesquisar as 3 mais relevantes de hoje;
- Qual postura quero adotar (analítica, alerta prático ou oportunidade de negócio);
- Qual CTA conectar no final.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minhas fontes/portais preferidos do nicho e os temas que meu público mais consome quando surge novidade.

3. EXECUÇÃO:
- Pesquise com fontes reais e datas verificadas (sem inventar dados).
- Apresente 3 ângulos de capa para eu escolher o melhor.
- Depois da minha escolha, gere os textos e artes dos 7 slides ("O que aconteceu → Por que importa → O que muda pra você → O que fazer agora → CTA") + legenda pronta para postar hoje.`
  },
  {
    id: "p09",
    num: 9,
    cat: "Posts & Canva",
    conectores: ["Canva"],
    titulo: "Infográfico / Checklist Salvável de 1 página no Canva",
    quando: "Conteúdo único altamente salvável que funciona como mini-guia visual no feed.",
    texto: `Quero criar um post único estilo "Infográfico / Checklist de bolso" no Canva que faça as pessoas salvarem e mandarem para amigos.

1. ENTREVISTA OBRIGATÓRIA:
Me faça todas as perguntas necessárias em um único bloco:
- Qual processo passo a passo meu público sempre esquece ou faz errado;
- Quantos passos ou itens cabem melhor (entre 5 e 9);
- Qual identidade visual (cores/fontes) devo aplicar no Canva;
- Se esse post também vai virar isca para comentar uma palavra-chave e receber a versão completa.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente esse checklist como um ativo educacional da minha marca para cruzarmos em futuros Reels e sequências de Stories.

3. EXECUÇÃO:
- Resuma cada item do checklist em no máximo 1 linha direta e acionável.
- Crie o layout no Canva em 1080×1350px com ícones limpos, numeração clara e rodapé com meu @perfil.
- Escreva a legenda expandindo os 2 itens mais críticos do checklist + CTA de salvamento/comentário.`
  },
  {
    id: "p10",
    num: 10,
    cat: "Posts & Canva",
    conectores: ["Canva", "Instagram"],
    titulo: "Redesign de capas de Reels no Canva para deixar o feed magnético",
    quando: "Quando o feed está visualmente bagunçado e você quer capas padronizadas com alta taxa de clique.",
    texto: `Analise meu perfil do Instagram pelo conector e crie no Canva um lote de capas padronizadas para meus próximos Reels (ou para atualizar os Reels fixados).

1. ENTREVISTA OBRIGATÓRIA:
Antes de abrir o Canva, me pergunte de uma vez:
- Quais os títulos/temas dos Reels que precisam de capa (ou se devo olhar os últimos 6 Reels do meu perfil);
- Se prefiro capas com foto minha + título grande, ou capas tipográficas minimalistas;
- Quantas palavras no máximo quero por capa (recomendo 3 a 5 palavras fortes).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o padrão oficial de capas do meu feed (margem segura central 4:5 dentro do 9:16, fonte, posição do título e cores) para manter consistência visual daqui pra frente.

3. EXECUÇÃO:
- Crie no Canva as capas em 1080×1920px respeitando rigorosamente a área central de corte da grade do perfil (1080×1350px) para nenhum texto ficar cortado.
- Sugira 2 opções de título curto de alta curiosidade para cada capa antes de finalizar.`
  },
  {
    id: "p11",
    num: 11,
    cat: "Posts & Canva",
    conectores: ["Canva", "Meta Ads"],
    titulo: "Pacote de 6 criativos estáticos de alta conversão no Canva para Meta Ads",
    quando: "Para testar anúncios estáticos rápidos no Feed e Stories sem depender só de vídeo.",
    texto: `Quero criar 6 variações de anúncios estáticos no Canva para rodar em teste no Meta Ads.

1. ENTREVISTA OBRIGATÓRIA:
Antes de desenhar, me faça em um único bloco todas as perguntas necessárias:
- Qual produto/serviço estou anunciando, preço/condição e principal promessa;
- Quais são as 3 maiores dores e 3 maiores objeções de quem compra;
- Se tenho fotos reais do produto/bastidor/rosto para usar ou se faremos 100% tipográfico + elementos;
- Quais formatos preciso (Feed 4:5 e/ou Stories 9:16).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente a oferta principal, promessa central, diferenciais e provas sociais desse produto para futuros pacotes de anúncios.

3. EXECUÇÃO:
Crie no Canva 6 ângulos diferentes para teste A/B:
1) Dor direta ("Cansado de...");
2) Benefício + número concreto;
3) Estilo "Print / Notificação / Post-it" nativo;
4) Comparativo "Sem X vs. Com X";
5) Prova social / depoimento em destaque;
6) Oferta direta + urgência limpa.
Entregue os links editáveis no Canva + texto principal e título de cada anúncio.`
  },
  {
    id: "p12",
    num: 12,
    cat: "Posts & Canva",
    conectores: ["Instagram", "Google Docs"],
    titulo: "Carrossel 'Bastidores / Storytelling Pessoal' que gera conexão real",
    quando: "Para humanizar o perfil usando fotos reais suas do rolo da câmera (sem precisar de design pesado).",
    texto: `Quero montar um carrossel estilo storytelling / foto-dump intencional (sem Canva) usando fotos reais do meu dia a dia ou trajetória para gerar conexão profunda e autoridade.

1. ENTREVISTA OBRIGATÓRIA:
Antes de roteirizar, me pergunte em uma única mensagem:
- Qual história, virada de chave, erro que eu cometi ou bastidor real quero contar;
- Qual lição prática o seguidor vai tirar no final dessa história;
- Quais fotos/prints eu já tenho (ou vou anexar no "+") para ilustrar cada momento;
- Se quero fechar com um convite leve para conhecer meu trabalho ou apenas engajamento.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os marcos da minha história pessoal/profissional que eu compartilhar aqui, para que você consiga conectar storytelling real em futuros conteúdos.

3. EXECUÇÃO:
- Estruture a ordem exata das 7 a 9 fotos com 1 frase curta de impacto sobreposta em cada foto (estilo editorial/subtítulo de filme).
- Escreva uma legenda envolvente com ritmo de leitura fácil no celular e sem clichês de IA.
- Salve uma cópia organizada no Google Docs se eu confirmar.`
  },

  // =========================================================================
  // 2. VÍDEOS UGC & CLONE — 10 PROMPTS
  // =========================================================================
  {
    id: "p13",
    num: 13,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Meta Ads"],
    titulo: "Vídeo de anúncio com seu Clone (Parte 1 + Parte 2, sem legenda)",
    quando: "Anexe sua foto ou vídeo curto no botão '+' do chat para gerar um criativo de tráfego com seu rosto e voz.",
    texto: `Vou anexar minha foto/vídeo de referência no botão "+" para gerarmos um vídeo de anúncio pago com o meu clone direto aqui no chat.

1. ENTREVISTA OBRIGATÓRIA (antes de gerar o vídeo):
Me faça todas as perguntas necessárias em um único bloco:
- Qual produto/serviço estou anunciando e qual a dor específica do cliente;
- Qual a oferta/benefício principal e o CTA exato do anúncio (ex.: "clicar em Saiba mais", "tocar no link abaixo");
- Qual gênero, ritmo e tom da minha voz (ex.: voz masculina natural, conversacional, sem parecer locutor);
- Se já tenho um roteiro rascunhado ou se quer que você escreva 2 opções para eu aprovar antes de renderizar.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o perfil oficial do meu Clone (gênero e estilo da voz, postura de câmera, regra fixa de "SEM legenda embutida" e minha preferência por dividir vídeos maiores em Parte 1 + Parte 2) para eu não precisar repetir isso nunca mais.

3. EXECUÇÃO APÓS EU APROVAR O ROTEIRO:
- Gere o vídeo em português do Brasil, voz natural, olhando para a câmera, SEM legenda embutida e com CTA de anúncio (nada de falar "comenta aqui").
- Divida em 2 clipes curtos mantendo o mesmo cenário e enquadramento:
  • Parte 1: gancho forte (3s) + corpo explicando a solução.
  • Parte 2: fechamento direto com o CTA.`
  },
  {
    id: "p14",
    num: 14,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Meta Ads"],
    titulo: "Vídeo UGC estilo 'Cliente Real / Review Espontâneo' para anúncios",
    quando: "Para criar criativos com cara de vídeo orgânico gravado no celular por um cliente satisfeito.",
    texto: `Quero criar um vídeo estilo UGC (User Generated Content) super natural, com estética de celular na mão (9:16), como se fosse um cliente real contando sua experiência com o meu produto/serviço.

1. ENTREVISTA OBRIGATÓRIA:
Antes de roteirizar e gerar, me faça em um único bloco todas as perguntas necessárias:
- Qual é o produto/serviço e o que ele resolve na prática;
- Qual o perfil da persona que falaria no vídeo (idade aproximada, gênero, ambiente: escritório, casa, carro, loja);
- Qual era o "ceticismo inicial" do cliente antes de testar e o que surpreendeu ele de verdade;
- Se vou anexar imagem do produto/tela no "+" para referência e qual CTA usar no final.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente as personas UGC que mais representam meus compradores reais e os argumentos autênticos que geram identificação.

3. EXECUÇÃO:
- Escreva primeiro o roteiro com linguagem 100% falada (pausas naturais, zero cara de comercial de TV) e aguarde meu OK.
- Após aprovação, gere o vídeo em 9:16, SEM legendas embutidas, dividido em Parte 1 (gancho + descoberta) e Parte 2 (resultado + CTA de anúncio "clique em Saiba mais").`
  },
  {
    id: "p15",
    num: 15,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Instagram"],
    titulo: "Reel orgânico de autoridade com seu Clone (com gatilho de comentário → DM)",
    quando: "Para produzir conteúdo rápido no Instagram sem montar luz e câmera.",
    texto: `Quero gerar um Reel orgânico de autoridade usando o meu clone (vou anexar minha foto/vídeo no "+") estruturado para gerar muitos comentários e DMs.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Qual tema/dica prática quero ensinar hoje;
- Quem é o público exato desse vídeo;
- Qual isca gratuita/link vou entregar no Direct e qual a palavra-chave para as pessoas comentarem (ex.: "MUSE", "QUERO");
- Se o tom deve ser mais provocativo, didático ou bastidor.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minhas iscas digitais ativas e suas palavras-chave de comentário → DM para conectar automaticamente nos próximos roteiros.

3. EXECUÇÃO:
- Monte o roteiro em 3 blocos: Gancho de curiosidade (3s) + 3 pontos práticos sem enrolação + CTA pedindo para comentar a palavra-chave.
- Após meu OK no roteiro, gere o vídeo do meu clone em português do Brasil, voz natural, SEM legenda embutida, dividido em Parte 1 (gancho + conteúdo) e Parte 2 (fechamento com CTA).
- Entregue também a legenda curta + texto da DM para eu configurar na automação.`
  },
  {
    id: "p16",
    num: 16,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Meta Ads"],
    titulo: "Teste de 3 Ganchos (Hooks) diferentes com seu Clone para o mesmo anúncio",
    quando: "O maior hack de tráfego pago: manter o mesmo corpo de vídeo e testar 3 aberturas de 5 segundos.",
    texto: `Quero aplicar o método de teste de Hooks (ganchos) usando o meu clone: gerar 3 aberturas diferentes de 5 a 7 segundos para emendar no mesmo corpo de anúncio.

1. ENTREVISTA OBRIGATÓRIA:
Antes de começar, me pergunte de uma vez:
- Qual produto/oferta estou anunciando e qual o corpo/promessa principal do vídeo;
- Qual gancho já estou usando hoje (se houver) e qual é o meu CTR/retenção atual;
- Vou anexar minha referência no "+" — confirme o tom de voz e cenário desejado.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os ângulos de gancho que vamos testar nesta rodada para compararmos os resultados quando fizermos a auditoria de métricas.

3. EXECUÇÃO:
Escreva 3 ganchos curtos para eu aprovar antes de gerar os clipes:
- Hook A (Dor/Erro caro): interrompe o scroll apontando um prejuízo invisível;
- Hook B (Curiosidade/Bastidor): abre um loop mental impossível de ignorar;
- Hook C (Prova/Número direto): vai direto ao resultado concreto.
Depois do meu OK, gere os 3 clipes curtos do meu clone no mesmo cenário, voz natural em PT-BR e SEM legenda.`
  },
  {
    id: "p17",
    num: 17,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Meta Ads"],
    titulo: "Vídeo UGC estilo 'Problema → Agitação → Demonstração → Solução'",
    quando: "Estrutura clássica de performance para vender produtos digitais, SaaS ou produtos físicos.",
    texto: `Quero produzir um vídeo UGC de alta conversão no formato clássico PAS (Problema → Agitação → Solução + Demonstração) para rodar no Reels e Meta Ads.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas necessárias:
- Qual é o produto/serviço e qual cena visual melhor prova que ele funciona;
- Qual situação frustrante do dia a dia o cliente vive antes de conhecer a solução;
- Qual o tempo estimado ou facilidade real de uso;
- Qual CTA de anúncio usar no final (link, teste grátis, WhatsApp).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente a estrutura PAS validada desse produto (problema central, cena de prova e promessa) para variações futuras.

3. EXECUÇÃO:
- Entregue o roteiro cena a cena com indicação do que mostrar na tela (B-roll / demonstração) + fala natural em PT-BR.
- Após minha aprovação, gere as cenas faladas em 9:16, SEM legendas embutidas, divididas em Parte 1 (Problema + Agitação) e Parte 2 (Solução + CTA de anúncio).`
  },
  {
    id: "p18",
    num: 18,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Instagram"],
    titulo: "Vídeo do Clone respondendo uma dúvida real dos meus comentários/DMs",
    quando: "Transforma perguntas reais da audiência em Reels que convertem seguidores em clientes.",
    texto: `Use os conectores do Instagram e Mensagens do Instagram para encontrar as 5 dúvidas mais frequentes ou mais interessantes que recebi recentemente e transformar a melhor em um vídeo do meu clone.

1. ENTREVISTA OBRIGATÓRIA:
Antes de gerar o vídeo, me pergunte em um único bloco:
- Se prefiro focar em dúvidas técnicas/educativas ou dúvidas de compra/objeções sobre meu produto;
- Qual oferta ou link quero conectar na resposta;
- Se vou anexar minha foto/vídeo de referência no "+" agora.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente essa lista das dúvidas reais mais frequentes da minha audiência ("Banco de Dúvidas Reais") para criarmos uma série semanal.

3. EXECUÇÃO:
- Liste primeiro as 5 melhores perguntas encontradas nos meus comentários/DMs e deixe eu escolher 1.
- Escreva uma resposta direta, didática e sem enrolação (20 a 30 segundos).
- Após meu OK, gere o vídeo do meu clone respondendo olhando para a câmera, voz natural em PT-BR, SEM legenda, dividido em Parte 1 + Parte 2 se necessário.`
  },
  {
    id: "p19",
    num: 19,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Meta Ads"],
    titulo: "Vídeo UGC estilo 'Unboxing / Mostrando por Dentro' do produto ou plataforma",
    quando: "Ideal para SaaS, cursos, e-commerce ou apps — mata a curiosidade de como funciona na prática.",
    texto: `Quero criar um vídeo estilo UGC "Mostrando por dentro / Olha o que chegou" para gerar desejo imediato pelo meu produto/plataforma.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em uma única mensagem todas as perguntas necessárias:
- É um produto físico (unboxing) ou digital/software (tour por dentro)?
- Quais são os 3 detalhes ou funcionalidades que mais dão "efeito uau" quando a pessoa vê pela primeira vez?
- Vou anexar prints/fotos do produto no "+" — qual perfil de apresentador (meu clone ou criador UGC) devo usar?
- Qual é o CTA final (ex.: testar grátis, ver planos, comprar com desconto)?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os 3 "momentos uau" do meu produto para destacarmos sempre em novos vídeos e anúncios.

3. EXECUÇÃO:
- Estruture o roteiro dinâmico com cortes rápidos a cada 3 segundos.
- Após aprovação do roteiro, gere os clipes de fala em 9:16, SEM legenda, voz natural em PT-BR, e me entregue um mini guia de edição indicando exatamente onde encaixar os prints/gravações de tela no CapCut/Edits.`
  },
  {
    id: "p20",
    num: 20,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Meta Ads"],
    titulo: "Vídeo de Quebra de Objeção ('Achei que era caro / difícil, mas...')",
    quando: "Perfeito para remarketing de pessoas que visitaram a página mas ainda não compraram.",
    texto: `Quero criar um vídeo de remarketing (com meu clone ou estilo UGC) focado exclusivamente em quebrar a maior objeção de quem quase comprou de mim mas travou.

1. ENTREVISTA OBRIGATÓRIA:
Antes de escrever, me faça em um único bloco as perguntas essenciais:
- Qual é a objeção nº 1 que trava vendas hoje (preço, falta de tempo, medo de não funcionar, já tentou antes)?
- Qual garantia, prova ou argumento lógico mata essa objeção na hora?
- Vou usar meu clone (anexando referência no "+") ou estilo cliente UGC?
- Qual oferta ou condição especial posso mencionar para quem assistir esse remarketing?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minha matriz de objeções × contra-argumentos oficiais do produto para futuros criativos de remarketing.

3. EXECUÇÃO:
- Crie um roteiro curto (15 a 25s) começando exatamente pela objeção em primeira pessoa ("Eu também achei que... até ver isso aqui").
- Após meu OK, gere o vídeo em PT-BR natural, SEM legenda embutida, com CTA claro de anúncio para voltar à página.`
  },
  {
    id: "p21",
    num: 21,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Instagram"],
    titulo: "Remix de um vídeo vencedor meu em 3 novos roteiros + geração do Clone",
    quando: "Quando um vídeo já deu muito resultado e você quer extrair mais 3 versões sem repetir igual.",
    texto: `Analise pelo conector do Instagram qual foi o meu vídeo/Reel com melhor desempenho recente (ou use o vídeo que eu indicar) e faça um "remix estratégico" gerando 3 novas versões para o meu clone.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Qual vídeo vencedor devo usar como base (ou se devo buscar o top 1 do meu perfil nos últimos 60 dias);
- Se as novas versões serão para Reels orgânicos ou para anúncios pagos no Meta Ads;
- Quais ajustes de voz/cenário/CTA devo manter no meu clone.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente a "fórmula vencedora" desse vídeo (tipo de gancho, ritmo e estrutura) como modelo validado da conta.

3. EXECUÇÃO:
- Dissecção rápida explicando por que o vídeo original venceu.
- Crie 3 novos roteiros mantendo a mesma estrutura vencedora, mas mudando o ângulo/exemplo.
- Assim que eu escolher qual produzir primeiro, gere o vídeo do meu clone em Parte 1 + Parte 2, voz natural em PT-BR e SEM legenda.`
  },
  {
    id: "p22",
    num: 22,
    cat: "UGC & Clone",
    conectores: ["Clone/Vídeo", "Meta Ads"],
    titulo: "Vídeo de Oferta Relâmpago / Aviso de Últimas Vagas com seu Clone",
    quando: "Para campanhas de fechamento de carrinho, lote virando ou promoção de 48h.",
    texto: `Preciso gerar um vídeo direto, urgente e verdadeiro com o meu clone (referência anexada no "+") para avisar de uma oferta por tempo limitado ou encerramento de vagas.

1. ENTREVISTA OBRIGATÓRIA:
Antes de escrever, me faça em uma única mensagem todas as perguntas:
- Qual é a oferta/condição especial e até que dia/hora ela vale;
- Quem deve aproveitar (público exato) e o que ela perde se deixar para depois;
- Qual o CTA exato (link na bio, botão Saiba mais do anúncio ou palavra no Direct);
- Qual o tom de voz (urgência limpa e profissional, sem gritaria nem apelação).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente as datas e regras desta campanha promocional para me lembrar de pausar os anúncios e avisos assim que o prazo encerrar.

3. EXECUÇÃO:
- Escreva 2 opções de roteiro super direto (até 18 segundos) para eu escolher.
- Após meu OK, gere o vídeo do meu clone em PT-BR natural, SEM legenda embutida, pronto para subir nos Stories, Reels ou campanha de remarketing.`
  },

  // =========================================================================
  // 3. POSTAGENS, REELS, STORIES & THREADS — 10 PROMPTS
  // =========================================================================
  {
    id: "p23",
    num: 23,
    cat: "Postagens & Redes",
    conectores: ["Instagram", "Google Docs"],
    titulo: "Calendário editorial de 30 dias baseado no que já funciona no meu Instagram",
    quando: "Para planejar o mês inteiro sem travar na frente da tela branca.",
    texto: `Use o conector do Instagram para auditar meus últimos 30 posts e montar um calendário editorial completo para os próximos 30 dias focado em crescimento + vendas.

1. ENTREVISTA OBRIGATÓRIA:
Antes de montar o calendário, me pergunte em um único bloco:
- Quantas vezes por semana consigo postar no feed (Reels + Carrosséis) de forma realista;
- Qual é o meu foco principal este mês (crescer seguidores, gerar leads no Direct ou vender um produto específico);
- Quais produtos/serviços/iscas preciso promover ao longo do mês;
- Quais dias ou datas comerciais importantes tenho nesse período.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os meus 4 pilares editoriais oficiais, minha frequência ideal de postagem e minha meta mensal de conteúdo.

3. EXECUÇÃO:
- Divida o calendário equilibrando Topo de Funil (alcance), Meio (autoridade/salvamento) e Fundo (conversão/DM).
- Para cada dia, entregue: formato, gancho/título pronto, resumo do conteúdo e CTA exato.
- Salve o calendário completo em um documento .md (ou Google Docs) para eu acompanhar semana a semana.`
  },
  {
    id: "p24",
    num: 24,
    cat: "Postagens & Redes",
    conectores: ["Instagram"],
    titulo: "Sequência de 7 Stories estratégicos para gerar vendas no Direct hoje",
    quando: "Quando você quer acordar os Stories e puxar conversas qualificadas na DM no mesmo dia.",
    texto: `Quero montar uma sequência estratégica de 7 Stories para postar hoje no Instagram com foco em gerar respostas na enquete/caixinha e puxar vendas no Direct.

1. ENTREVISTA OBRIGATÓRIA:
Me faça todas as perguntas necessárias em um único bloco:
- Qual produto, serviço ou diagnóstico quero vender hoje;
- Qual história, bastidor ou dor real posso usar como gancho no Story 1;
- Se tenho algum print de resultado/cliente para encaixar no meio da sequência;
- Qual ação quero no último Story (responder palavra-chave, clicar no link ou votar na enquete para eu chamar no Direct).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o estilo de Stories que funciona melhor pra mim (falado, foto com texto curto ou print de bastidor) para replicarmos esse formato toda semana.

3. EXECUÇÃO:
Entregue os 7 Stories prontos em sequência psicológica:
- Story 1: Quebra de padrão + curiosidade;
- Story 2: Contexto / dor real;
- Story 3: Enquete fácil de responder (aquece o algoritmo);
- Story 4: Virada / explicação do mecanismo;
- Story 5: Prova social ou bastidor real;
- Story 6: Quebra da maior objeção;
- Story 7: CTA direto para o Direct + script de abordagem para quem votar na enquete.`
  },
  {
    id: "p25",
    num: 25,
    cat: "Postagens & Redes",
    conectores: ["Threads", "Instagram"],
    titulo: "Série de 10 posts virais no Threads a partir dos meus melhores conteúdos do Instagram",
    quando: "Para crescer no Threads usando ideias que você já validou no Instagram, sem criar do zero.",
    texto: `Use os conectores do Instagram e do Threads para pegar meus melhores assuntos do Instagram e adaptá-los para a linguagem nativa e conversacional do Threads.

1. ENTREVISTA OBRIGATÓRIA:
Antes de escrever, me faça em um único bloco todas as perguntas:
- Qual é o objetivo no Threads (crescer seguidores, gerar debate/alcance ou levar tráfego para um link/Instagram);
- Qual o meu tom natural por escrito (mais direto, provocador, bastidor diário ou mini-aulas);
- Se quero que você apenas prepare os rascunhos para eu aprovar ou já agende/publique após meu OK.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o meu tom de voz específico para o Threads (curto, humano, sem cara de LinkedIn nem hashtags exageradas).

3. EXECUÇÃO:
- Crie 10 posts nativos para o Threads (misturando 4 frases curtas de impacto, 3 mini-threads de 3 a 4 blocos e 3 perguntas abertas que geram comentários).
- NÃO publique nada automaticamente — apresente os 10 numerados para eu aprovar quais subir.`
  },
  {
    id: "p26",
    num: 26,
    cat: "Postagens & Redes",
    conectores: ["Instagram", "Facebook", "Threads"],
    titulo: "Reaproveitamento Multiplataforma: 1 ideia → Instagram + Facebook + Threads",
    quando: "Para multiplicar sua presença nas 3 redes da Meta com uma única ideia central.",
    texto: `Quero pegar UMA ideia/conteúdo meu e desdobrar com linguagem nativa para Instagram, Página do Facebook e Threads usando os conectores sociais.

1. ENTREVISTA OBRIGATÓRIA:
Antes de adaptar, me faça em uma única mensagem todas as perguntas:
- Qual é a ideia central, link ou post original que vamos multiplicar;
- Qual público está mais forte em cada rede minha (se houver diferença entre IG, Facebook e Threads);
- Qual link ou CTA devo usar em cada plataforma;
- Se devo apenas entregar pronto para revisão ou preparar a publicação após sua aprovação.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente as diferenças de estilo entre meu Instagram, minha Página do Facebook e meu Threads para sempre adaptar automaticamente sem copiar-e-colar robótico.

3. EXECUÇÃO:
Entregue pronto e separado por rede:
- Instagram: roteiro de Reel ou carrossel + legenda SEO + sugestão de 3 Stories de apoio;
- Facebook: texto um pouco mais desenvolvido (que performa melhor no feed do Face) + chamada para comentários;
- Threads: versão direta, opinativa e conversacional em 2 a 3 blocos curtos.
Aguarde meu "Pode publicar" antes de qualquer postagem.`
  },
  {
    id: "p27",
    num: 27,
    cat: "Postagens & Redes",
    conectores: ["Instagram"],
    titulo: "Otimização completa da Bio, Destaques e 3 Posts Fixados do Instagram",
    quando: "Para transformar visitantes que chegam de Reels e anúncios em seguidores e leads.",
    texto: `Use o conector do Instagram para analisar meu perfil atual (foto, nome de busca, bio, link, destaques e 3 posts fixados) como se fosse um visitante frio chegando de um anúncio pela primeira vez.

1. ENTREVISTA OBRIGATÓRIA:
Antes de propor mudanças, me faça todas as perguntas necessárias em um único bloco:
- O que exatamente eu vendo e para quem (público ideal);
- Qual a ação nº 1 que eu quero que quem entra no meu perfil faça (clicar no link, mandar DM, baixar isca ou comprar);
- Quais provas de autoridade reais eu tenho (números, clientes, projetos, experiência) que ainda não estão claras na bio.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu posicionamento oficial, proposta de valor em 1 frase e meu funil principal de entrada pelo perfil.

3. EXECUÇÃO:
- Aponte sem rodeios o que está confuso ou fazendo eu perder seguidores hoje;
- Entregue 3 opções de Nome de Busca (SEO) + 3 opções de Bio (até 150 caracteres);
- Desenhe a estrutura ideal de 4 Destaques estratégicos ("Comece aqui", "Método", "Resultados", "Oferta") e o roteiro exato dos 3 Posts Fixados.`
  },
  {
    id: "p28",
    num: 28,
    cat: "Postagens & Redes",
    conectores: ["Instagram"],
    titulo: "Legenda otimizada para SEO do Instagram + Gatilho de Comentário",
    quando: "Para fazer seus posts aparecerem na busca do Instagram e dispararem automações no Direct.",
    texto: `Quero escrever uma legenda de alta conversão e otimizada para a busca (SEO) do Instagram para um post/Reel que estou prestes a publicar.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte tudo de uma vez em um único bloco:
- Sobre o que é o post/Reel (ou me deixe colar o roteiro/link);
- Quais palavras-chave meu cliente ideal digitaria na busca do Instagram para achar esse assunto;
- Qual palavra-chave quero usar para disparar minha automação de comentário → DM (ou se prefiro CTA de salvamento/compartilhamento);
- Prefiro legenda curta (até 5 linhas), média ou estilo mini-artigo?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu banco principal de palavras-chave de SEO do nicho e meu estilo preferido de formatação de legendas (quebras de linha, uso moderado de emojis).

3. EXECUÇÃO:
Entregue 2 versões da legenda:
- Versão A (Direta & Rápida): 2 primeiras linhas magnéticas antes do "ver mais" + resumo em tópicos + CTA forte de comentário;
- Versão B (Storytelling & SEO): narrativa envolvente com palavras-chave distribuídas naturalmente + texto alternativo (Alt Text) otimizado para o Instagram.`
  },
  {
    id: "p29",
    num: 29,
    cat: "Postagens & Redes",
    conectores: ["Facebook"],
    titulo: "Estratégia de postagens nativas para Página do Facebook (alcance orgânico)",
    quando: "Para reativar sua Página do Facebook sem depender só do espelhamento automático do Instagram.",
    texto: `Use o conector do Facebook para analisar minha Página atual e criar um plano prático de 7 postagens nativas feitas para o algoritmo do Facebook (que valoriza comentários longos e compartilhamentos).

1. ENTREVISTA OBRIGATÓRIA:
Antes de criar, me faça em um único bloco todas as perguntas:
- Qual é o perfil de público que me segue no Facebook (faixa etária, interesses, se é diferente do Instagram);
- Qual objetivo quero priorizar na Página (tráfego pro site/WhatsApp, aquecimento para Meta Ads ou engajamento orgânico);
- Se há ofertas ou links que quero incluir no primeiro comentário (para não derrubar alcance no post).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o perfil da audiência da minha Página do Facebook e a regra de colocar links externos sempre no primeiro comentário.

3. EXECUÇÃO:
- Crie 7 posts variados (2 perguntas de debate, 2 histórias/opiniões com foto, 2 dicas práticas em lista e 1 oferta direta) prontos com texto principal + texto do primeiro comentário.
- NÃO publique automaticamente — aguarde minha revisão.`
  },
  {
    id: "p30",
    num: 30,
    cat: "Postagens & Redes",
    conectores: ["Instagram", "Threads"],
    titulo: "Roteiro de Série de Conteúdo em 5 Episódios (para viciar seguidores)",
    quando: "Séries numeradas ('Ep. 1 de 5') aumentam absurdamente a taxa de seguidores por visualização.",
    texto: `Quero criar uma Série de Conteúdo em 5 episódios para o Instagram (Reels) com desdobramento no Threads, desenhada para fazer quem assistir o Episódio 1 clicar em "Seguir" na hora para não perder o resto.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em uma única mensagem:
- Qual grande transformação, desafio ou tema do meu nicho rende 5 episódios conectados;
- Se prefiro gravar eu mesmo, usar meu clone ou misturar tela + narração;
- Qual produto/serviço ou isca gratuita quero revelar/oferecer no Episódio 5;
- Quanto tempo médio por episódio (30s, 45s ou 60s).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o nome dessa série e o mapa dos 5 episódios para manter continuidade nos roteiros e nos CTAs ("No próximo episódio...").

3. EXECUÇÃO:
Entregue o mapa completo da série em documento .md:
- Nome magnético da série + gancho fixo de abertura;
- Roteiro completo de cada um dos 5 episódios com gancho de continuidade no final (cliffhanger);
- 1 post no Threads de bastidor para cada episódio.`
  },
  {
    id: "p31",
    num: 31,
    cat: "Postagens & Redes",
    conectores: ["Instagram"],
    titulo: "Banco de 20 Ganchos (Hooks) Virais sob medida para o meu nicho",
    quando: "Para nunca mais começar um Reel ou carrossel com 'Oi gente, hoje eu vou falar sobre...'.",
    texto: `Analise meu perfil pelo conector do Instagram e crie um banco personalizado de 20 ganchos (hooks) de abertura para meus próximos Reels e carrosséis — proibindo qualquer clichê genérico.

1. ENTREVISTA OBRIGATÓRIA:
Antes de gerar os ganchos, me pergunte em um único bloco:
- Quais os 3 assuntos principais que vou abordar nas próximas 2 semanas;
- Qual é o perfil exato de quem quero atrair (e quem eu NÃO quero atrair);
- Quais números, resultados ou bastidores reais posso citar nos ganchos.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os estilos de gancho que eu aprovar (os meus favoritos) no meu "Manual de Copy Pessoal" para reutilizar automaticamente.

3. EXECUÇÃO:
Entregue 20 ganchos prontos divididos em 4 categorias (5 de cada):
1) Quebra de crença / contraintuitivo;
2) Erro caro / alerta prático;
3) Bastidor real / teste na prática;
4) Promessa específica + prova.
Para cada gancho, inclua uma sugestão de ação visual para os primeiros 3 segundos.`
  },
  {
    id: "p32",
    num: 32,
    cat: "Postagens & Redes",
    conectores: ["Instagram", "Browser"],
    titulo: "Auditoria de Post antes de publicar (Nota de 0 a 10 + Melhorias)",
    quando: "Use sempre antes de subir um Reel ou carrossel importante para corrigir falhas de retenção.",
    texto: `Vou te enviar o roteiro, legenda ou print de um post/Reel que estou prestes a publicar no Instagram. Quero que você aja como um diretor criativo exigente e audite tudo antes de eu postar.

1. ENTREVISTA OBRIGATÓRIA:
Antes de dar o veredito, me pergunte em uma única mensagem (pulando o que eu já colar):
- Qual é o objetivo exato deste post (seguidores novos, salvamentos, comentários → DM ou venda direta);
- Para qual nível de público ele fala (frio, morno ou quente);
- Se esse post também será impulsionado no Meta Ads depois.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os critérios de qualidade que eu mais valorizo nas revisões (ex.: clareza nos 3 primeiros segundos, zero enrolação, CTA único).

3. EXECUÇÃO:
Entregue um diagnóstico direto:
- Nota de 0 a 10 em 4 pilares: Gancho (3s), Clareza/Ritmo, Valor Prático e Força do CTA;
- O que está fraco ou confuso (sem passar pano);
- Versão reescrita e melhorada pronta para copiar e publicar.`
  },

  // =========================================================================
  // 4. DIRECT (DM) & COMENTÁRIOS — 9 PROMPTS
  // =========================================================================
  {
    id: "p33",
    num: 33,
    cat: "DM & Comentários",
    conectores: ["Instagram", "Mensagens do Instagram"],
    titulo: "Responder comentários antigos que ficaram sem resposta antes da automação",
    quando: "Quando você postou um vídeo e ligou a automação depois — a MUSE faz o pente-fino e manda a DM.",
    texto: `Use os conectores do Instagram e Mensagens do Instagram para atender os comentários que ficaram sem resposta em um post/Reel meu (antes da minha automação ativar).

1. ENTREVISTA OBRIGATÓRIA:
Antes de tocar em qualquer comentário ou DM, me faça em um único bloco todas as perguntas:
- Qual é o link ou título exato do post/Reel;
- Qual link/material devo enviar na DM e qual texto base você prefere;
- Se devo responder também o comentário publicamente (e com quais 3 variações curtas);
- Se existe algum limite máximo de pessoas por rodada que você quer definir.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu padrão oficial de atendimento nos comentários (tom humano, 3 variações de resposta pública para não repetir igual, e regra absoluta de NUNCA responder quem já teve resposta minha).

3. EXECUÇÃO SEGURA:
- Primeiro, liste quantos comentários estão sem resposta e me mostre os textos que você vai usar para eu dar o OK;
- Após meu aval, responda em ritmo natural (pausas entre ações), pule qualquer comentário já respondido e no final me traga a lista de quem foi atendido e se algum falhou por DM fechada.`
  },
  {
    id: "p34",
    num: 34,
    cat: "DM & Comentários",
    conectores: ["Mensagens do Instagram"],
    titulo: "Triagem inteligente das minhas DMs para encontrar leads quentes de compra",
    quando: "Quando a caixa de entrada está cheia e você não quer perder ninguém pronto para comprar.",
    texto: `Acesse minhas conversas recentes pelo conector Mensagens do Instagram e faça uma triagem para destacar quem está mais quente para comprar ou contratar meu serviço hoje.

1. ENTREVISTA OBRIGATÓRIA:
Antes de analisar a caixa de entrada, me faça em um único bloco todas as perguntas:
- Quais produtos/serviços eu vendo hoje e quais palavras indicam alta intenção de compra (ex.: "preço", "como funciona", "quero contratar", "link");
- De quantos dias atrás devo puxar as mensagens (ex.: últimas 48h ou 7 dias);
- Qual o próximo passo ideal para um lead quente (enviar link de checkout, agendar call ou pedir WhatsApp).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os critérios de classificação de leads da minha conta (Quente / Morno / Curioso) e meus links oficiais de fechamento/agendamento.

3. EXECUÇÃO:
- NÃO envie nenhuma mensagem ainda;
- Entregue uma lista priorizada (Quentes primeiro) com: @usuário, resumo em 1 linha do que a pessoa perguntou e sugestão personalizada de resposta pronta para eu aprovar e você enviar.`
  },
  {
    id: "p35",
    num: 35,
    cat: "DM & Comentários",
    conectores: ["Mensagens do Instagram"],
    titulo: "Criar script conversacional de qualificação e venda no Direct (sem parecer robô)",
    quando: "Para transformar quem pediu informações no Direct em cliente pagante com 4 perguntas leves.",
    texto: `Quero montar um roteiro completo de atendimento e vendas no Direct do Instagram baseado no meu estilo natural de conversar.

1. ENTREVISTA OBRIGATÓRIA:
Me faça todas as perguntas necessárias em um único bloco:
- Qual produto/serviço vou vender no Direct e qual o ticket médio;
- Quem é o cliente ideal e o que desqualifica um lead (para eu não perder tempo);
- Qual a oferta/próximo passo (link direto, diagnóstico gratuito, call de 15 min ou WhatsApp);
- Como eu costumo cumprimentar e falar (ex.: "fala [nome]", "tudo bem?", sem formalidade excessiva).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente este Playbook de Vendas no Direct (etapas de qualificação, respostas às objeções e meu tom de voz) para usar sempre que eu pedir ajuda para responder clientes.

3. EXECUÇÃO:
Entregue o fluxo pronto em 5 etapas:
1) Abertura quente (quando a pessoa manda "quero" ou pergunta preço);
2) 3 perguntas curtas de diagnóstico (1 por mensagem);
3) Conexão da dor com a oferta;
4) Respostas prontas para as 5 objeções mais comuns ("tá caro", "vou pensar", "não tenho tempo", "serve pra mim?", "depois eu vejo");
5) Follow-up leve de 24h e 72h.`
  },
  {
    id: "p36",
    num: 36,
    cat: "DM & Comentários",
    conectores: ["Mensagens do Instagram"],
    titulo: "Recuperar leads que pediram o link/preço na DM e sumiram (Follow-up)",
    quando: "Dinheiro na mesa: reativar conversas que esfriaram nos últimos 3 a 14 dias.",
    texto: `Use o conector Mensagens do Instagram para identificar conversas dos últimos dias onde a pessoa demonstrou interesse ou recebeu um link, mas parou de responder.

1. ENTREVISTA OBRIGATÓRIA:
Antes de listar ou redigir, me pergunte em uma única mensagem:
- Qual janela de dias devo olhar (ex.: últimos 7 ou 14 dias);
- Quais palavras-chave ou links indicam que a pessoa era um lead real (e não só um amigo ou spam);
- Se existe algum bônus, condição ou argumento extra que posso usar na retomada.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meus 3 modelos favoritos de follow-up educado (sem parecer desesperado) para rodarmos essa rotina toda semana.

3. EXECUÇÃO:
- Traga a lista de leads que esfriaram com o contexto da última mensagem de cada um;
- Escreva uma mensagem curta e personalizada de follow-up para cada pessoa (máximo 2 linhas, terminando com pergunta fácil de responder);
- NÃO envie nada antes da minha aprovação individual ou em lote.`
  },
  {
    id: "p37",
    num: 37,
    cat: "DM & Comentários",
    conectores: ["Mensagens do Instagram", "Google Docs"],
    titulo: "Minerar objeções reais e vocabulário exato do cliente nas minhas DMs",
    quando: "Ouro puro para copy de anúncios e páginas de venda: usar as palavras exatas que seus seguidores usam.",
    texto: `Analise o histórico recente do conector Mensagens do Instagram para extrair um relatório de "Voz do Cliente" (dores reais, dúvidas repetidas, objeções e frases exatas que as pessoas escrevem).

1. ENTREVISTA OBRIGATÓRIA:
Antes de rodar a leitura, me pergunte de uma vez:
- Qual período devo analisar (ex.: últimos 30 ou 60 dias);
- Qual produto/tema específico quero investigar;
- Se quero salvar o relatório final também no Google Docs.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o "Vocabulário Real da Audiência" (as 10 dores e 10 objeções mais repetidas com as palavras exatas dos seguidores) para usar como base em todas as futuras copies e anúncios.

3. EXECUÇÃO:
Entregue um relatório organizado (anonimizando nomes de clientes) com:
1) Top 10 dúvidas que se repetem;
2) Top 5 objeções que impedem a compra;
3) Frases literais poderosas que podem virar títulos de anúncios e ganchos de Reels;
4) 5 ideias imediatas de conteúdo baseadas no que descobrimos.`
  },
  {
    id: "p38",
    num: 38,
    cat: "DM & Comentários",
    conectores: ["Instagram", "Mensagens do Instagram"],
    titulo: "Criar funil completo de Comentário → DM (para SupiChat / ManyChat / nativo)",
    quando: "Para estruturar toda a régua de mensagens automáticas antes de ligar um post com palavra-chave.",
    texto: `Quero desenhar um funil completo de Comentário → Direct para um post/Reel novo, pronto para eu colar no SupiChat / ManyChat ou operar por aqui.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas:
- Qual é o tema do post e qual a palavra-chave escolhida (ou se quer 3 sugestões curtas);
- O que a pessoa vai receber (link de guia, PDF, aula, cupom ou diagnóstico);
- Se quero pedir para seguir o perfil antes de liberar ou entregar direto;
- Qual o objetivo depois que ela clicar (captura de lead na página, compra direta ou puxar conversa na DM).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu estilo padrão de automações Comentário → DM (se uso filtro de seguidor, tempo de lembrete pendente e tom das respostas públicas).

3. EXECUÇÃO:
Entregue tudo pronto para copiar e colar:
- 5 variações de resposta pública nos comentários;
- Mensagem 1 (entrega imediata + texto do botão);
- Mensagem 2 (lembrete após 30 minutos para quem não clicou);
- Mensagem 3 (follow-up de 20 horas puxando conversa para venda ou oferta principal).`
  },
  {
    id: "p39",
    num: 39,
    cat: "DM & Comentários",
    conectores: ["Instagram"],
    titulo: "Pente-fino de engajamento nos comentários dos meus últimos 5 posts",
    quando: "Responder comentários rapidamente dobra a entrega do post no algoritmo do Instagram.",
    texto: `Use o conector do Instagram para verificar todos os comentários ainda sem resposta nos meus últimos 5 posts/Reels e preparar respostas humanas que gerem ainda mais conversa.

1. ENTREVISTA OBRIGATÓRIA:
Antes de preparar as respostas, me pergunte em uma única mensagem:
- Qual é o meu tom de voz nos comentários (mais descontraído, técnico, com emojis ou direto);
- Se há algum comentário sobre oferta/preço que devo direcionar para o Direct;
- Se prefiro revisar todas as respostas antes de você publicar.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu estilo de resposta nos comentários (palavras que uso, nível de informalidade e regra de sempre puxar uma mini-pergunta de volta quando fizer sentido).

3. EXECUÇÃO:
- Liste os comentários sem resposta agrupados por post, ignorando spam/bots;
- Sugira uma resposta curta, personalizada e humana para cada um;
- Só publique as respostas depois do meu OK.`
  },
  {
    id: "p40",
    num: 40,
    cat: "DM & Comentários",
    conectores: ["Mensagens do Instagram", "Google Docs"],
    titulo: "Criar FAQ Inteligente da Marca baseado nas perguntas reais do Direct",
    quando: "Para criar uma base de respostas rápidas que você, sua equipe ou a própria MUSE podem usar.",
    texto: `Analise minhas DMs recentes pelo conector Mensagens do Instagram e monte o FAQ Oficial da minha marca com respostas claras, persuasivas e prontas para copiar.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Quais produtos/serviços, preços, formas de pagamento, prazos e garantias precisam estar 100% corretos no FAQ;
- Existe alguma política importante (reembolso, suporte, horário de atendimento) que devo incluir;
- Onde prefere salvar o FAQ (documento .md e/ou Google Docs).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o "FAQ Oficial da Marca" completo (preços, links, regras e garantias) para que você nunca erre nenhuma informação ao redigir respostas ou anúncios.

3. EXECUÇÃO:
- Organize o FAQ por categorias (Sobre o Produto, Preço/Pagamento, Como Funciona, Garantia/Suporte);
- Para cada pergunta, escreva 1 resposta versão curta (para DM/WhatsApp) e 1 versão detalhada (para página de vendas).`
  },
  {
    id: "p41",
    num: 41,
    cat: "DM & Comentários",
    conectores: ["Facebook", "Instagram"],
    titulo: "Moderação e proteção contra spam/críticas nos comentários de anúncios ativos",
    quando: "Comentários negativos sem resposta ou spam em anúncios ativos derrubam seu CTR e aumentam o CPA.",
    texto: `Use os conectores do Instagram, Facebook e Gerenciador de Negócios para checar os comentários nos meus anúncios ativos e identificar dúvidas de compra, críticas ou spam.

1. ENTREVISTA OBRIGATÓRIA:
Antes de agir, me pergunte em um único bloco:
- Qual conta de anúncios devo verificar;
- Qual postura adotar diante de críticas ou dúvidas de preço nos comentários (responder publicamente com elegância e chamar na DM?);
- O que devo marcar para ocultar (ex.: golpes, links de terceiros, ofensas).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minha política de moderação de comentários em anúncios pagos (o que responder, o que levar pra DM e o que ocultar).

3. EXECUÇÃO:
- Traga o relatório dos comentários encontrados nos anúncios ativos separados em: 1) Dúvidas quentes de compra, 2) Objeções/Críticas e 3) Spam;
- Prepare as respostas ideais para cada item e aguarde minha aprovação antes de responder ou ocultar qualquer comentário.`
  },

  // =========================================================================
  // 5. TRÁFEGO PAGO (META ADS) — 12 PROMPTS
  // =========================================================================
  {
    id: "p42",
    num: 42,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Criar campanha completa PAUSADA no Gerenciador de Anúncios + Documento .md",
    quando: "O fluxo mais seguro para subir uma campanha nova do zero sem risco de gastar verba errada.",
    texto: `Quero que você monte uma campanha completa no Gerenciador de Anúncios usando o conector do Gerenciador de Negócios / Browser integrado, deixando tudo PAUSADO para eu revisar antes de ligar.

1. ENTREVISTA OBRIGATÓRIA (antes de abrir o Gerenciador):
Me faça todas as perguntas necessárias em um único bloco numerado:
- Qual conta de anúncios (nome/ID) e qual Pixel/Conjunto de dados usar;
- Qual o objetivo (Vendas, Leads, Mensagens ou Engajamento) e o orçamento diário;
- Qual o público/região, URL de destino (com UTMs?) e quais criativos/textos já temos prontos;
- Qual a nomenclatura padrão que prefiro nas campanhas.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os dados técnicos desta conta (Nome/ID da conta de anúncios, Pixel principal, Página do Facebook, Instagram vinculado, padrão de nomenclatura e regra absoluta de SEMPRE criar campanhas PAUSADAS).

3. EXECUÇÃO SEGURA:
- Monte a estrutura limpa (ex.: 1 conjunto aberto/Advantage+ e 1 segmentado ou conforme combinarmos) tudo PAUSADO;
- Gere um documento .md completo com toda a estrutura, segmentação, verba, textos e links;
- Aguarde meu comando explícito "Pode ligar a campanha" antes de ativar qualquer anúncio.`
  },
  {
    id: "p43",
    num: 43,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Instagram", "Browser"],
    titulo: "Impulsionar/Escalar um Reel validado (Engajamento → Comentário → DM)",
    quando: "Quando um Reel já performou bem no orgânico e você quer multiplicar comentários e leads no Direct.",
    texto: `Quero escalar no Meta Ads um Reel do meu Instagram que já validou organicamente com o mecanismo de comentário → DM.

1. ENTREVISTA OBRIGATÓRIA:
Antes de subir a campanha, me pergunte em um único bloco:
- Qual o link exato do Reel (ou se devo pegar o último postado no @perfil);
- Qual a palavra-chave nos comentários e se a automação de DM já está ligada;
- Qual conta de anúncios usar, orçamento diário e público (aberto Brasil, local ou interesses);
- Se quero que você pesquise antes o padrão de anúncios de comentário → DM no meu nicho.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu formato preferido de campanha de Boost de Reel (sempre usar publicação existente pelo ID para preservar curtidas e comentários + objetivo de Engajamento).

3. EXECUÇÃO:
- Monte a campanha usando a publicação existente no Instagram (sem duplicar como dark post);
- Deixe campanha, conjuntos e anúncios PAUSADOS e entregue o documento .md completo da estratégia para minha aprovação antes de ligar.`
  },
  {
    id: "p44",
    num: 44,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Campanha de Remarketing Quente (Visitantes do Site + Engajamento IG 30d)",
    quando: "Para perseguir quem visitou sua página ou interagiu no Instagram e fechar as vendas que ficaram na trave.",
    texto: `Quero estruturar uma campanha dedicada de Remarketing Quente no Meta Ads para converter quem já me conhece mas ainda não comprou.

1. ENTREVISTA OBRIGATÓRIA:
Me faça todas as perguntas necessárias em um único bloco:
- Qual conta de anúncios e Pixel vamos usar;
- Quais públicos personalizados já existem (Visitantes 7d/30d, InitiateCheckout, Envolvimento IG 30d, Lista de Leads) ou se preciso criar no Gerenciador;
- Qual a verba diária de remarketing e quais criativos de quebra de objeção/prova social vamos subir;
- Qual o público que devemos EXCLUIR (ex.: quem já comprou nos últimos 180 dias).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os nomes dos meus públicos personalizados de remarketing e a regra obrigatória de sempre excluir compradores/convertidos.

3. EXECUÇÃO:
- Crie ou valide os públicos personalizados e monte a campanha de Remarketing PAUSADA (com exclusão de compradores conferida);
- Entregue o resumo em documento .md + sugestões de copy de fechamento para minha aprovação.`
  },
  {
    id: "p45",
    num: 45,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Estrutura de Teste de Criativos 3×3 (sem queimar verba)",
    quando: "Método científico para descobrir criativos campeões antes de colocar dinheiro pesado.",
    texto: `Quero montar uma campanha laboratorial de Teste de Criativos (ABO ou CBO controlada) no Meta Ads para validar novos vídeos/artes com baixo custo.

1. ENTREVISTA OBRIGATÓRIA:
Antes de configurar, me pergunte em uma única mensagem:
- Qual conta de anúncios, objetivo de conversão e orçamento total diário para o teste;
- Quantos criativos novos vamos testar (e se são vídeos do clone, UGC ou estáticos do Canva);
- Qual é a minha meta de CPA/CPL e qual critério de corte vamos usar (ex.: pausar após gastar 1,5× o CPA sem venda).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente a minha regra oficial de teste de criativos (orçamento por conjunto, tempo mínimo de análise e critério matemático de pausar/escalar).

3. EXECUÇÃO:
- Estruture a campanha de teste PAUSADA isolando os criativos para leitura limpa de dados (CTR, Hook Rate, CPC e CPA);
- Gere um documento .md com a tabela de acompanhamento e regras de decisão para os próximos 3 dias.`
  },
  {
    id: "p46",
    num: 46,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Campanha de Captação de Leads para WhatsApp ou Direct (Negócio Local / Serviços)",
    quando: "Para clínicas, agências, consultores e negócios locais gerarem conversas qualificadas todo dia.",
    texto: `Quero montar uma campanha no Meta Ads focada em gerar conversas qualificadas no WhatsApp ou Direct do Instagram.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas:
- Qual conta de anúncios, cidade/raio de atendimento (ou Brasil inteiro) e verba diária;
- O destino é WhatsApp Business ou Direct do Instagram?
- Qual o serviço principal e qual filtro de qualificação devemos colocar na mensagem inicial automática (para evitar curiosos);
- Quais horários de atendimento funcionam melhor (se vale programar veiculação).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minha região de atendimento, horário comercial e a mensagem de saudação/qualificação padrão para anúncios de mensagem.

3. EXECUÇÃO:
- Crie a campanha de Engajamento/Mensagens PAUSADA no Gerenciador de Anúncios com a mensagem de boas-vindas e perguntas pré-preenchidas configuradas;
- Entregue o resumo completo em .md para eu revisar antes de ligar.`
  },
  {
    id: "p47",
    num: 47,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Campanha de Vendas / Conversão Direta (Advantage+ vs. Manual)",
    quando: "Para e-commerce, infoprodutos ou SaaS otimizados para Purchase / Assinatura.",
    texto: `Quero estruturar uma campanha de Vendas (Conversão no site) no Meta Ads comparando uma estrutura Advantage+ com uma estrutura manual controlada.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte tudo de uma vez em um único bloco:
- Conta de anúncios, Pixel, evento de conversão (Purchase / Subscribe) e URL da página de vendas;
- Ticket do produto, CPA máximo aceitável e orçamento diário inicial;
- Quais criativos vencedores já tenho disponíveis para subir;
- Se já existe histórico de compras suficiente no Pixel (mais de 50 eventos/semana ou conta nova).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu ticket médio, CPA alvo, ROAS mínimo saudável e a página de destino principal deste produto.

3. EXECUÇÃO:
- Recomende a divisão ideal de verba baseada na maturidade do Pixel;
- Monte a campanha completa PAUSADA no Gerenciador de Anúncios (com parâmetros UTM corretos nos links);
- Entregue o documento .md com checklist pré-voo antes de eu autorizar ligar.`
  },
  {
    id: "p48",
    num: 48,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Plano de Escala Seguro (como subir verba sem destruir o CPA)",
    quando: "Quando uma campanha está vendendo bem e você quer aumentar o orçamento sem quebrar o algoritmo.",
    texto: `Acesse minha conta de anúncios pelo Gerenciador de Negócios / Browser, analise minhas campanhas lucrativas dos últimos 7 dias e monte um Plano de Escala Seguro.

1. ENTREVISTA OBRIGATÓRIA:
Antes de propor ajustes, me pergunte em uma única mensagem:
- Qual conta de anúncios e qual campanha específica quero escalar;
- Qual é o meu orçamento atual e até quanto por dia quero chegar;
- Qual o meu limite máximo de CPA (ou ROAS mínimo) durante a escala;
- Tenho criativos novos prontos para alimentar a escala ou só os atuais?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minha política de escala segura (ex.: aumento máximo de 20% a cada 48h ou escala horizontal duplicando conjunto campeão).

3. EXECUÇÃO:
- Analise frequência, saturação de público e estabilidade de CPA dos últimos 7 dias na fonte;
- Entregue um plano passo a passo (Dia 1 ao Dia 14) dizendo exatamente o que aumentar, o que duplicar e quando parar;
- NÃO altere nenhum orçamento sem minha confirmação explícita.`
  },
  {
    id: "p49",
    num: 49,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Limpeza e Reestruturação de Conta de Anúncios Bagunçada",
    quando: "Para gestores que assumem uma conta cheia de campanhas antigas competindo entre si (sobreposição).",
    texto: `Faça um raio-X estrutural da minha conta de anúncios pelo Gerenciador de Negócios para eliminar bagunça, sobreposição de públicos e verba vazando em conjuntos ruins.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas:
- Qual conta de anúncios devo auditar;
- Qual o objetivo principal do negócio hoje e qual a verba mensal total;
- Existe alguma campanha que NÃO pode ser tocada de jeito nenhum?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente a arquitetura limpa definida para esta conta (quantas campanhas ativas manter e o papel de cada uma: Aquisição, Teste e Remarketing).

3. EXECUÇÃO:
- Mapeie todas as campanhas ativas e dos últimos 30 dias;
- Aponte onde há canibalização/sobreposição, verba fragmentada demais ou anúncios com gasto alto sem retorno;
- Entregue um plano de reorganização em documento .md (sem pausar nem deletar nada antes do meu OK).`
  },
  {
    id: "p50",
    num: 50,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Instagram"],
    titulo: "Campanha de Crescimento de Seguidores Qualificados (Visitas ao Perfil)",
    quando: "Para encher o topo do funil atraindo seguidores certos todos os dias com custo baixo.",
    texto: `Quero criar uma campanha contínua de Crescimento de Seguidores (Tráfego → Visitas ao Perfil do Instagram) usando meus melhores Reels orgânicos.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Qual conta de anúncios e qual @perfil do Instagram vamos crescer;
- Qual orçamento diário (ex.: R$ 20 a R$ 50/dia) e região/público-alvo;
- Quais 3 Reels já trouxeram mais seguidores organicamente (ou quer que eu descubra pelo conector do Instagram?).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meu custo alvo por seguidor/visita ao perfil e os 3 melhores Reels de atração da conta.

3. EXECUÇÃO:
- Selecione os melhores criativos (ou cruze os dados do Instagram para escolher os 3 com maior taxa de novos seguidores);
- Monte a campanha de Visitas ao Perfil PAUSADA no Gerenciador de Anúncios;
- Entregue o resumo em .md com as métricas que vamos acompanhar nos primeiros 7 dias.`
  },
  {
    id: "p51",
    num: 51,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads"],
    titulo: "Pacote Completo de Copies para Meta Ads (3 ângulos × 3 formatos)",
    quando: "Para criar textos principais, títulos e descrições sem soar genérico nem tomar bloqueio de política.",
    texto: `Quero gerar um pacote completo e testável de copies para meus anúncios no Meta Ads, já revisadas contra termos que causam reprovação ou bloqueio na Meta.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em uma única mensagem todas as perguntas:
- Qual o produto/serviço, preço/condição e principal transformação;
- Quem é o cliente ideal e quais são as 3 maiores dores e 3 maiores objeções;
- Qual o botão de CTA que vamos usar (Saiba mais, Cadastre-se, Enviar mensagem, Comprar agora);
- O nicho é sensível a políticas da Meta (saúde, estética, finanças, renda extra)?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o "Guia de Compliance & Copy" desta oferta (termos proibidos a evitar e os melhores ângulos aprovados).

3. EXECUÇÃO:
Entregue em formato organizado pronto para colar no Ads Manager:
- 3 ângulos (Dor, Bastidor/Prova e Oferta Direta);
- Para cada ângulo: 1 copy curta (até 3 linhas), 1 copy média (estrutura PAS) e 1 copy longa (storytelling);
- 6 títulos de impacto (até 40 caracteres) + 3 descrições de apoio.`
  },
  {
    id: "p52",
    num: 52,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Diagnóstico e Correção de Anúncio Rejeitado ou Conta com Restrição",
    quando: "Quando a Meta rejeita um anúncio sem explicar direito o motivo.",
    texto: `Use o Browser integrado / Gerenciador de Negócios para inspecionar um anúncio rejeitado (ou alerta de qualidade da conta) e me ajudar a corrigir sem arriscar bloqueio.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Qual conta de anúncios e qual o nome do anúncio rejeitado;
- Qual o nicho/produto anunciado e qual a página de destino (URL);
- Você já pediu revisão manual ou ainda não mexeu?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente quais termos, promessas ou elementos visuais dispararam rejeição nesta conta para nunca mais repetirmos em futuros criativos.

3. EXECUÇÃO:
- Verifique na fonte o texto, imagem/vídeo e a página de destino contra as Políticas de Publicidade da Meta;
- Aponte exatamente qual frase ou elemento causou a rejeição;
- Entregue uma versão segura reescrita do anúncio (ou o texto exato de recurso se foi falso positivo) antes de qualquer ação.`
  },
  {
    id: "p53",
    num: 53,
    cat: "Tráfego Pago",
    conectores: ["Meta Ads", "Google Docs"],
    titulo: "Configurar Padrão Profissional de Parâmetros UTM para Todos os Anúncios",
    quando: "Para saber exatamente qual criativo e conjunto gerou cada venda no GA4, CRM ou checkout.",
    texto: `Quero criar e padronizar os parâmetros UTM dinâmicos da Meta para minha conta de anúncios, garantindo rastreamento limpo até o meu CRM/checkout.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em uma única mensagem:
- Qual checkout, CRM ou ferramenta de analytics eu uso (ex.: Hotmart, Kiwify, Stripe, RD, Pipedrive, GA4);
- Quais campanhas ativas precisam de revisão de UTM na conta de anúncios;
- Prefiro nomenclatura simples ou com IDs dinâmicos da Meta ({{campaign.name}}, {{adset.name}}, {{ad.name}}).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente a minha string padrão oficial de UTM para aplicar automaticamente em TODA campanha nova que você criar para mim no futuro.

3. EXECUÇÃO:
- Monte a string de parâmetros dinâmicos pronta para colar no campo "Parâmetros de URL" do Ads Manager;
- Audite as campanhas ativas (sem editar ainda) apontando quais anúncios estão sem UTM ou com link quebrado;
- Salve a documentação do padrão em .md ou Google Docs.`
  },

  // =========================================================================
  // 6. ANÁLISES, MÉTRICAS & PIXEL — 9 PROMPTS
  // =========================================================================
  {
    id: "p54",
    num: 54,
    cat: "Análises & Pixel",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Auditoria Diária de Campanhas na Fonte (o que pausar, manter e escalar)",
    quando: "Para fazer sua revisão matinal de tráfego em 2 minutos com números 100% reais.",
    texto: `Acesse meu Gerenciador de Anúncios pelo Browser integrado / Gerenciador de Negócios e faça a auditoria diária das minhas campanhas ativas direto na fonte.

1. ENTREVISTA OBRIGATÓRIA:
Antes de puxar os números, me pergunte em um único bloco (se ainda não estiver na sua memória):
- Qual conta de anúncios devo auditar e qual janela de comparação usar (ex.: ontem, últimos 3 dias e últimos 7 dias);
- Qual minha meta de CPA / CPL / ROAS;
- Qual regra de corte devo sinalizar (ex.: pausar anúncio que gastou X sem conversão).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente minhas metas de KPI (CPA alvo, CPL máximo, CTR mínimo saudável e ROAS mínimo) para que toda auditoria futura já venha com semáforo verde/amarelo/vermelho.

3. EXECUÇÃO:
- Traga os números reais conferidos na fonte (Gasto, Impressões, Cliques no link, CTR, CPC, Conversões e CPA) e aponte qualquer inconsistência de relatório da Meta;
- Separe em 3 listas claras: 🔴 Pausar hoje | 🟡 Observar | 🟢 Escalar;
- NÃO pause nem altere nada até eu confirmar.`
  },
  {
    id: "p55",
    num: 55,
    cat: "Análises & Pixel",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Auditoria de Pixel, API de Conversões (CAPI) e Eventos no Gerenciador de Eventos",
    quando: "Quando o Ads Manager mostra um número e seu checkout/CRM mostra outro.",
    texto: `Use o Browser integrado para cruzar os dados do Gerenciador de Anúncios com o Gerenciador de Eventos da Meta e descobrir se o meu rastreamento está 100% saudável.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas:
- Qual o nome/ID do Pixel (Conjunto de dados) e qual a campanha que estamos investigando;
- Qual evento principal queremos validar (Purchase, Lead, InitiateCheckout, CompleteRegistration);
- Quantas vendas/leads reais entraram no meu checkout/CRM nesse período para compararmos.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o nome/ID do meu Pixel principal, meu domínio verificado e a nota de correspondência de eventos (EMQ) atual como linha de base.

3. EXECUÇÃO:
- Confira na fonte se os eventos estão chegando via Navegador + Servidor (API de Conversões), se há deduplicação correta e qual a nota de qualidade (EMQ);
- Cruze com os cliques e conversões do Ads Manager;
- Me diga com clareza se a divergência é problema de Pixel, atraso de atribuição ou erro de relatório da própria Meta.`
  },
  {
    id: "p56",
    num: 56,
    cat: "Análises & Pixel",
    conectores: ["Instagram"],
    titulo: "Raio-X de Retenção e Alcance dos meus últimos 15 Reels no Instagram",
    quando: "Para descobrir em qual segundo as pessoas estão saindo dos seus vídeos e o que fazer para viralizar.",
    texto: `Use o conector do Instagram para analisar o desempenho dos meus últimos 15 Reels e me dizer exatamente o que está travando ou impulsionando meu alcance.

1. ENTREVISTA OBRIGATÓRIA:
Antes de analisar, me pergunte em uma única mensagem:
- Qual métrica mais importa pra mim agora (alcance para não-seguidores, compartilhamentos, comentários ou novos seguidores);
- Quais dos últimos vídeos eu mais gostei de gravar (para cruzarmos gosto pessoal × resultado real);
- Se algum deles recebeu tráfego pago (para não distorcer a leitura orgânica).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o "Padrão de Ouro do Meu Perfil" (duração ideal, estilo de capa, tema campeão e formato que mais converte visitantes em seguidores).

3. EXECUÇÃO:
Entregue um relatório direto com:
- Top 3 melhores Reels e Top 3 piores Reels com a causa provável de cada um;
- Padrões de gancho, duração e assunto que geraram mais compartilhamentos;
- 5 ajustes práticos para aplicar já nos próximos 3 vídeos.`
  },
  {
    id: "p57",
    num: 57,
    cat: "Análises & Pixel",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Diagnóstico de Funil Completo: Anúncio → Clique → Página → Checkout → Compra",
    quando: "Quando o anúncio tem cliques baratos mas não vende — descobre exatamente onde o funil está vazando.",
    texto: `Quero fazer um diagnóstico completo do meu funil (do criativo no Meta Ads até a minha página de destino) usando o Gerenciador de Negócios e o Browser integrado.

1. ENTREVISTA OBRIGATÓRIA:
Me faça todas as perguntas necessárias em um único bloco:
- Qual conta de anúncios, campanha e URL da página de vendas/captura vamos auditar;
- Qual o número de vendas/leads reais nos últimos 7 dias;
- Qual a oferta e preço atual exibidos na página.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os gargalos identificados neste funil e as taxas de conversão atuais (CTR, Connect Rate, Conversão da Página e Checkout) como benchmark para medirmos a evolução.

3. EXECUÇÃO:
- Puxe no Ads Manager: CPM, CTR (todos e no link), CPC, Visualizações da página de destino (Connect Rate), InitiateCheckout e Purchase;
- Abra minha página no Browser integrado e avalie velocidade, promessa da primeira dobra (congruência com o anúncio) e clareza do botão;
- Aponte o GARGALO Nº 1 e entregue um plano de correção priorizado por impacto.`
  },
  {
    id: "p58",
    num: 58,
    cat: "Análises & Pixel",
    conectores: ["Meta Ads", "Google Docs"],
    titulo: "Relatório Semanal Executivo para Cliente de Tráfego Pago (em .md / Google Docs)",
    quando: "Para gestores de tráfego economizarem horas montando relatórios claros que retêm clientes.",
    texto: `Acesse a conta de anúncios do meu cliente pelo Gerenciador de Negócios e gere um Relatório Semanal Executivo claro, visual e sem jargão difícil para eu enviar ao cliente hoje.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Qual o nome do cliente e qual conta de anúncios puxar;
- Qual o período exato (ex.: últimos 7 dias vs. 7 dias anteriores);
- Quantas vendas/fechamentos reais aconteceram no comercial do cliente (se fora do Pixel);
- Qual o foco ou prioridade da próxima semana que quero destacar no plano de ação.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o perfil deste cliente (metas, linguagem preferida no relatório e KPIs que ele mais acompanha) para gerar toda segunda-feira em 1 minuto.

3. EXECUÇÃO:
Gere o relatório estruturado em documento .md (e opcionalmente no Google Docs) contendo:
1) Resumo Executivo em 3 linhas (o que o dono da empresa precisa saber em 10 segundos);
2) Tabela comparativa Semana Atual × Semana Anterior (Investimento, Leads/Vendas, CPA/ROAS, CTR);
3) Top 2 criativos campeões da semana;
4) O que foi otimizado + Plano claro dos próximos 7 dias + mensagem curta de WhatsApp para enviar junto.`
  },
  {
    id: "p59",
    num: 59,
    cat: "Análises & Pixel",
    conectores: ["Meta Ads"],
    titulo: "Detector de Fadiga Criativa (antes de o CPA explodir)",
    quando: "Identifica criativos que estão começando a saturar pela subida de frequência e queda de CTR.",
    texto: `Analise os últimos 14 dias da minha conta de anúncios pelo Gerenciador de Negócios para detectar sinais precoces de fadiga criativa nos anúncios ativos.

1. ENTREVISTA OBRIGATÓRIA:
Antes de rodar, me pergunte de uma vez:
- Qual conta de anúncios e quais campanhas principais devo verificar;
- Qual o meu limite aceitável de Frequência (ex.: > 2,5 em público frio ou > 5 em remarketing);
- Quais novos formatos consigo produzir mais rápido (vídeo do clone, UGC ou estático no Canva).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os sinais de saturação desta conta (frequência crítica e queda percentual de CTR) para alertar sempre nas auditorias.

3. EXECUÇÃO:
- Compare os últimos 3 dias contra os 11 dias anteriores de cada anúncio ativo (Frequência, CTR de link, CPM e CPA);
- Classifique cada criativo em: Saudável / Alerta de Fadiga / Saturado;
- Para os que estão em alerta, já entregue 3 ideias de variações de gancho (Hook) para renovar sem perder a estrutura vencedora.`
  },
  {
    id: "p60",
    num: 60,
    cat: "Análises & Pixel",
    conectores: ["Instagram", "Threads"],
    titulo: "Análise de Melhores Horários, Formatos e Temas no meu Instagram",
    quando: "Para parar de postar no escuro e concentrar energia no que realmente traz retorno na sua conta.",
    texto: `Use o conector do Instagram para analisar meus posts dos últimos 60 dias e mapear com dados reais quais formatos, temas e horários trazem mais resultado no meu perfil.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em uma única mensagem:
- Qual é o resultado mais importante para o meu momento (seguidores novos, comentários, salvamentos ou cliques na bio);
- Quais formatos eu realmente gosto/consigo manter (Reels falado, Clone, Carrossel no Canva, Post estático);
- Se quer cruzar também com o desempenho do meu Threads.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os melhores dias/horários e a proporção ideal de formatos do meu perfil para usar em todo calendário futuro.

3. EXECUÇÃO:
- Entregue uma tabela limpa comparando Carrossel vs. Reels vs. Estático (alcance médio, engajamento e conversão);
- Liste os 3 assuntos que minha audiência mais ama e os 2 que menos engajam;
- Feche com uma recomendação prática de rotina semanal enxuta.`
  },
  {
    id: "p61",
    num: 61,
    cat: "Análises & Pixel",
    conectores: ["Meta Ads", "Planilhas Google"],
    titulo: "Consolidar Métricas de Tráfego e Conteúdo em Planilha de Controle",
    quando: "Para manter um histórico semanal organizado no Google Sheets sem copiar número na mão.",
    texto: `Use os conectores do Gerenciador de Negócios, Instagram e Planilhas Google para consolidar os números da semana em uma planilha limpa de acompanhamento.

1. ENTREVISTA OBRIGATÓRIA:
Antes de escrever na planilha, me pergunte em um único bloco:
- Qual o nome/link da planilha no Google Sheets (ou se devo criar uma nova estrutura);
- Qual conta de anúncios e qual @perfil do Instagram devo puxar;
- Quais colunas são essenciais pra mim (ex.: Data, Investimento, Leads, Vendas, CPA, ROAS, Novos Seguidores, Alcance).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o link/nome dessa Planilha Oficial de Métricas e o layout das colunas para eu só dizer "atualiza a planilha da semana" toda segunda-feira.

3. EXECUÇÃO:
- Puxe os dados conferidos na fonte;
- Me mostre a prévia da linha que será adicionada;
- Após meu OK, registre na Planilha Google e destaque as 2 maiores variações da semana.`
  },
  {
    id: "p62",
    num: 62,
    cat: "Análises & Pixel",
    conectores: ["Meta Ads", "Browser"],
    titulo: "Auditoria de Posicionamentos e Quebras (Feed vs. Reels vs. Stories / Idade / Gênero)",
    quando: "Descobre onde o Meta Ads está gastando seu dinheiro à toa (ex.: Audience Network ou faixa etária que não compra).",
    texto: `Acesse minha conta de anúncios pelo Browser / Gerenciador de Negócios e faça uma análise profunda por detalhamento (Posicionamento, Idade, Gênero e Região) dos últimos 30 dias.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em uma única mensagem:
- Qual conta de anúncios e quais campanhas principais analisar;
- Qual evento de conversão define sucesso (Compra, Lead ou Mensagem);
- Há algum público ou região que você já suspeita que está drenando verba?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o "Perfil Demográfico Comprador Real" desta conta (faixa etária, gênero, posicionamentos e estados que mais convertem com menor CPA).

3. EXECUÇÃO:
- Gere uma tabela comparando custo e conversão por Posicionamento (Reels, Stories, Feed, Audience Network), Idade e Gênero;
- Destaque onde está o maior desperdício de verba e onde está o melhor ROAS;
- Recomende ajustes concretos (sem alterar nada na conta antes da minha aprovação).`
  },

  // =========================================================================
  // 7. CONCORRENTES & PESQUISA DE MERCADO — 7 PROMPTS
  // =========================================================================
  {
    id: "p63",
    num: 63,
    cat: "Concorrentes",
    conectores: ["Browser"],
    titulo: "Matriz Interativa Palavra-Chave × Concorrente (para achar Gaps Baratos)",
    quando: "Gera a tabela visual interativa com filtros para descobrir onde ninguém está anunciando ou produzindo.",
    texto: `Use o Browser integrado para mapear meus concorrentes diretos completos, diretos parciais e indiretos e construir uma Matriz Interativa de Cruzamento (Palavra-Chave × Concorrente).

1. ENTREVISTA OBRIGATÓRIA:
Antes de pesquisar, me faça em um único bloco todas as perguntas:
- Qual o nome da minha empresa/produto e o que exatamente eu vendo;
- Quais 3 a 5 concorrentes eu já conheço (para começar a lista e você descobrir outros relevantes no Brasil);
- Qual o foco principal da matriz (palavras-chave de Google/SEO, temas de Instagram/YouTube ou posicionamento de oferta).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente a lista oficial dos meus concorrentes diretos e indiretos e os Top 10 gaps de mercado que encontrarmos aqui.

3. EXECUÇÃO:
Monte um relatório interativo com filtros (Tudo, Diretos completos, Diretos parciais, Indiretos, Cruzamento e Top 10 p/ atacar):
- Tabela de cruzamento marcando presença forte, parcial ou ausente em cada termo;
- Coluna dedicada ao meu negócio mostrando onde já estamos e onde estamos zerados;
- Destaque os 10 melhores gaps (alta intenção de compra + baixa disputa) com sugestão de como atacar cada um.`
  },
  {
    id: "p64",
    num: 64,
    cat: "Concorrentes",
    conectores: ["Browser", "Instagram"],
    titulo: "Raio-X da Biblioteca de Anúncios da Meta (descobrir os criativos campeões do nicho)",
    quando: "Os anúncios que estão rodando há mais de 30 dias na Biblioteca da Meta quase sempre são lucrativos.",
    texto: `Use o Browser integrado para abrir a Biblioteca de Anúncios da Meta (Meta Ad Library) e espionar os anúncios ativos dos meus principais concorrentes.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Quais 3 a 5 marcas/perfis concorrentes devo pesquisar na Biblioteca de Anúncios (ou palavras-chave do nicho);
- Qual país/idioma focar (ex.: Brasil / PT-BR);
- Qual tipo de criativo mais me interessa modelar (vídeo UGC/falado, carrossel ou estático).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os padrões de anúncios mais longevos (rodando há mais tempo) do meu nicho e os formatos que a concorrência está escalando.

3. EXECUÇÃO:
- Identifique os anúncios ativos há mais tempo (sinal forte de lucratividade);
- Dissecção de cada padrão: Gancho visual/verbal, Promessa central, Formato, Oferta e Página de destino;
- Crie 3 ideias ORIGINAIS de anúncios para eu superar a concorrência (nunca copiar, sempre diferenciar).`
  },
  {
    id: "p65",
    num: 65,
    cat: "Concorrentes",
    conectores: ["Browser", "Instagram"],
    titulo: "Mapeamento de Mecanismos de Captação (Comentário → DM, Iscas e Funis do Nicho)",
    quando: "Descobre exatamente como os maiores perfis do seu mercado estão transformando visualizações em clientes.",
    texto: `Pesquise os maiores criadores e empresas do meu nicho no Instagram (via Browser / conector) para mapear quais mecanismos de captação estão gerando mais comentários e leads hoje.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em uma única mensagem:
- Qual é o meu nicho exato e quais 3 a 5 perfis referência/concorrentes devo investigar;
- Qual isca ou produto eu já tenho hoje (ou quero criar) para competir nesse nível.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente os mecanismos de captação que mais funcionam no meu nicho (palavras-chave populares, tipos de iscas digitais e promessas de funil).

3. EXECUÇÃO:
Entregue um dossiê objetivo em .md mostrando:
1) Quais palavras-chave e iscas estão explodindo em comentários nos concorrentes (com exemplos reais);
2) O que está saturado (todo mundo fazendo igual);
3) Um desenho completo de um mecanismo próprio e mais forte para o meu perfil.`
  },
  {
    id: "p66",
    num: 66,
    cat: "Concorrentes",
    conectores: ["Browser"],
    titulo: "Espionagem de Ofertas, Preços, Bônus e Garantias dos Concorrentes",
    quando: "Para criar uma oferta irresistível sabendo exatamente o que o mercado cobra e entrega.",
    texto: `Use o Browser integrado para analisar as páginas de vendas e páginas de planos dos meus principais concorrentes e montar um comparativo estratégico de oferta.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas:
- Qual é o meu produto/serviço, preço atual e diferenciais;
- Quais URLs ou nomes de concorrentes devo analisar (ou quer que eu encontre os top 5 do mercado brasileiro?);
- Qual posicionamento quero ocupar (mais acessível, melhor custo-benefício ou premium).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o mapa comparativo de preços e diferenciais da minha oferta frente aos concorrentes para reforçarmos nos argumentos de vendas e anúncios.

3. EXECUÇÃO:
Entregue uma tabela comparativa com: Preço, Modelo de cobrança, Promessa principal, Bônus, Garantia e Pontos fracos de cada concorrente + 3 recomendações práticas para deixar minha oferta mais forte.`
  },
  {
    id: "p67",
    num: 67,
    cat: "Concorrentes",
    conectores: ["Browser", "Instagram"],
    titulo: "Mineração de Reclamações e Dúvidas nos Comentários dos Concorrentes",
    quando: "A forma mais rápida de descobrir o que os clientes odeiam na concorrência e usar como argumento seu.",
    texto: `Pesquise publicações recentes, anúncios e avaliações públicas dos meus concorrentes para descobrir quais reclamações, dúvidas sem resposta e frustrações os clientes deles estão expondo.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em uma única mensagem:
- Quais 3 a 5 concorrentes devo investigar;
- Qual grande vantagem meu produto/atendimento tem que resolve falhas comuns do mercado.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente as principais fraquezas recorrentes da concorrência para usarmos como ângulos de diferenciação ética nos nossos roteiros e anúncios.

3. EXECUÇÃO:
- Liste os 5 padrões de frustração mais repetidos nos comentários/reviews dos concorrentes;
- Transforme cada frustração em: 1 ideia de Reel (com gancho pronto) + 1 ângulo de anúncio pago mostrando como eu faço diferente.`
  },
  {
    id: "p68",
    num: 68,
    cat: "Concorrentes",
    conectores: ["Browser", "Instagram", "Threads"],
    titulo: "Radar Semanal de Tendências e Formatos Virais no Meu Nicho",
    quando: "Para saber toda semana o que está viralizando no Brasil e fora (EUA/Europa) antes de todo mundo.",
    texto: `Use o Browser integrado para fazer um radar das tendências, formatos de vídeo e assuntos que estão ganhando tração nos últimos 7 dias no meu nicho (tanto no Brasil quanto lá fora para eu sair na frente).

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Qual é o meu nicho exato e subtemas de interesse;
- Prefiro ideias focadas em Reels curtos, Carrosséis ou Threads;
- Quantos conteúdos quero produzir essa semana a partir desse radar.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente meus temas de radar semanal (palavras-chave em português e inglês) para rodarmos esse monitoramento toda semana.

3. EXECUÇÃO:
Entregue um relatório datado com:
- Top 5 assuntos/novidades quentes dos últimos 7 dias com links reais das fontes;
- 3 formatos criativos em alta;
- 5 ideias prontas adaptadas para a minha audiência (com gancho + CTA).`
  },
  {
    id: "p69",
    num: 69,
    cat: "Concorrentes",
    conectores: ["Browser", "Google Docs"],
    titulo: "Análise de Posicionamento e Diferenciação (Como Sair da Guerra de Preço)",
    quando: "Quando o mercado parece lotado de gente falando a mesma coisa e você precisa de um ângulo único.",
    texto: `Analise meu perfil/site e compare com os 5 principais concorrentes do meu mercado para criar um plano de diferenciação que me tire da guerra de preço.

1. ENTREVISTA OBRIGATÓRIA:
Antes de analisar, me faça em um único bloco todas as perguntas:
- Qual o meu site/@perfil e o que eu vendo hoje;
- Quais experiências, habilidades ou diferenciais únicos eu tenho (mesmo que pareçam detalhes);
- Qual tipo de cliente eu mais gosto de atender (e qual quero evitar).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o "Manifesto de Diferenciação" da minha marca (meu inimigo comum, minha tese central e o que me torna incomparável).

3. EXECUÇÃO:
- Mostre o que 90% do meu mercado está repetindo igual (lugar-comum);
- Proponha 3 caminhos claros de posicionamento único;
- Após eu escolher um, salve o documento de posicionamento em .md / Google Docs e reescreva minha frase de bio e promessa de anúncio.`
  },

  // =========================================================================
  // 8. GESTÃO, MEMÓRIA & ROTINA AUTOMÁTICA — 6 PROMPTS
  // =========================================================================
  {
    id: "p70",
    num: 70,
    cat: "Memória & Rotina",
    conectores: ["Instagram", "Meta Ads", "Google Docs"],
    titulo: "Onboarding Completo da Minha Marca na Memória Permanente da MUSE",
    quando: "USE ESTE PRIMEIRO! Ensina tudo sobre seu negócio para a MUSE nunca mais dar respostas genéricas.",
    texto: `Quero fazer o Onboarding Oficial da minha marca para gravar tudo na sua memória permanente, de modo que todo post, vídeo do clone, DM ou campanha que eu pedir daqui pra frente já saia com a minha cara.

1. ENTREVISTA COMPLETA (me faça em um único bloco organizado):
Pergunte tudo o que você precisa saber sobre:
- Meu negócio, produtos/serviços, preços, links oficiais e oferta principal;
- Meu público ideal (quem é, dores, desejos, objeções e nível de consciência);
- Meu tom de voz, palavras que eu uso e palavras/clichês que eu ODEIO;
- Minhas contas conectadas (qual @ do Instagram, qual conta de anúncios, qual Pixel e qual pasta/template do Canva);
- Regras do meu Clone de vídeo (voz, postura, sem legenda, divisão em Parte 1 + Parte 2) e trava de segurança (sempre criar campanhas PAUSADAS).

2. SALVAR NA MEMÓRIA:
Assim que eu responder, organize e salve TUDO na sua memória permanente como o "Dossiê Mestre da Marca" e confirme item por item o que ficou gravado.

3. ENTREGA FINAL:
Gere também um arquivo .md (ou Google Docs) com esse Dossiê Mestre resumido para eu revisar se faltou algum detalhe.`
  },
  {
    id: "p71",
    num: 71,
    cat: "Memória & Rotina",
    conectores: ["Meta Ads", "Instagram", "Google Docs"],
    titulo: "Setup de Cliente Novo na Memória (para Gestores de Tráfego e Agências)",
    quando: "Para gestores organizarem cada cliente separado na memória sem misturar contas, Pixels ou tons de voz.",
    texto: `Estou assumindo um cliente novo e quero cadastrar o dossiê completo dele na sua memória permanente (separado das minhas outras contas).

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas essenciais de onboarding do cliente:
- Nome do cliente, nicho, cidade/região, site e @ do Instagram;
- ID/Nome da conta de anúncios, Pixel e meta mensal (verba, CPA/CPL alvo, objetivo);
- Oferta principal, ticket médio, diferenciais e principais concorrentes;
- Restrições de marca (o que a empresa não pode falar/mostrar) e dia da semana do relatório.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente sob o identificador claro "[CLIENTE: NOME]" para que, toda vez que eu citar esse cliente, você puxe automaticamente a conta, Pixel, metas e tom de voz corretos sem confundir com nenhum outro.

3. EXECUÇÃO:
Entregue um plano inicial de 30 dias (estrutura de campanhas + checklist de acessos/Pixel) salvo em documento .md pronto para apresentar na reunião de kickoff.`
  },
  {
    id: "p72",
    num: 72,
    cat: "Memória & Rotina",
    conectores: ["Meta Ads", "Instagram", "Mensagens do Instagram"],
    titulo: "Rotina Matinal de 5 Minutos (Tráfego + DMs Quentes + Comentários)",
    quando: "Um único comando todo dia de manhã para ter o panorama completo da operação antes de começar o dia.",
    texto: `Quero criar e rodar minha "Rotina Matinal de 5 Minutos" conectando Meta Ads, Instagram e Mensagens do Instagram.

1. ENTREVISTA OBRIGATÓRIA (na primeira vez):
Me pergunte em um único bloco:
- Quais contas (anúncios + Instagram) devem entrar no resumo matinal;
- Quais 3 alertas críticos devem aparecer no topo (ex.: CPA acima da meta, anúncio rejeitado, DM quente sem resposta ou comentário em post viral);
- Qual horário costumo rodar essa rotina e se quero o resumo ultra curto (para ler no celular em 60 segundos).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o formato oficial da minha "Rotina Matinal" para que, nos próximos dias, eu só precise digitar "roda minha rotina da manhã".

3. EXECUÇÃO:
Entregue o painel diário dividido em 3 blocos curtos:
1) 💰 Meta Ads (gasto de ontem, conversões, CPA e qualquer alerta);
2) 💬 Direct & Comentários (leads quentes esperando resposta);
3) 🎯 Top 3 ações de maior impacto para eu executar hoje — sem alterar nem publicar nada sem meu OK.`
  },
  {
    id: "p73",
    num: 73,
    cat: "Memória & Rotina",
    conectores: ["Google Docs", "Planilhas Google", "Instagram"],
    titulo: "Central Viva de Ideias de Conteúdo conectada ao Google Docs / Planilhas",
    quando: "Para nunca mais perder uma ideia boa que surgiu no meio do dia e transformar tudo em pauta pronta.",
    texto: `Quero montar uma Central Viva de Ideias conectada ao Google Docs / Planilhas Google onde eu jogo ideias soltas (por texto ou áudio) e você organiza em pautas prontas para gravar.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em um único bloco:
- Prefere guardar na Planilha Google (tabela com status, formato e gancho) ou no Google Docs?
- Quais categorias de conteúdo quero usar (ex.: Tutorial, Opinião, Bastidor, Oferta, Clone/UGC);
- Quer que eu já cadastre 10 ideias iniciais agora com base no que você sabe do meu perfil?

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o link/nome dessa Central de Ideias para que, sempre que eu mandar "salva essa ideia: ...", você já classifique, crie um gancho forte e adicione lá automaticamente.

3. EXECUÇÃO:
Estruture a central com colunas: Ideia | Pilar | Formato (Reel/Carrossel/Clone/Threads) | Gancho pronto | CTA | Status — e me mostre antes de salvar.`
  },
  {
    id: "p74",
    num: 74,
    cat: "Memória & Rotina",
    conectores: ["Instagram", "Threads"],
    titulo: "Extrair e Gravar meu Tom de Voz Real na Memória (Manual de Estilo Pessoal)",
    quando: "Resolve de vez o problema de textos com 'cara de IA' — a MUSE aprende exatamente como você fala.",
    texto: `Use os conectores do Instagram e Threads (e exemplos que eu mandar) para analisar minha forma real de falar e escrever, criando o meu Manual de Tom de Voz na sua memória.

1. ENTREVISTA OBRIGATÓRIA:
Me pergunte em uma única mensagem:
- Quais 3 posts ou vídeos meus mais representam o jeito que eu realmente falo;
- Quais gírias, expressões ou jeito de cumprimentar são a minha marca registrada;
- Quais palavras ou estilos de texto de IA eu não suporto (ex.: "no mundo dinâmico de hoje", "destrave seu potencial", excesso de emojis).

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente este "Manual de Voz Real" como regra obrigatória para TODO texto, legenda, roteiro de clone, copy de anúncio e DM que você escrever pra mim.

3. EXECUÇÃO:
- Extraia padrões de ritmo, tamanho de frase, vocabulário e humor;
- Me mostre o resumo das regras + 1 exemplo de legenda curta escrita no meu tom para eu validar se ficou 100% natural.`
  },
  {
    id: "p75",
    num: 75,
    cat: "Memória & Rotina",
    conectores: ["Meta Ads", "Instagram", "Google Docs"],
    titulo: "Fechamento Mensal 360° (Conteúdo + Tráfego + Vendas + Plano do Próximo Mês)",
    quando: "Para fechar o mês com visão de CEO/gestor sênior e entrar no mês seguinte com tudo planejado.",
    texto: `Quero fazer o Fechamento Mensal 360° da minha operação cruzando Instagram, Meta Ads e resultados comerciais, e já sair com o plano prático do mês que vem.

1. ENTREVISTA OBRIGATÓRIA:
Me faça em um único bloco todas as perguntas:
- Qual conta de anúncios e qual @perfil devo consolidar;
- Qual foi o faturamento total / número de vendas / meta do mês que está fechando;
- Qual a grande prioridade ou lançamento do próximo mês e quanto de verba pretende investir.

2. SALVAR NA MEMÓRIA:
Salve na sua memória permanente o resumo executivo deste mês (investimento, retorno, melhores conteúdos, melhores anúncios e lições aprendidas) para construirmos um histórico mensal comparável.

3. EXECUÇÃO:
Gere um documento .md (e opcionalmente Google Docs) com:
1) Scorecard do mês (Tráfego Pago + Crescimento Orgânico + Conversões);
2) Os 3 maiores acertos para repetir em dobro;
3) Os 3 maiores gargalos para eliminar;
4) Plano de ação enxuto das próximas 4 semanas (conteúdo + campanhas + metas).`
  }
];

