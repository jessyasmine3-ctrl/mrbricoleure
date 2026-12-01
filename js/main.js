/* ============================================================
   Mr Bricoleur — Quincaillerie, Alger Centre
   JavaScript vanilla (aucune dépendance, aucun framework)
   ============================================================ */
"use strict";

/* ---------- Coordonnées de la boutique ---------- */
const SHOP = {
  name: "Mr Bricoleur",
  address: "Alger Centre, 16000 Alger, Algérie",
  email: "contact@mrbricoleur.dz",
};

/* ---------- Catalogue (prix en dinars algériens) ---------- */
const PRODUCTS = [
  {
    id: "p01", name: "Perceuse-visseuse 18V Li-Ion", cat: "outillage",
    price: 18900, oldPrice: 21500, rating: 4.8, reviews: 214,
    badge: "Best-seller", badgeClass: "", img: "images/drill.jpg", fit: "contain", stock: "in",
    desc: "Perceuse-visseuse sans fil 18 V avec 2 batteries Li-Ion 2.0 Ah. Mandrin auto-serrant 13 mm et 21 couples de serrage : bois, métal, montage de meubles — elle fait tout.",
    specs: ["18 V — 2 batteries Li-Ion incluses", "Mandrin auto-serrant 13 mm", "21 couples + mode perçage", "Coffret + chargeur rapide"],
  },
  {
    id: "p02", name: "Marteau arrache-clous 16 oz", cat: "outillage",
    price: 1450, oldPrice: null, rating: 4.7, reviews: 156,
    badge: null, badgeClass: "", img: "images/hammer.jpg", fit: "contain", stock: "in",
    desc: "Marteau de charpentier 16 oz à manche bi-matière anti-vibration. Tête en acier forgé, panne arrache-clous : l'indispensable de toute boîte à outils.",
    specs: ["Acier forgé trempé", "Manche anti-vibration", "Panne arrache-clous", "Équilibre pro 450 g"],
  },
  {
    id: "p03", name: "Coffret douilles 53 pièces", cat: "outillage",
    price: 4900, oldPrice: 5900, rating: 4.9, reviews: 189,
    badge: "Promo", badgeClass: "badge-promo", img: "images/socket-set.jpg", fit: "contain", stock: "in",
    desc: "Coffret complet 53 pièces en acier chrome-vanadium : cliquet réversible 72 dents, douilles métriques, embouts et rallonges. Rangement moulé robuste.",
    specs: ["Acier chrome-vanadium", "Cliquet réversible 72 dents", "Douilles 1/4\" métriques", "Coffret de rangement moulé"],
  },
  {
    id: "p04", name: "Set de tournevis 6 pièces", cat: "outillage",
    price: 1650, oldPrice: null, rating: 4.6, reviews: 98,
    badge: null, badgeClass: "", img: "images/screwdrivers.jpg", fit: "contain", stock: "in",
    desc: "Six tournevis plats et cruciformes à pointes magnétiques trempées. Poignée bi-matière confortable pour un serrage précis sans fatigue.",
    specs: ["3 plats + 3 cruciformes", "Pointes magnétiques", "Acier trempé S2", "Poignée grip confort"],
  },
  {
    id: "p05", name: "Scie égoïne SharpTooth 500 mm", cat: "outillage",
    price: 2300, oldPrice: null, rating: 4.7, reviews: 74,
    badge: null, badgeClass: "", img: "images/saw.jpg", fit: "contain", stock: "in",
    desc: "Scie égoïne 500 mm à denture SharpTooth 11 TPI : coupe rapide et propre dans le bois, le contreplaqué et le PVC. Poignée bi-matière vissée.",
    specs: ["Lame 500 mm — 11 TPI", "Coupe rapide et fine", "Poignée vissée 3 points", "Acier trempé"],
  },
  {
    id: "p06", name: "Boîte à outils métal 20\"", cat: "outillage",
    price: 5800, oldPrice: null, rating: 4.8, reviews: 63,
    badge: "Stock limité", badgeClass: "", img: "images/toolbox.jpg", fit: "cover", stock: "low",
    desc: "Boîte à outils en tôle d'acier 20 pouces avec plateau amovible et fermeture à cadenas. La compagne de chantier qui traverse les années.",
    specs: ["Tôle d'acier peinte", "Plateau amovible", "508 × 200 × 210 mm", "Fermeture cadenassable"],
  },
  {
    id: "p07", name: "Kit rouleau + bac 3 pièces", cat: "peinture",
    price: 1250, oldPrice: null, rating: 4.6, reviews: 112,
    badge: null, badgeClass: "", img: "images/roller-kit.jpg", fit: "contain", stock: "in",
    desc: "Kit de peinture complet : monture 230 mm, 2 manchons microfibres et bac plastique. Application régulière sur murs et plafonds, sans traces.",
    specs: ["Monture acier 230 mm", "2 manchons microfibres", "Bac plastique 23 cm", "Finition sans traces"],
  },
  {
    id: "p08", name: "Peinture acrylique mate 25 kg", cat: "peinture",
    price: 6800, oldPrice: null, rating: 4.7, reviews: 87,
    badge: null, badgeClass: "", img: "images/paint.jpg", fit: "cover", stock: "in",
    desc: "Seau de 25 kg de peinture acrylique mate pour murs et plafonds intérieurs. Haut pouvoir couvrant, lessivable, séchage rapide. Blanc et teintes sur demande.",
    specs: ["Seau 25 kg — ± 250 m²", "Mate, lessivable", "Séchage 2 h au toucher", "Teintes sur commande"],
  },
  {
    id: "p09", name: "Mitigeur évier chromé", cat: "plomberie",
    price: 4200, oldPrice: 4900, rating: 4.8, reviews: 141,
    badge: "Promo", badgeClass: "badge-promo", img: "images/faucet.jpg", fit: "contain", stock: "in",
    desc: "Mitigeur d'évier en laiton chromé avec bec orientable 360° et douchette extractible. Cartouche céramique 35 mm garantie 5 ans.",
    specs: ["Laiton chromé massif", "Bec orientable 360°", "Cartouche céramique 35 mm", "Flexibles + joints inclus"],
  },
  {
    id: "p10", name: "Pistolet à silicone pro", cat: "plomberie",
    price: 1150, oldPrice: null, rating: 4.5, reviews: 59,
    badge: null, badgeClass: "", img: "images/caulking-gun.jpg", fit: "contain", stock: "in",
    desc: "Pistolet extrudeur pour cartouches 310 ml. Poussée renforcée, système anti-goutte et poignée confort : des joints nets, sans effort.",
    specs: ["Cartouches 310 ml", "Système anti-goutte", "Tige acier crantée", "Poignée bi-matière"],
  },
  {
    id: "p11", name: "Flexible de douche inox 2 m", cat: "plomberie",
    price: 950, oldPrice: null, rating: 4.6, reviews: 104,
    badge: null, badgeClass: "", img: "images/shower-hose.jpg", fit: "contain", stock: "in",
    desc: "Flexible de douche 2 m en inox double agrafage, anti-torsion. Écrous laiton chromé G1/2\" et joint filtre inclus : montage sans outil.",
    specs: ["Inox double agrafage", "Longueur 2 m", "Écrous laiton G1/2\"", "Anti-torsion, joint inclus"],
  },
  {
    id: "p12", name: "Ampoule LED E27 9W", cat: "electricite",
    price: 380, oldPrice: null, rating: 4.7, reviews: 232,
    badge: "Éco", badgeClass: "badge-eco", img: "images/led-bulb.jpg", fit: "contain", stock: "in",
    desc: "Ampoule LED E27 9 W (équivalent 75 W), blanc chaud 3000 K. 810 lumens, 25 000 h de durée de vie : jusqu'à 85 % d'économie sur la facture.",
    specs: ["Culot E27 — 9 W", "810 lm — blanc chaud 3000 K", "Durée de vie 25 000 h", "−85 % de consommation"],
  },
  {
    id: "p13", name: "Multiprise 6 prises + interrupteur", cat: "electricite",
    price: 1490, oldPrice: null, rating: 4.6, reviews: 167,
    badge: null, badgeClass: "", img: "images/power-strip.jpg", fit: "contain", stock: "in",
    desc: "Bloc multiprise 6 prises type Schuko avec interrupteur lumineux et câble 3 m. Protection enfant intégrée, idéal bureau et atelier.",
    specs: ["6 prises Schuko 16 A", "Interrupteur lumineux", "Câble 3 m — 3G1.5 mm²", "Obturateurs enfants"],
  },
  {
    id: "p14", name: "Gants anti-coupure niveau A4", cat: "securite",
    price: 690, oldPrice: null, rating: 4.8, reviews: 143,
    badge: null, badgeClass: "", img: "images/gloves.jpg", fit: "contain", stock: "in",
    desc: "Gants de travail enduits nitrile, résistance aux coupures niveau A4. Excellente dextérité pour la manutention, la découpe et le montage.",
    specs: ["Anti-coupure ANSI A4", "Enduction nitrile micro-mousse", "Tailles 8 – 11", "Compatible écran tactile"],
  },
  {
    id: "p15", name: "Lunettes de protection anti-buée", cat: "securite",
    price: 550, oldPrice: null, rating: 4.5, reviews: 76,
    badge: null, badgeClass: "", img: "images/goggles.jpg", fit: "contain", stock: "in",
    desc: "Lunettes-masque panoramiques en polycarbonate, traitement anti-buée et anti-rayures. Protection UV400, portables sur lunettes de vue.",
    specs: ["Polycarbonate 2,2 mm", "Anti-buée + anti-rayures", "Protection UV400", "Compatibles lunettes de vue"],
  },
  {
    id: "p16", name: "Cadenas laitonné 50 mm", cat: "quincaillerie",
    price: 1100, oldPrice: null, rating: 4.7, reviews: 91,
    badge: null, badgeClass: "", img: "images/padlock.jpg", fit: "contain", stock: "in",
    desc: "Cadenas à corps laitonné 50 mm, anse acier trempé chromée. Livré avec 3 clés laiton : portails, caves, coffres et casiers.",
    specs: ["Corps laitonné 50 mm", "Anse acier trempé", "3 clés laiton fournies", "Cylindre à goupilles"],
  },
  {
    id: "p17", name: "Mètre ruban PowerLock 5 m", cat: "quincaillerie",
    price: 890, oldPrice: null, rating: 4.9, reviews: 268,
    badge: "Top vente", badgeClass: "", img: "images/tape-measure.jpg", fit: "contain", stock: "in",
    desc: "Mètre ruban 5 m × 19 mm à blocage automatique du ruban. Boîtier chromé résistant aux chocs, crochet True-Zero et clip ceinture.",
    specs: ["5 m × 19 mm", "Blocage automatique PowerLock", "Crochet True-Zero", "Boîtier chrome antichoc"],
  },
  {
    id: "p18", name: "Échelle aluminium 4 marches", cat: "quincaillerie",
    price: 14500, oldPrice: null, rating: 4.8, reviews: 52,
    badge: "Nouveau", badgeClass: "badge-new", img: "images/ladder.jpg", fit: "contain", stock: "in",
    desc: "Escabeau aluminium 4 marches avec plateforme large et arceau de sécurité. Pliage compact, patins antidérapants, charge max 150 kg.",
    specs: ["Aluminium léger 5,4 kg", "4 marches + plateforme", "Charge maximale 150 kg", "Pliage compact 12 cm"],
  },
];

