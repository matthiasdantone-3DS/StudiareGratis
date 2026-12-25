// savings.js - Calcolo risparmio annuale
(function () {
  const list = document.getElementById("savings-list");
  const manual = document.getElementById("manual-monthly");
  const result = document.getElementById("savings-result");

  const paidTools = TOOLS.filter(t => !t.isFree && t.priceMonthly);

  function buildList() {
    paidTools.forEach(t => {
      const row = document.createElement("label");
      row.className = "savings-item";
      row.innerHTML = `<input type="checkbox" data-id="${t.id}" data-price="${t.priceMonthly}"> ${escapeHtml(t.name)} - ${escapeHtml(t.priceDetail)} (${t.priceMonthly} €/mese)`;
      list.appendChild(row);
    });
  }

  function calc() {
    let monthly = 0;
    list.querySelectorAll("input[type=checkbox]:checked").forEach(cb => {
      monthly += parseFloat(cb.dataset.price) || 0;
    });
    monthly += parseFloat(manual.value) || 0;
    const yearly = monthly * 12;
    result.textContent = "Risparmio stimato: " + monthly.toFixed(2) + " €/mese = " + yearly.toFixed(2) + " €/anno";
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  buildList();
  list.addEventListener("change", calc);
  manual.addEventListener("input", calc);
  calc();

  // data check
  const cd = document.getElementById("checked-date");
  if (cd) cd.textContent = CHECKED_DATE;
})();
