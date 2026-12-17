/*
  Para agregar un producto, copia este formato dentro de productData:
  { name: "Remera nueva", type: "Remera clásica · Algodón", category: "Remeras", price: 25000, image: "-imagenes/remera-nueva.jpg" },
  id y alt son opcionales y se generan automáticamente. La ruta es relativa a index.html.
*/
const productData = [
  { id: "buzo-soft-14", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-1.jpeg",},  
  { id: "buzo-soft-14", name: "Buzo Soft", type: "Classic · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-2.jpeg",},  
  { id: "buzo-soft-15", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-5.jpeg",},
  { id: "buzo-soft-17", name: "Buzo Soft", type: "Classic · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-4.jpeg",},
  { id: "buzo-soft-12", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-7.jpeg",},
  { id: "buzo-soft-14", name: "Buzo Soft", type: "Classic · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-6.jpeg",},
  { id: "buzo-soft-15", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-8.jpeg",},
  { id: "buzo-soft-17", name: "Buzo Soft", type: "Classic · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-11.jpeg",},
  { id: "buzo-soft-12", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-10.jpeg",},
  { id: "buzo-soft-14", name: "Buzo Soft", type: "Classic · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-12.jpeg",},
  { id: "buzo-soft-15", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-14.jpeg",},
  { id: "buzo-soft-17", name: "Buzo Soft", type: "Classic · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-17.jpeg",},
  { id: "buzo-soft-12", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-9.jpeg",},
  { id: "buzo-soft-14", name: "Buzo Soft", type: "Oversize · Algodón", category: "Remeras", price: 15000, image: "-imagenes/img-15.jpeg",},  
];

const usedProductIds = new Set();
const slugify = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const products = productData.map((product, index) => {
  const baseId = product.id || slugify(product.name) || `producto-${index + 1}`;
  let id = baseId;
  let suffix = 2;
  while (usedProductIds.has(id)) id = `${baseId}-${suffix++}`;
  usedProductIds.add(id);
  return { ...product, id, alt: product.alt || product.name };
});

// Escribir el número con código de país, sin +, espacios ni guiones.
const WHATSAPP_NUMBER = "5491122905935";
const money = value => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);
const photo = (src, width = 700) => {
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith("photo-")) return `https://images.unsplash.com/${src}?auto=format&fit=crop&w=${width}&q=82`;
  return src.replace(/\\/g, "/").replace(/^\.\//, "");
};

const productMarkup = product => `
  <article class="product-card" data-product-id="${product.id}">
    <div class="product-image">
      <img src="${photo(product.image)}" alt="${product.alt}" loading="lazy">
      
    </div>
    <div class="product-info">
      <div class="product-info-top">
        <h3>${product.name}</h3>
        <span class="product-price">${money(product.price)}</span>
      </div>
      <p class="product-type">${product.type}</p>

      <button type="button" class="product-buy" data-add="${product.id}">Sumar al pedido <span>＋</span></button>
    </div>
  </article>`;

const catalogGrid = document.querySelector("#catalog-grid");
const renderCatalog = category => {
  if (!catalogGrid) return;
  const visible = !category || category === "Todos" ? products : products.filter(product => product.category === category);
  catalogGrid.innerHTML = visible.map(productMarkup).join("");
  const productTotal = document.querySelector(".product-total");
  if (productTotal) productTotal.textContent = `${String(visible.length).padStart(2, "0")} PRENDAS`;
};
renderCatalog("Todos");

document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("selected", item === button));
  renderCatalog(button.dataset.filter);
}));

// El carrusel usa las fotos de la carpeta -imagenes y avanza solo cada tres segundos.
const slides = [
  { image: "-imagenes/hero-image-2.png", alt: "Estilo urbano y prendas con personalidad", title: "Vestite de<br>eso que te<br><em>hace única.</em>", description: "Colores, ideas y diseños que hablan de vos. Empezá por elegir tu prenda favorita." },
  { image: "-imagenes/hero-image.png", alt: "Remera blanca de algodón con diseño minimalista", title: "Lo que<br>imaginás,<br><em>te lo ponés.</em>", description: "Prendas para llevar un poco de vos a donde vayas. Elegí tu favorita o creá algo único." },
  { image: "-imagenes/hero-image-2.png", alt: "Estilo urbano y prendas con personalidad", title: "Vestite de<br>eso que te<br><em>hace única.</em>", description: "Colores, ideas y diseños que hablan de vos. Empezá por elegir tu prenda favorita." },
];
let slideIndex = 0;
let carouselTimer;
const heroImage = document.querySelector("#hero-image");
const showSlide = index => {
  if (!slides.length) return;
  slideIndex = (index + slides.length) % slides.length;
  const slide = slides[slideIndex];
  const title = document.querySelector("#hero-title");
  const description = document.querySelector("#hero-description");
  if (heroImage) {
    heroImage.style.opacity = "0.35";
    window.setTimeout(() => {
      heroImage.src = photo(slide.image, 1500);
      heroImage.alt = slide.alt;
      heroImage.style.opacity = "1";
    }, 120);
  }
  if (title) title.innerHTML = slide.title;
  if (description) description.textContent = slide.description;
};
const startCarousel = () => {
  window.clearInterval(carouselTimer);
  if (slides.length > 1) carouselTimer = window.setInterval(() => showSlide(slideIndex + 1), 3000);
};
showSlide(0);
startCarousel();

const loadCart = () => {
  try {
    const stored = JSON.parse(window.localStorage.getItem("cami-cart") || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(item => item && products.some(product => product.id === item.id) && Number.isInteger(item.qty) && item.qty > 0)
      .map(item => ({ ...item, size: item.size || "" }));
  } catch {
    return [];
  }
};
let cart = loadCart();
const saveCart = () => {
  try { window.localStorage.setItem("cami-cart", JSON.stringify(cart)); } catch { /* El carrito sigue activo durante esta sesión. */ }
};
const drawer = document.querySelector("#cart-drawer");
const setDrawer = open => {
  document.body.classList.toggle("drawer-open", open);
  document.body.classList.toggle("no-scroll", open || document.body.classList.contains("mobile-nav-open"));
  if (drawer) drawer.setAttribute("aria-hidden", String(!open));
};
const refreshCart = () => {
  cart = cart.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.qty) && item.qty > 0);
  const productFor = id => products.find(product => product.id === id);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + productFor(item.id).price * item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
  const drawerCount = document.querySelector(".cart-drawer-count");
  const subtotal = document.querySelector("#cart-subtotal");
  const checkout = document.querySelector("#checkout-button");
  const empty = document.querySelector("#cart-empty");
  const items = document.querySelector("#cart-items");
  if (drawerCount) drawerCount.textContent = `(${count})`;
  if (subtotal) subtotal.textContent = money(total);
  if (checkout) checkout.disabled = !count;
  if (empty) empty.hidden = !!count;
  if (items) items.innerHTML = cart.map(item => {
    const product = productFor(item.id);
    const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
    return `<article class="cart-line"><img src="${photo(product.image, 220)}" alt=""><div><h3>${product.name}</h3><p>${product.type}</p><select class="cart-size" data-size="${item.id}" aria-label="Talle de ${product.name}"><option value="" ${!item.size ? "selected" : ""}>Selecciona el talle</option>${sizes.map(size => `<option value="${size}" ${item.size === size ? "selected" : ""}>${size}</option>`).join("")}</select><div class="quantity-control"><button type="button" data-qty="${item.id}" data-change="-1" aria-label="Quitar una unidad">−</button><span>${item.qty}</span><button type="button" data-qty="${item.id}" data-change="1" aria-label="Agregar una unidad">＋</button></div><button type="button" class="remove-item" data-remove="${item.id}">Quitar</button></div><span class="cart-line-price">${money(product.price * item.qty)}</span></article>`;
  }).join("");
  saveCart();
};
refreshCart();

let toastTimer;
const toast = message => {
  const el = document.querySelector(".toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("show"), 1900);
};
const productFor = id => products.find(product => product.id === id);
document.addEventListener("click", event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const add = target.closest("[data-add]");
  if (add) {
    const product = productFor(add.dataset.add);
    if (!product) return;
    const item = cart.find(entry => entry.id === product.id);
    if (item) item.qty += 1;
    else cart.push({ id: product.id, qty: 1, size: "" });
    refreshCart();
    setDrawer(true);
    toast("Prenda agregada a tu pedido");
    return;
  }
  const quantity = target.closest("[data-qty]");
  if (quantity) {
    const item = cart.find(entry => entry.id === quantity.dataset.qty);
    if (!item) return;
    item.qty += Number(quantity.dataset.change);
    if (item.qty <= 0) cart = cart.filter(entry => entry.id !== item.id);
    refreshCart();
    return;
  }
  const remove = target.closest("[data-remove]");
  if (remove) {
    cart = cart.filter(item => item.id !== remove.dataset.remove);
    refreshCart();
  }
});
document.addEventListener("change", event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const sizeSelect = target.closest("[data-size]");
  if (!sizeSelect) return;
  const item = cart.find(entry => entry.id === sizeSelect.dataset.size);
  if (item) { item.size = sizeSelect.value; saveCart(); }
});

