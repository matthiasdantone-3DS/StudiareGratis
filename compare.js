// compare.js - Confronto diretto tra uno strumento gratis e uno a pagamento
(function () {
  const pickFree = document.getElementById("pick-free");
  const pickPaid = document.getElementById("pick-paid");
  const result = document.getElementById("compare-result");

  function fillSelects() {
    const freeTools = TOOLS.filter(t => t.isFree);
    const paidTools = TOOLS.filter(t => !t.isFree);
    freeTools.forEach(t => {
      const o = document.createElement("option"); o.value = t.id; o.textContent = t.name; pickFree.appendChild(o);
    });
    paidTools.forEach(t => {
      const o = document.createElement("option"); o.value = t.id; o.textContent = t.name; pickPaid.appendChild(o);
    });
  }

  function find(id) { return TOOLS.find(t => t.id === id); }

  function col(t, title) {
    return `
      <div class="compare-col">
        <h3>${escapeHtml(t.name)} <small>(${title})</small></h3>
        <p class="field"><strong>Tipo:</strong> ${escapeHtml(t.type)}</p>
        <p class="field"><strong>Materia:</strong> ${escapeHtml(t.subject)}</p>
        <p class="field"><strong>Prezzo:</strong> ${escapeHtml(t.priceDetail)}</p>
        <p class="field"><strong>Piattaforme:</strong> ${escapeHtml(t.platforms.join(", "))}</p>
        <p class="field"><strong>Versione gratis offre:</strong> ${escapeHtml(t.freeOffers)}</p>
        <p class="field"><strong>Bloccato a pagamento:</strong> ${escapeHtml(t.locked)}</p>
        <p class="field"><a href="${t.url}" target="_blank" rel="noopener noreferrer">Sito ufficiale</a></p>
      </div>
    `;
  }

  function render() {
    const a = find(pickFree.value);
    const b = find(pickPaid.value);
    if (!a || !b) { result.innerHTML = ""; return; }
    result.innerHTML = col(a, "gratuito") + col(b, "a pagamento");
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  fillSelects();
  pickFree.addEventListener("change", render);
  pickPaid.addEventListener("change", render);
  render();
})();
