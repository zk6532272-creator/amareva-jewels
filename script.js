(() => {
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("empty-note");
  document.getElementById("year").textContent = new Date().getFullYear();
  const styles = document.createElement("style");
  styles.textContent = " .product-photo.product-open{width:100%;border:0;padding:0;cursor:zoom-in}.product-open:focus-visible,.product-thumbnails button:focus-visible,.viewer button:focus-visible{outline:3px solid #98713e;outline-offset:2px}.product-thumbnails{display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px;background:#f7f2eb}.product-thumbnails button{padding:2px;border:1px solid #c5b69f;border-radius:6px;background:white;cursor:pointer}.product-thumbnails button[aria-pressed=true]{border:2px solid #896536}.product-thumbnails img{display:block;width:42px;height:42px;object-fit:cover;border-radius:3px}.viewer{border:0;padding:0;width:min(900px,calc(100vw - 28px));max-width:none;max-height:92vh;max-height:92dvh;background:#fffdf9;color:#30271e;box-shadow:0 15px 70px #0005;overflow:auto}.viewer::backdrop{background:#201a15bd}.viewer-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(220px,1fr)}.viewer-stage{background:#eee5d8;display:flex;flex-direction:column;justify-content:center;min-width:0}.viewer-image{display:block;width:100%;height:min(64vh,560px);object-fit:contain}.viewer-info{padding:36px 24px;display:flex;flex-direction:column;justify-content:center;gap:14px}.viewer-info h2{font:500 30px Georgia,serif;margin:0}.viewer-info p{line-height:1.6;white-space:pre-wrap;margin:0}.viewer-close{position:absolute;right:10px;top:10px;z-index:1;border:1px solid #cbbba6;background:#fffdf9;border-radius:50%;width:36px;height:36px;font-size:24px;cursor:pointer}.viewer-nav{display:flex;align-items:center;justify-content:center;gap:14px;padding:9px}.viewer-nav[hidden]{display:none}.viewer-nav button{border:1px solid #c5b69f;background:#fffdf9;border-radius:6px;padding:6px 12px;cursor:pointer}.viewer-info .order-link{align-self:flex-start}.viewer-placeholder{min-height:220px;display:grid;place-items:center;font:italic 28px Georgia,serif;color:#896536}@media(max-width:650px){.viewer-layout{grid-template-columns:1fr}.viewer-image{height:min(48vh,420px)}.viewer-info{padding:18px;gap:9px}.viewer-close{top:6px;right:6px}}";
  document.head.append(styles);
  function money(value, currency) {
    try { return new Intl.NumberFormat("en-PK", { style: "currency", currency, maximumFractionDigits: 2 }).format(value); }
    catch { return currency + " " + Number(value).toLocaleString(); }
  }
  function orderLink(product, settings) {
    const order = document.createElement("a"); order.className = "order-link"; order.textContent = "Enquire ↗";
    order.href = "https://wa.me/" + settings.whatsapp + "?text=" + encodeURIComponent("Assalamualaikum, I am interested in " + product.name + ". Please share details.");
    order.target = "_blank"; order.rel = "noopener"; return order;
  }
  function openViewer(product, photos, initial, settings, select, trigger) {
    const dialog = document.createElement("dialog"); dialog.className = "viewer"; dialog.setAttribute("aria-labelledby", "viewer-title");
    dialog.innerHTML = '<button type="button" class="viewer-close" aria-label="Close product viewer">×</button><div class="viewer-layout"><div class="viewer-stage"><img class="viewer-image" alt=""><div class="viewer-placeholder">Amareva</div><div class="viewer-nav"><button type="button" class="viewer-prev" aria-label="Previous photo">←</button><span class="viewer-count" aria-live="polite"></span><button type="button" class="viewer-next" aria-label="Next photo">→</button></div></div><div class="viewer-info"><h2 id="viewer-title"></h2><p class="viewer-description"></p><strong class="viewer-price"></strong></div></div>';
    const image = dialog.querySelector(".viewer-image"), nav = dialog.querySelector(".viewer-nav"), count = dialog.querySelector(".viewer-count");
    const close = dialog.querySelector(".viewer-close"); let index = initial;
    dialog.querySelector("h2").textContent = product.name;
    dialog.querySelector(".viewer-description").textContent = product.description || "";
    dialog.querySelector(".viewer-price").textContent = money(product.price, settings.currency);
    dialog.querySelector(".viewer-info").append(orderLink(product, settings));
    function show(i) {
      if (!photos.length) { image.hidden = true; image.style.display = "none"; nav.hidden = true; return; }
      index = (i + photos.length) % photos.length; image.src = photos[index]; image.alt = product.name + " photo " + (index + 1);
      dialog.querySelector(".viewer-placeholder").hidden = true; dialog.querySelector(".viewer-placeholder").style.display = "none";
      nav.hidden = photos.length < 2; count.textContent = (index + 1) + " / " + photos.length; select(index);
    }
    close.onclick = () => dialog.close();
    dialog.querySelector(".viewer-prev").onclick = () => show(index - 1);
    dialog.querySelector(".viewer-next").onclick = () => show(index + 1);
    dialog.addEventListener("keydown", e => { if (e.key === "ArrowLeft" && photos.length > 1) { e.preventDefault(); show(index - 1); } if (e.key === "ArrowRight" && photos.length > 1) { e.preventDefault(); show(index + 1); } });
    dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { dialog.remove(); if (trigger) trigger.focus(); }, { once: true });
    document.body.append(dialog); show(index); dialog.showModal(); close.focus();
  }
  function productCard(product, settings) {
    const card = document.createElement("article"); card.className = "product-card";
    const photos = [product.image, ...(Array.isArray(product.images) ? product.images : [])].filter(x => typeof x === "string" && x.startsWith("data:image/"));
    const photo = document.createElement("button"); photo.type = "button"; photo.className = "product-photo product-open"; photo.setAttribute("aria-label", "View " + product.name);
    let selected = 0; const buttons = []; let image;
    function select(i) {
      selected = i;
      if (image && photos[i]) { image.src = photos[i]; image.alt = product.name + " photo " + (i + 1); }
      buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    }
    function open(i, trigger) { openViewer(product, photos, i, settings, select, trigger); }
    photo.onclick = () => open(selected, photo); card.append(photo);
    if (photos.length) {
      image = document.createElement("img"); image.loading = "lazy"; photo.append(image); select(0);
      if (photos.length > 1) {
        const thumbs = document.createElement("div"); thumbs.className = "product-thumbnails"; thumbs.setAttribute("aria-label", "Product photos");
        photos.forEach((src, i) => {
          const button = document.createElement("button"); button.type = "button"; button.setAttribute("aria-label", "Enlarge photo " + (i + 1) + " of " + product.name);
          const thumb = document.createElement("img"); thumb.src = src; thumb.alt = ""; thumb.loading = "lazy"; button.append(thumb);
          button.onclick = () => open(i, button); buttons.push(button); thumbs.append(button);
        });
        select(0); card.append(thumbs);
      }
    } else {
      const placeholder = document.createElement("span"); placeholder.className = "product-placeholder"; placeholder.textContent = "Amareva"; photo.append(placeholder);
    }
    const info = document.createElement("div"); info.className = "product-info";
    const name = document.createElement("h3"); name.textContent = product.name;
    const description = document.createElement("p"); description.textContent = product.description || "";
    const row = document.createElement("div"); row.className = "price-row";
    const price = document.createElement("span"); price.className = "price"; price.textContent = money(product.price, settings.currency);
    row.append(price, orderLink(product, settings)); info.append(name, description, row); card.append(info);
    card.addEventListener("click", e => { if (!e.target.closest("a,button")) open(selected, photo); });
    return card;
  }
  let catalogue = [], catalogueSettings, audience = "All";
  const filters = [...document.querySelectorAll(".collection-filters button")];
  function renderCollection() {
    const products = audience === "All" ? catalogue : catalogue.filter(p => p.audience === audience);
    grid.replaceChildren(...products.map(product => productCard(product, catalogueSettings)));
    empty.textContent = audience === "All" ? "Our collection is being updated. Please check back soon." : "No " + audience + " pieces are available in the collection yet.";
    empty.hidden = products.length > 0;
  }
  filters.forEach(button => button.addEventListener("click", () => {
    audience = button.dataset.audience;
    filters.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    if (catalogueSettings) renderCollection();
  }));
  document.querySelectorAll("[data-style-audience]").forEach(card => {
    card.addEventListener("click", () => {
      const filter = filters.find(button => button.dataset.audience === card.dataset.styleAudience);
      if (!filter) return;
      filter.click();
      document.getElementById("collection-products").scrollIntoView({ block: "start" });
      filter.focus({ preventScroll: true });
    });
  });
  async function loadCatalogue() {
    empty.hidden = true;
    try {
      const response = await fetch("/api/catalog", { cache: "no-store" });
      if (!response.ok) throw new Error("Catalogue unavailable");
      const { products, settings } = await response.json();
      if (!Array.isArray(products) || !settings || !/^[A-Z]{3}$/.test(settings.currency) || !/^[0-9]{8,15}$/.test(settings.whatsapp)) throw new Error("Invalid catalogue");
      document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
        link.href = "https://wa.me/" + settings.whatsapp;
        if (link.textContent.startsWith("WhatsApp 0")) link.textContent = "WhatsApp";
      });
      if (settings.instagram && /^[A-Za-z0-9._]+$/.test(settings.instagram)) {
        const instagram = document.querySelector(".text-link");
        if (instagram) instagram.href = "https://www.instagram.com/" + settings.instagram + "/";
      }
      catalogue = products; catalogueSettings = settings; renderCollection();
    } catch {
      grid.replaceChildren(); empty.textContent = "Our collection is temporarily unavailable. Please contact us on WhatsApp or try again later."; empty.hidden = false;
    }
  }
  loadCatalogue();
})();