const CAT_LABELS = {
  outillage: "Outillage", peinture: "Peinture", plomberie: "Plomberie",
  electricite: "Électricité", securite: "Sécurité", quincaillerie: "Quincaillerie",
};

/* ---------- Utilitaires ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const fmtDA = (n) => n.toLocaleString("fr-FR").replace(/\u202f/g, " ") + " DA";
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const icon = (name, cls = "") => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- État ---------- */
const state = {
  cat: "tous",
  query: "",
  sort: "populaire",
  cart: loadCart(),
  qvQty: 1,
  qvProduct: null,
};

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem("mb_cart") || "{}");
    const clean = {};
    for (const [id, qty] of Object.entries(raw)) {
      if (byId(id) && Number.isInteger(qty) && qty > 0) clean[id] = Math.min(qty, 99);
    }
    return clean;
  } catch { return {}; }
}
function saveCart() { localStorage.setItem("mb_cart", JSON.stringify(state.cart)); }
const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(state.cart).reduce((sum, [id, q]) => sum + byId(id).price * q, 0);

/* ---------- Toasts ---------- */
function toast(msg, type = "info") {
  const wrap = $("#toastWrap");
  const el = document.createElement("div");
  el.className = `toast ${type === "success" ? "toast-success" : ""}`;
  el.innerHTML = `${icon(type === "success" ? "check" : "cart")}<span>${msg}</span>`;
  wrap.appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 320); }, 2600);
}

