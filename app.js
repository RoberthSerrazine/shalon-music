let catalogData = null;
let activeCategory = "all";
const glyphs = {"Guitarras":"🎸","Contrabaixos":"🎸","Teclados":"🎹","Mesa de som":"🎚","Violões":"🎼","Viola":"🎻","Ukulele":"♫","Violino":"🎻","Baterias":"🥁","Caixas e amplificação":"🔊","Cordas — Guitarra":"〰","Cordas — Violão":"〰","Cordas — Cavaco":"〰","Cordas — Nylon":"〰","Cordas — Bass":"〰","Pedais e efeitos":"⚡","Percussão":"🥁","Microfones":"🎙","Cabos e conexões":"⌁","Direct Box":"↗"};
const $ = (selector) => document.querySelector(selector);

async function loadCatalog() {
  try {
    const response = await fetch("/api/catalog");
    if (!response.ok) throw new Error("Não foi possível carregar o catálogo");
    catalogData = await response.json();
    const store = catalogData.store || {};
    if (store.instagram) { $("#instagramBtn").href = store.instagram; $("#instagramBottomBtn").href = store.instagram; }
    if (store.mapsUrl) { $("#locationBtn").href = store.mapsUrl; }
    $("#year").textContent = new Date().getFullYear();
    $("#footerWhatsapp").addEventListener("click", (event) => { event.preventDefault(); openWhatsApp("um produto do catálogo"); });
    $("#footerFinance").addEventListener("click", (event) => { event.preventDefault(); openWhatsApp("uma dúvida sobre pagamento/financeiro", "financeiro"); });
    renderFilters();
    renderCatalog();
  } catch (error) {
    $("#catalog").innerHTML = '<div class="empty-state">Não conseguimos carregar o catálogo agora. Tente atualizar a página ou fale com a loja pelo WhatsApp.</div>';
  }
}

function allItems() {
  return (catalogData?.categories || []).flatMap(category => category.items.map(item => ({...item, categoryId: category.id, categoryName: category.name})));
}

function renderFilters() {
  const element = $("#filters");
  element.innerHTML = '<button class="filter active" data-cat="all">Todos os produtos</button>' + catalogData.categories.map(category => `<button class="filter" data-cat="${escapeHTML(category.id)}">${escapeHTML(category.name)}</button>`).join("");
  element.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
    activeCategory = button.dataset.cat;
    element.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
    renderCatalog();
  }));
}

function renderCatalog() {
  if (!catalogData) return;
  const term = $("#search").value.toLocaleLowerCase("pt-BR").trim();
  const filtered = allItems().filter(item => (activeCategory === "all" || item.categoryId === activeCategory) && `${item.name} ${item.variant || ""} ${item.categoryName}`.toLocaleLowerCase("pt-BR").includes(term));
  $("#resultCount").textContent = `${filtered.length} ${filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}`;
  const element = $("#catalog");
  if (!filtered.length) {
    element.innerHTML = '<div class="empty-state">Não encontramos esse produto. Tente outra busca ou fale com a nossa equipe.</div>';
    return;
  }
  element.innerHTML = filtered.map((item, index) => `
    <article class="product-card">
      <div class="product-visual"><span class="product-index">SM / ${String(index + 1).padStart(2, "2").replace("2", "0")}</span><span class="product-glyph" aria-hidden="true">${glyphs[item.categoryName] || "♫"}</span><span class="product-category">${escapeHTML(item.categoryName)}</span></div>
      <div class="product-content"><h3 class="product-name">${escapeHTML(item.name)}</h3><div class="product-variant">${escapeHTML(item.variant || "Instrumento e equipamento")}</div><div class="product-bottom"><span class="price">${item.price !== null && item.price !== undefined && item.price !== "" ? formatPrice(item.price) : "Consulte o preço"}</span><button class="contact-product" data-product="${escapeHTML(`${item.name}${item.variant ? ` - ${item.variant}` : ""}`)}">Consultar ↗</button></div></div>
    </article>`).join("");
  element.querySelectorAll(".contact-product").forEach(button => button.addEventListener("click", () => openWhatsApp(button.dataset.product)));
}

function formatPrice(price) { return Number(price).toLocaleString("pt-BR", {style:"currency", currency:"BRL"}); }
function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])); }

function openWhatsApp(product = "um produto do catálogo", type = "loja") {
  const number = type === "financeiro" ? catalogData?.store?.whatsappFinanceiro : catalogData?.store?.whatsapp;
  if (!number) { alert("Número de WhatsApp não configurado."); return; }
  const message = encodeURIComponent(`Olá! Vi o catálogo da Shalon Music e queria saber mais sobre: ${product}`);
  window.open(`https://api.whatsapp.com/send?phone=${number}&text=${message}`, "_blank", "noopener,noreferrer");
}

function openLocation() { const url = catalogData?.store?.mapsUrl; if (url) window.open(url, "_blank", "noopener,noreferrer"); }
$("#search").addEventListener("input", renderCatalog);
$("#whatsappBtn").addEventListener("click", () => openWhatsApp("um produto do catálogo"));
$("#whatsappBottomBtn").addEventListener("click", () => openWhatsApp("um produto do catálogo"));
$("#locationHeroBtn").addEventListener("click", openLocation);
$("#helpBtn").addEventListener("click", () => $("#helpDialog").showModal());
$("#closeHelp").addEventListener("click", () => $("#helpDialog").close());

function sendChat(event) {
  event.preventDefault();
  const input = $("#chatInput");
  const text = input.value.trim();
  if (!text) return;
  const chat = $("#chat");
  const userMessage = document.createElement("div");
  userMessage.className = "message user-message";
  userMessage.textContent = text;
  chat.appendChild(userMessage);
  input.value = "";
  const normalized = text.toLocaleLowerCase("pt-BR");
  const matches = allItems().filter(item => `${item.name} ${item.variant || ""} ${item.categoryName}`.toLocaleLowerCase("pt-BR").includes(normalized)).slice(0, 5);
  const reply = document.createElement("div");
  reply.className = "message assistant-message";
  if (matches.length) {
    reply.textContent = `Achei estas opções no catálogo: ${matches.map(item => `${item.name}${item.variant ? ` (${item.variant})` : ""}`).join(", ")}. Toque em “Consultar” no catálogo para falar com a loja.`;
  } else {
    const categoryMatches = catalogData.categories.filter(category => normalized.split(/\s+/).some(word => word.length > 3 && category.name.toLocaleLowerCase("pt-BR").includes(word))).slice(0, 3);
    reply.textContent = categoryMatches.length ? `Dá uma olhada nestas categorias: ${categoryMatches.map(category => category.name).join(", ")}. Posso mostrar os produtos no catálogo.` : "Ainda não achei um item exato com esses termos. Tente buscar pelo nome do produto ou fale com a equipe da Shalon pelo WhatsApp.";
  }
  chat.appendChild(reply);
  chat.scrollTop = chat.scrollHeight;
}
$("#chatForm").addEventListener("submit", sendChat);

let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); deferredInstallPrompt = event; });
loadCatalog();
