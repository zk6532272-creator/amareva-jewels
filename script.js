(() => {
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("empty-note");
  document.getElementById("year").textContent = new Date().getFullYear();

  function money(value, currency) {
    try {
      return new Intl.NumberFormat("en-PK", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
    } catch {
      return currency + " " + Number(value).toLocaleString();
    }
  }

  function productCard(product, settings) {
    const card = document.createElement("article");
    card.className = "product-card";
    const photo = document.createElement("div");
    photo.className = "product-photo";
    if (/^data:image\/(jpeg|png|webp|gif);base64,/.test(product.image || "")) {
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.name;
      image.loading = "lazy";
      photo.append(image);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "product-placeholder";
      placeholder.textContent = "Amareva";
      photo.append(placeholder);
    }
    const info = document.createElement("div");
    info.className = "product-info";
    const name = document.createElement("h3");
    name.textContent = product.name;
    const description = document.createElement("p");
    description.textContent = product.description || "";
    const row = document.createElement("div");
    row.className = "price-row";
    const price = document.createElement("span");
    price.className = "price";
    price.textContent = money(product.price, settings.currency);
    const order = document.createElement("a");
    order.className = "order-link";
    order.textContent = "Enquire ↗";
    order.href = "https://wa.me/" + settings.whatsapp + "?text=" + encodeURIComponent("Assalamualaikum, I am interested in " + product.name + ". Please share details.");
    order.target = "_blank";
    order.rel = "noopener";
    row.append(price, order);
    info.append(name, description, row);
    card.append(photo, info);
    return card;
  }

  async function loadCatalogue() {
    empty.hidden = true;
    try {
      const response = await fetch("/api/catalog", { cache: "no-store" });
      if (!response.ok) throw new Error("Catalogue unavailable");
      const { products, settings } = await response.json();
      if (!Array.isArray(products) || !settings || !/^[A-Z]{3}$/.test(settings.currency) || !/^\d{8,15}$/.test(settings.whatsapp)) throw new Error("Invalid catalogue");
      document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
        link.href = "https://wa.me/" + settings.whatsapp;
        if (link.textContent.startsWith("WhatsApp 0")) link.textContent = "WhatsApp";
      });
      if (settings.instagram && /^[A-Za-z0-9._]+$/.test(settings.instagram)) {
        const instagram = document.querySelector(".text-link");
        if (instagram) instagram.href = "https://www.instagram.com/" + settings.instagram + "/";
      }
      grid.replaceChildren(...products.map(product => productCard(product, settings)));
      empty.textContent = "Our collection is being updated. Please check back soon.";
      empty.hidden = products.length > 0;
    } catch {
      grid.replaceChildren();
      empty.textContent = "Our collection is temporarily unavailable. Please contact us on WhatsApp or try again later.";
      empty.hidden = false;
    }
  }
  loadCatalogue();
})();
