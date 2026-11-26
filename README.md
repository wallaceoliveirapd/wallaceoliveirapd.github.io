# Hub de Conteúdos — @uolac1

Site estático publicado gratuitamente via **GitHub Pages** em:
https://wallaceoliveirapd.github.io

## Como adicionar um novo card no Hub

1. Coloque a página HTML do guia em `guias/nome-do-guia.html` (e o PDF opcional em `pdfs/`).
2. Abra `conteudos.js` e adicione um novo objeto no array `CONTEUDOS`.
3. Faça commit e `git push` para `main` — o GitHub Pages publica automaticamente em ~30 segundos.

## Como conectar a captura de leads no Google Sheets

1. Crie uma planilha nova no Google Sheets.
2. Vá em **Extensões → Apps Script**, apague o código padrão e cole o conteúdo de `apps-script-leads.gs`.
3. Clique em **Implantar → Nova implantação → App da Web** (`Executar como: Eu` | `Quem pode acessar: Qualquer pessoa`).
4. Copie a URL gerada (termina em `/exec`) e cole em `LEADS_ENDPOINT` no arquivo `lead-gate.js`.
5. Faça commit e `git push`. A planilha cria automaticamente duas abas: **`Acessos`** (log completo) e **`Leads`** (1 linha por pessoa com todos os conteúdos de interesse consolidados).