/* ---------- Rendu du catalogue ---------- */
function starsHTML(rating) {
  return `${icon("star")}<strong>${rating.toLocaleString("fr-FR")}</strong>`;
}

function productCard(p, i) {
  const badge = p.badge ? `<span class="product-badge ${p.badgeClass}">${esc(p.badge)}</span>` : "";
  const old = p.oldPrice ? `<span class="price-old">${fmtDA(p.oldPrice)}</span>` : "";
  const stock = p.stock === "low"
    ? `<span class="product-stock"><span class="dot dot-amber"></span> Stock limité</span>`
    : `<span class="product-stock"><span class="dot dot-green"></span> En stock — Alger Centre</span>`;
  return `
  <article class="product-card" style="animation-delay:${Math.min(i * 45, 400)}ms" data-id="${p.id}">
    <div class="product-media" data-quickview="${p.id}" role="button" tabindex="0" aria-label="Voir ${esc(p.name)}">
      <img src="${p.img}" alt="${esc(p.name)}" loading="lazy" class="fit-${p.fit}">
      ${badge}
      <span class="product-quick">${icon("search")} Aperçu rapide</span>
    </div>
    <div class="product-info">
      <span class="product-cat">${CAT_LABELS[p.cat]}</span>
      <h3 class="product-name" data-quickview="${p.id}">${esc(p.name)}</h3>
      <div class="product-rating">${starsHTML(p.rating)}<span>(${p.reviews} avis)</span></div>
      <div class="product-bottom">
        <div class="product-price">${old}<span class="price-now">${fmtDA(p.price).replace(" DA", "")}<small>DA</small></span></div>
        <button class="add-btn" data-add="${p.id}" aria-label="Ajouter ${esc(p.name)} au panier">${icon("plus")}</button>
      </div>
      ${stock}
    </div>
  </article>`;
}

