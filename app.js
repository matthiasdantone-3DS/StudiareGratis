// app.js - Catalogo, filtri e ricerca
(function () {
  const catalog = document.getElementById("catalog");
  const search = document.getElementById("search");
  const fSubject = document.getElementById("filter-subject");
  const fType = document.getElementById("filter-type");
  const fPrice = document.getElementById("filter-price");
  const fPlatform = document.getElementById("filter-platform");
  const count = document.getElementById("count");

  // Popola i select dei filtri
  SUBJECTS.forEach(s => { const o = document.createElement("option"); o.value = s; o.textContent = s; fSubject.appendChild(o); });
  TYPES.forEach(t => { const o = document.createElement("option"); o.value = t; o.textContent = t; fType.appendChild(o); });
  PLATFORMS.forEach(p => { const o = document.createElement("option"); o.value = p; o.textContent = p; fPlatform.appendChild(o); });

  function priceLabel(t) {
    if (t.priceType === "free") return "Gratis";
    if (t.priceType === "freemium") return "Gratis con limiti";
    return "A pagamento";
  }
  function priceClass(t) {
    if (t.priceType === "free") return "price-free";
    if (t.priceType === "freemium") return "price-freemium";
    return "price-paid";
  }

  function matches(tool) {
    const q = search.value.trim().toLowerCase();
    if (q && !((tool.name + " " + tool.description + " " + tool.subject + " " + tool.type).toLowerCase().includes(q))) return false;
    if (fSubject.value && tool.subject !== fSubject.value) return false;
    if (fType.value && tool.type !== fType.value) return false;
    if (fPrice.value && tool.priceType !== fPrice.value) return false;
    if (fPlatform.value && !tool.platforms.includes(fPlatform.value)) return false;
    return true;
  }

  function render() {
    const list = TOOLS.filter(matches);
    catalog.innerHTML = "";
    list.forEach(t => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <h3>${escapeHtml(t.name)}</h3>
        <div class="meta">
          <span class="badge">${escapeHtml(t.type)}</span>
          <span class="badge">${escapeHtml(t.subject)}</span>
          <span class="badge ${priceClass(t)}">${priceLabel(t)}</span>
        </div>
        <p class="desc">${escapeHtml(t.description)}</p>
        <p class="row"><strong>Prezzo:</strong> ${escapeHtml(t.priceDetail)}</p>
        <p class="row"><strong>Gratis offre:</strong> ${escapeHtml(t.freeOffers)}</p>
        <p class="row"><strong>Bloccato a pagamento:</strong> ${escapeHtml(t.locked)}</p>
        <p class="platforms"><strong>Piattaforme:</strong> ${escapeHtml(t.platforms.join(", "))}</p>
        <a class="site-link" href="${t.url}" target="_blank" rel="noopener noreferrer">Sito ufficiale</a>
      `;
      catalog.appendChild(card);
    });
    count.textContent = list.length + " strumenti trovati su " + TOOLS.length;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  [search, fSubject, fType, fPrice, fPlatform].forEach(el => el.addEventListener("input", render));
  render();

  // esponi per altri moduli
  window.TOOLS = TOOLS;
  window.priceLabel = priceLabel;
})();