document.querySelector(".cart-trigger")?.addEventListener("click", () => setDrawer(true));
document.querySelector(".drawer-close")?.addEventListener("click", () => setDrawer(false));
document.querySelector("#drawer-backdrop")?.addEventListener("click", () => setDrawer(false));
document.querySelector(".close-cart-link")?.addEventListener("click", () => setDrawer(false));
document.querySelector("#checkout-button")?.addEventListener("click", () => {
  if (!cart.length) return;
  const lines = cart.map(item => {
    const product = productFor(item.id);
    return `• ${item.qty} × ${product.name} — talle ${item.size || "a coordinar"} (${money(product.price * item.qty)})`;
  });
  const subtotal = cart.reduce((sum, item) => sum + productFor(item.id).price * item.qty, 0);
  const message = `¡Hola! Quiero consultar por este pedido de Cami Clothing:\n${lines.join("\n")}\n\nSubtotal estimado: ${money(subtotal)}\n\nIdea para personalizar (si corresponde): [completar]\nQuisiera coordinar disponibilidad, pago y entrega.`;
  const recipient = WHATSAPP_NUMBER ? `${WHATSAPP_NUMBER}?` : "?";
  window.open(`https://wa.me/${recipient}text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

const menuToggle = document.querySelector(".menu-toggle");
const closeMenu = () => {
  document.body.classList.remove("mobile-nav-open");
  document.body.classList.toggle("no-scroll", document.body.classList.contains("drawer-open"));
  if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
};
menuToggle?.addEventListener("click", () => {
  const open = !document.body.classList.contains("mobile-nav-open");
  document.body.classList.toggle("mobile-nav-open", open);
  document.body.classList.toggle("no-scroll", open || document.body.classList.contains("drawer-open"));
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelector(".mobile-close")?.addEventListener("click", closeMenu);
document.querySelector(".mobile-nav-backdrop")?.addEventListener("click", closeMenu);
document.querySelectorAll(".mobile-nav a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { setDrawer(false); closeMenu(); }
});