function filteredProducts() {
  let list = PRODUCTS.filter((p) =>
    (state.cat === "tous" || p.cat === state.cat) &&
    (state.query === "" || (p.name + " " + CAT_LABELS[p.cat] + " " + p.desc).toLowerCase().includes(state.query))
  );
  switch (state.sort) {
    case "prix-asc": list.sort((a, b) => a.price - b.price); break;
    case "prix-desc": list.sort((a, b) => b.price - a.price); break;
    case "note": list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
    default: list.sort((a, b) => b.reviews - a.reviews);
  }
  return list;
}

function renderProducts() {
  const list = filteredProducts();
  const grid = $("#productsGrid");
  grid.innerHTML = list.map(productCard).join("");
  $("#noResults").hidden = list.length > 0;
  $("#resultsCount").textContent =
    list.length === 0 ? "" :
    `${list.length} produit${list.length > 1 ? "s" : ""} ${state.cat !== "tous" ? "· rayon " + CAT_LABELS[state.cat] : "· toutes catégories"} — prix TTC en dinars`;
}

function setCategory(cat, scroll = false) {
  state.cat = cat;
  $$("#chips .chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));
  renderProducts();
  if (scroll) $("#produits").scrollIntoView({ behavior: "smooth" });
}

/* ---------- Panier ---------- */
function addToCart(id, qty = 1, silent = false) {
  state.cart[id] = Math.min((state.cart[id] || 0) + qty, 99);
  saveCart();
  renderCart();
  const badge = $("#cartCount");
  badge.classList.remove("pop"); void badge.offsetWidth; badge.classList.add("pop");
  if (!silent) toast(`${byId(id).name} ajouté au panier`, "success");
}

function setQty(id, qty) {
  if (qty <= 0) delete state.cart[id];
  else state.cart[id] = Math.min(qty, 99);
  saveCart();
  renderCart();
}

function renderCart() {
  const n = cartCount();
  $("#cartCount").textContent = n;
  $("#cartHeadCount").textContent = n > 0 ? `(${n} article${n > 1 ? "s" : ""})` : "";
  const body = $("#cartBody");
  const foot = $("#cartFoot");

  if (n === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        ${icon("cart")}
        <h4>Votre panier est vide</h4>
        <p>Parcourez le catalogue et ajoutez vos outils — on s'occupe du reste.</p>
        <button class="btn btn-primary btn-sm" id="emptyBrowse">Voir le catalogue</button>
      </div>`;
    foot.style.display = "none";
    $("#emptyBrowse").addEventListener("click", () => { closeCart(); $("#produits").scrollIntoView({ behavior: "smooth" }); });
    return;
  }

  foot.style.display = "grid";
  body.innerHTML = Object.entries(state.cart).map(([id, q]) => {
    const p = byId(id);
    return `
    <div class="cart-item" data-id="${id}">
      <div class="cart-item-img"><img src="${p.img}" alt="" class="fit-${p.fit}"></div>
      <div class="cart-item-info">
        <span class="cart-item-name">${esc(p.name)}</span>
        <span class="cart-item-price">${fmtDA(p.price)} / unité</span>
        <div class="cart-item-controls">
          <button class="qty-btn" data-dec="${id}" aria-label="Réduire la quantité">${icon("minus")}</button>
          <span class="cart-item-qty">${q}</span>
          <button class="qty-btn" data-inc="${id}" aria-label="Augmenter la quantité">${icon("plus")}</button>
        </div>
      </div>
      <div class="cart-item-right">
        <button class="cart-remove" data-remove="${id}" aria-label="Retirer ${esc(p.name)}">${icon("trash")}</button>
        <span class="cart-item-total">${fmtDA(p.price * q)}</span>
      </div>
    </div>`;
  }).join("");

  $("#cartTotal").textContent = fmtDA(cartTotal());
  $("#emailOrder").href = emailOrderURL();
}

function emailOrderURL() {
  const lines = Object.entries(state.cart).map(([id, q]) => {
    const p = byId(id);
    return `• ${q} × ${p.name} — ${fmtDA(p.price * q)}`;
  });
  const n = cartCount();
  const subject = `Commande ${SHOP.name} — ${n} article${n > 1 ? "s" : ""}`;
  const body =
    `Bonjour ${SHOP.name},\n\nJe souhaite commander :\n${lines.join("\n")}\n\n` +
    `Total articles : ${fmtDA(cartTotal())} (hors livraison)\n\n` +
    `Merci de me confirmer la disponibilité et les frais de livraison vers ma wilaya.\n\n` +
    `Nom :\nTéléphone :\nWilaya :`;
  return `mailto:${SHOP.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openCart() {
  renderCart();
  $("#overlay").hidden = false;
  requestAnimationFrame(() => $("#overlay").classList.add("show"));
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#overlay").classList.remove("show");
  setTimeout(() => { $("#overlay").hidden = true; }, 300);
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------- Aperçu produit (modale) ---------- */
function openQuickView(id) {
  const p = byId(id);
  if (!p) return;
  state.qvProduct = p;
  state.qvQty = 1;
  const old = p.oldPrice ? `<span class="qv-old">${fmtDA(p.oldPrice)}</span>` : "";
  $("#quickViewCard").innerHTML = `
    <div class="qv-media">
      <button class="icon-btn qv-close" id="qvClose" aria-label="Fermer l'aperçu">${icon("x")}</button>
      <img src="${p.img}" alt="${esc(p.name)}" class="fit-${p.fit}">
    </div>
    <div class="qv-info">
      <span class="product-cat">${CAT_LABELS[p.cat]}</span>
      <h3>${esc(p.name)}</h3>
      <div class="qv-rating">${icon("star")} <strong>${p.rating.toLocaleString("fr-FR")}/5</strong> · ${p.reviews} avis clients</div>
      <p class="qv-desc">${esc(p.desc)}</p>
      <ul class="qv-specs">${p.specs.map((s) => `<li>${icon("check")}${esc(s)}</li>`).join("")}</ul>
      <div class="qv-price-row"><span class="qv-price">${fmtDA(p.price)}</span>${old}</div>
      <div class="qv-actions">
        <div class="qv-qty">
          <button class="qty-btn" id="qvDec" aria-label="Réduire la quantité">${icon("minus")}</button>
          <span id="qvQty">1</span>
          <button class="qty-btn" id="qvInc" aria-label="Augmenter la quantité">${icon("plus")}</button>
        </div>
        <button class="btn btn-primary" id="qvAdd">${icon("cart")} Ajouter au panier</button>
      </div>
      <span class="product-stock">${p.stock === "low" ? '<span class="dot dot-amber"></span> Stock limité — réservez vite' : '<span class="dot dot-green"></span> En stock — retrait immédiat à Alger Centre'}</span>
    </div>`;
  $("#quickView").classList.add("open");
  $("#quickView").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  $("#qvClose").addEventListener("click", closeQuickView);
  $("#qvDec").addEventListener("click", () => { state.qvQty = Math.max(1, state.qvQty - 1); $("#qvQty").textContent = state.qvQty; });
  $("#qvInc").addEventListener("click", () => { state.qvQty = Math.min(99, state.qvQty + 1); $("#qvQty").textContent = state.qvQty; });
  $("#qvAdd").addEventListener("click", () => { addToCart(p.id, state.qvQty); closeQuickView(); openCart(); });
}
function closeQuickView() {
  $("#quickView").classList.remove("open");
  $("#quickView").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------- Événements globaux ---------- */
function bindEvents() {
  // Ajout au panier + aperçu (délégation)
  $("#productsGrid").addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.add); return; }
    const qv = e.target.closest("[data-quickview]");
    if (qv) openQuickView(qv.dataset.quickview);
  });
  $("#productsGrid").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const qv = e.target.closest("[data-quickview]");
      if (qv) openQuickView(qv.dataset.quickview);
    }
  });

  // Panier (délégation)
  $("#cartBody").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const rem = e.target.closest("[data-remove]");
    if (inc) setQty(inc.dataset.inc, (state.cart[inc.dataset.inc] || 0) + 1);
    if (dec) setQty(dec.dataset.dec, (state.cart[dec.dataset.dec] || 0) - 1);
    if (rem) { setQty(rem.dataset.remove, 0); toast("Article retiré du panier"); }
  });
  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#clearCart").addEventListener("click", () => {
    state.cart = {}; saveCart(); renderCart(); toast("Panier vidé");
  });

  // Modale
  $("#quickView").addEventListener("click", (e) => { if (e.target === $("#quickView")) closeQuickView(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeQuickView(); closeCart(); closeMenu(); }
  });

  // Filtres
  $("#chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) setCategory(chip.dataset.cat);
  });
  $$(".cat-card").forEach((card) =>
    card.addEventListener("click", () => setCategory(card.dataset.cat, true))
  );
  $$("[data-footer-cat]").forEach((a) =>
    a.addEventListener("click", () => setCategory(a.dataset.footerCat))
  );

  let searchTimer;
  $("#searchInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = e.target.value.trim().toLowerCase();
      renderProducts();
    }, 180);
  });
  $("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderProducts(); });
  $("#resetFilters").addEventListener("click", () => {
    state.query = ""; $("#searchInput").value = "";
    state.sort = "populaire"; $("#sortSelect").value = "populaire";
    setCategory("tous");
  });

  // Menu mobile
  $("#burger").addEventListener("click", () => {
    const open = $("#navLinks").classList.toggle("open");
    $("#burger").classList.toggle("open", open);
    $("#burger").setAttribute("aria-expanded", String(open));
  });
  $$(".nav-link").forEach((a) => a.addEventListener("click", closeMenu));

  // Code promo
  $("#promoCode").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("BRICO15");
      toast("Code BRICO15 copié — à présenter en caisse", "success");
    } catch {
      toast("Code promo : BRICO15");
    }
  });

  // Formulaire contact → e-mail
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cfName").value.trim();
    const phone = $("#cfPhone").value.trim();
    const message = $("#cfMessage").value.trim();
    const subject = `Message de ${name} — ${SHOP.name}`;
    const body = `Nom : ${name}\nTéléphone : ${phone}\n\n${message}`;
    window.location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("Votre e-mail est prêt — merci " + name + " !", "success");
    e.target.reset();
  });

  // Retour en haut
  $("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function closeMenu() {
  $("#navLinks").classList.remove("open");
  $("#burger").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
}

