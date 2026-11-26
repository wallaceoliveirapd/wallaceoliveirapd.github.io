/**
 * Google Apps Script — Captura de Leads do Hub (@uolac1)
 *
 * Como instalar (2 minutos):
 * 1. Crie uma planilha nova no Google Sheets (ex: "Leads Hub @uolac1").
 * 2. No menu superior, clique em: Extensões > Apps Script.
 * 3. Apague o código padrão e cole TODO este arquivo.
 * 4. Clique em "Implantar" (canto superior direito) > "Nova implantação".
 * 5. Em "Selecionar tipo", escolha "App da Web".
 *    - Executar como: "Eu"
 *    - Quem pode acessar: "Qualquer pessoa"
 * 6. Clique em "Implantar", autorize o acesso à sua planilha e copie a URL gerada (termina em /exec).
 * 7. Cole essa URL na constante LEADS_ENDPOINT do arquivo lead-gate.js.
 */

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var tz = Session.getScriptTimeZone() || "America/Sao_Paulo";
    var agora = Utilities.formatDate(new Date(), tz, "dd/MM/yyyy HH:mm:ss");

    var nome = String(data.nome || "").trim();
    var email = String(data.email || "").trim().toLowerCase();
    var whatsapp = String(data.whatsapp || "").trim();
    var conteudo = String(data.conteudoTitulo || data.conteudoId || "Desconhecido").trim();
    var acao = String(data.acao || "abrir_guia").trim();
    var url = String(data.url || "").trim();

    if (!email && !whatsapp) {
      return jsonResponse({ ok: false, error: "missing_contact" });
    }

    // 1) Aba "Acessos" — histórico completo de cada interesse
    var acessosSheet = getOrCreateSheet(ss, "Acessos", [
      "Data/Hora",
      "Nome",
      "E-mail",
      "WhatsApp",
      "Conteúdo",
      "Ação",
      "URL"
    ]);
    acessosSheet.appendRow([agora, nome, email, whatsapp, conteudo, acao, url]);

    // 2) Aba "Leads" — 1 linha por pessoa (consolidado para prospecção)
    var leadsSheet = getOrCreateSheet(ss, "Leads", [
      "Primeiro Acesso",
      "Último Acesso",
      "Nome",
      "E-mail",
      "WhatsApp",
      "Qtd. Conteúdos",
      "Conteúdos de Interesse"
    ]);

    var lastRow = leadsSheet.getLastRow();
    var foundRow = -1;

    if (lastRow >= 2) {
      var rows = leadsSheet.getRange(2, 1, lastRow - 1, 7).getValues();
      for (var i = 0; i < rows.length; i++) {
        var rowEmail = String(rows[i][3] || "").trim().toLowerCase();
        var rowWhats = String(rows[i][4] || "").replace(/\D/g, "");
        var curWhats = whatsapp.replace(/\D/g, "");

        if ((email && rowEmail === email) || (curWhats && rowWhats === curWhats)) {
          foundRow = i + 2;
          var existingList = String(rows[i][6] || "")
            .split(",")
            .map(function (s) { return s.trim(); })
            .filter(Boolean);

          if (existingList.indexOf(conteudo) === -1) {
            existingList.push(conteudo);
          }

          leadsSheet.getRange(foundRow, 2).setValue(agora);
          if (nome && !rows[i][2]) leadsSheet.getRange(foundRow, 3).setValue(nome);
          if (email && !rows[i][3]) leadsSheet.getRange(foundRow, 4).setValue(email);
          if (whatsapp && !rows[i][4]) leadsSheet.getRange(foundRow, 5).setValue(whatsapp);
          leadsSheet.getRange(foundRow, 6).setValue(existingList.length);
          leadsSheet.getRange(foundRow, 7).setValue(existingList.join(", "));
          break;
        }
      }
    }

    if (foundRow === -1) {
      leadsSheet.appendRow([agora, agora, nome, email, whatsapp, 1, conteudo]);
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
