const tableBody = document.getElementById("leadTableBody");
const leadForm = document.getElementById("leadForm");

const kpiHot = document.getElementById("kpiHot");
const kpiWarm = document.getElementById("kpiWarm");
const kpiCold = document.getElementById("kpiCold");
const kpiBuy = document.getElementById("kpiBuy");
const kpiSupport = document.getElementById("kpiSupport");

function badgeTemperature(value) {
  return `<span class="badge ${value}">${value}</span>`;
}

function renderLeads(leads) {
  tableBody.innerHTML = "";

  for (const lead of leads) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${lead.nome}</td>
      <td>${lead.telefone}</td>
      <td>${lead.classification.intention}</td>
      <td>${lead.classification.interest}</td>
      <td>${badgeTemperature(lead.classification.temperature)}</td>
      <td>${lead.classification.nextAction}</td>
      <td>${lead.status}</td>
      <td>${lead.classification.summary}</td>
    `;
    tableBody.appendChild(tr);
  }
}

function renderKpis(kpis) {
  kpiHot.textContent = kpis.byTemperature.quente;
  kpiWarm.textContent = kpis.byTemperature.morno;
  kpiCold.textContent = kpis.byTemperature.frio;
  kpiBuy.textContent = kpis.byIntention.compra;
  kpiSupport.textContent = kpis.byIntention.suporte;
}

async function loadLeads() {
  const res = await fetch("/api/leads");
  const json = await res.json();
  renderLeads(json.data || []);
}

async function loadDashboard() {
  const res = await fetch("/api/dashboard");
  const json = await res.json();
  renderKpis(json.data);
}

leadForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(leadForm);
  const payload = {
    nome: String(formData.get("nome") || ""),
    telefone: String(formData.get("telefone") || ""),
    email: String(formData.get("email") || ""),
    mensagem: String(formData.get("mensagem") || ""),
    origem: String(formData.get("origem") || "site"),
    status: String(formData.get("status") || "novo")
  };

  const res = await fetch("/api/leads/classify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    alert("Falha ao classificar lead.");
    return;
  }

  leadForm.reset();
  await Promise.all([loadLeads(), loadDashboard()]);
});

const socket = io();
socket.on("lead:update", (payload) => renderLeads(payload.data || []));
socket.on("dashboard:update", (payload) => renderKpis(payload.data));

await Promise.all([loadLeads(), loadDashboard()]);