/* ---------- Défilement : navbar, lien actif, retour en haut ---------- */
function bindScroll() {
  const navbar = $("#navbar");
  const backTop = $("#backToTop");
  const sections = ["accueil", "categories", "produits", "apropos", "contact"].map((id) => document.getElementById(id));
  const links = $$(".nav-link");

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      navbar.classList.toggle("scrolled", y > 10);
      backTop.classList.toggle("visible", y > 600);

      let current = "accueil";
      for (const sec of sections) {
        if (sec && y >= sec.offsetTop - 160) current = sec.id;
      }
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
      ticking = false;
    });
  }, { passive: true });
}

/* ---------- Révélation au défilement ---------- */
function bindReveal() {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${Math.min((i % 6) * 60, 300)}ms`;
    io.observe(el);
  });
}

/* ---------- Compteurs animés ---------- */
function bindCounters() {
  const setFinal = () => $$("[data-counter]").forEach((el) => {
    el.textContent = parseInt(el.dataset.counter, 10).toLocaleString("fr-FR").replace(/\u202f/g, " ") + (el.dataset.suffix || "");
  });
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setFinal();
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      const target = parseInt(el.dataset.counter, 10);
      const suffix = el.dataset.suffix || "";
      const dur = 1600;
      let t0 = null;
      const step = (t) => {
        if (t0 === null) t0 = t;
        const k = Math.max(0, Math.min((t - t0) / dur, 1));
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(target * eased).toLocaleString("fr-FR").replace(/\u202f/g, " ") + (k === 1 ? suffix : "");
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  $$("[data-counter]").forEach((el) => io.observe(el));
}

/* ---------- Compteurs de catégories ---------- */
function fillCategoryCounts() {
  $$("[data-count-cat]").forEach((el) => {
    const n = PRODUCTS.filter((p) => p.cat === el.dataset.countCat).length;
    el.textContent = `${n} produit${n > 1 ? "s" : ""} en ligne`;
  });
}

/* ---------- Initialisation ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  fillCategoryCounts();
  bindEvents();
  bindScroll();
  bindReveal();
  bindCounters();
});
