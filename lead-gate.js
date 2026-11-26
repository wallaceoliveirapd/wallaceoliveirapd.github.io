/**
 * Lead Gate estilo Apple — @uolac1 Hub
 *
 * Cole abaixo a URL do seu Web App do Google Apps Script (termina em /exec).
 * Enquanto estiver vazia, o formulário funciona normalmente no navegador
 * e salva o cadastro no localStorage, mas só envia para a planilha após colar a URL.
 */
const LEADS_ENDPOINT = "https://script.google.com/macros/s/AKfycby9FeBLM9SNqYgxsNp7Z6PZhWEkIncfmCsmLSmMfP-zCPum_Vd7VMb14pg9WXjPBZMV/exec";

const LEAD_STORAGE_KEY = "uolac1_hub_lead_v1";

function getSavedLead() {
  try {
    const raw = localStorage.getItem(LEAD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.nome && parsed.email && parsed.whatsapp) {
      return parsed;
    }
  } catch (_) {}
  return null;
}

function saveLeadLocally(lead) {
  try {
    localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(lead));
  } catch (_) {}
}

function formatWhatsApp(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function sendLeadEvent(lead, meta) {
  if (!LEADS_ENDPOINT) return Promise.resolve();

  const payload = JSON.stringify({
    nome: lead.nome,
    email: lead.email,
    whatsapp: lead.whatsapp,
    conteudoId: meta.conteudoId || "",
    conteudoTitulo: meta.conteudoTitulo || document.title,
    acao: meta.acao || "abrir_guia",
    url: window.location.href
  });

  // text/plain evita preflight CORS no Google Apps Script Web App
  return fetch(LEADS_ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: payload
  }).catch(() => {});
}

function ensureGateModal() {
  let backdrop = document.getElementById("leadGateBackdrop");
  if (backdrop) return backdrop;

  backdrop = document.createElement("div");
  backdrop.id = "leadGateBackdrop";
  backdrop.className = "gate-backdrop hidden";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-labelledby", "gateTitle");

  backdrop.innerHTML = `
    <div class="gate-modal">
      <button type="button" id="gateCloseBtn" class="gate-close" aria-label="Fechar">✕</button>

      <div class="gate-header">
        <div class="eyebrow-pill" style="margin-bottom: 12px;">
          <span class="dot-accent"></span>
          <span>Acesso gratuito · @uolac1</span>
        </div>
        <h2 id="gateTitle" class="gate-title">Libere este conteúdo</h2>
        <p id="gateSubtitle" class="gate-subtitle">
          Informe seus dados uma única vez para acessar este guia e todos os próximos conteúdos do Hub.
        </p>
      </div>

      <form id="leadGateForm" class="gate-form" novalidate>
        <div class="gate-field">
          <label for="leadNome">Nome</label>
          <input id="leadNome" name="nome" type="text" placeholder="Seu nome" autocomplete="name" required />
        </div>

        <div class="gate-field">
          <label for="leadEmail">E-mail</label>
          <input id="leadEmail" name="email" type="email" placeholder="voce@exemplo.com" autocomplete="email" required />
        </div>

        <div class="gate-field">
          <label for="leadWhats">WhatsApp</label>
          <input id="leadWhats" name="whatsapp" type="tel" placeholder="(11) 99999-9999" autocomplete="tel" required />
        </div>

        <p id="gateError" class="gate-error hidden"></p>

        <button type="submit" id="gateSubmitBtn" class="btn-primary gate-submit">
          Liberar conteúdo agora
        </button>

        <p class="gate-legal">
          Cadastro rápido e 100% gratuito. Seus dados são usados apenas para liberar os conteúdos e enviar novidades de @uolac1.
        </p>
      </form>
    </div>
  `;

  document.body.appendChild(backdrop);

  const whatsInput = document.getElementById("leadWhats");
  whatsInput.addEventListener("input", (e) => {
    e.target.value = formatWhatsApp(e.target.value);
  });

  return backdrop;
}

function openLeadGate({ conteudoId, conteudoTitulo, acao, dismissible = true, onSuccess }) {
  const backdrop = ensureGateModal();
  const closeBtn = document.getElementById("gateCloseBtn");
  const titleEl = document.getElementById("gateTitle");
  const errorEl = document.getElementById("gateError");
  const form = document.getElementById("leadGateForm");
  const submitBtn = document.getElementById("gateSubmitBtn");

  titleEl.textContent = conteudoTitulo ? `Libere: ${conteudoTitulo}` : "Libere este conteúdo";
  errorEl.classList.add("hidden");
  errorEl.textContent = "";
  closeBtn.classList.toggle("hidden", !dismissible);

  const closeModal = () => {
    backdrop.classList.add("hidden");
    document.body.style.overflow = "";
  };

  closeBtn.onclick = dismissible ? closeModal : null;
  backdrop.onclick = (e) => {
    if (dismissible && e.target === backdrop) closeModal();
  };

  form.onsubmit = async (e) => {
    e.preventDefault();
    const nome = document.getElementById("leadNome").value.trim();
    const email = document.getElementById("leadEmail").value.trim();
    const whatsapp = document.getElementById("leadWhats").value.trim();
    const digits = whatsapp.replace(/\D/g, "");

    if (nome.length < 2) {
      errorEl.textContent = "Digite seu nome para continuar.";
      errorEl.classList.remove("hidden");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = "Digite um e-mail válido.";
      errorEl.classList.remove("hidden");
      return;
    }
    if (digits.length < 10) {
      errorEl.textContent = "Digite um WhatsApp com DDD (ex.: (11) 99999-9999).";
      errorEl.classList.remove("hidden");
      return;
    }

    errorEl.classList.add("hidden");
    submitBtn.disabled = true;
    submitBtn.textContent = "Liberando...";

    const lead = { nome, email, whatsapp };
    saveLeadLocally(lead);

    await sendLeadEvent(lead, { conteudoId, conteudoTitulo, acao });

    submitBtn.disabled = false;
    submitBtn.textContent = "Liberar conteúdo agora";
    closeModal();

    if (typeof onSuccess === "function") onSuccess(lead);
  };

  backdrop.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("leadNome").focus(), 60);
}

/**
 * Chamado nos cliques de "Abrir guia" / "Baixar PDF" no Hub ou dentro dos guias.
 */
function requestGatedAccess({ conteudoId, conteudoTitulo, acao, targetUrl, newTab = false }) {
  const existing = getSavedLead();

  const proceed = () => {
    if (newTab) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = targetUrl;
    }
  };

  if (existing) {
    sendLeadEvent(existing, { conteudoId, conteudoTitulo, acao });
    proceed();
    return;
  }

  openLeadGate({
    conteudoId,
    conteudoTitulo,
    acao,
    dismissible: true,
    onSuccess: proceed
  });
}

/**
 * Protege o acesso direto a uma página de guia (caso alguém abra o link direto).
 */
function protectGuidePage({ conteudoId, conteudoTitulo }) {
  const main = document.querySelector("main");
  const existing = getSavedLead();

  if (existing) {
    sendLeadEvent(existing, { conteudoId, conteudoTitulo, acao: "acesso_direto_guia" });
    return;
  }

  if (main) main.classList.add("gate-locked");

  openLeadGate({
    conteudoId,
    conteudoTitulo,
    acao: "acesso_direto_guia",
    dismissible: false,
    onSuccess: () => {
      if (main) main.classList.remove("gate-locked");
    }
  });
}
