const CATALOG_VERSION = "2026-11-27-v2";

const initialProducts = [
  {
    id: 1,
    sku: "TDS-TAC-001",
    name: "Tacos al Pastor",
    category: "tacos",
    price: 25,
    stock: 30,
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=800&q=80",
    desc: "Carne adobada al trompo con piña asada, cilantro y cebolla."
  },
  {
    id: 2,
    sku: "TDS-TAC-002",
    name: "Tacos de Suadero",
    category: "tacos",
    price: 24,
    stock: 25,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    desc: "Suadero confitado al estilo tradicional con limón y salsa verde."
  },
  {
    id: 3,
    sku: "TDS-TAC-003",
    name: "Tacos de Pollo Asado",
    category: "tacos",
    price: 22,
    stock: 25,
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=800&q=80",
    desc: "Pechuga de pollo a la parrilla con pico de gallo y guacamole."
  },
  {
    id: 4,
    sku: "TDS-TAC-004",
    name: "Tacos de Bistec",
    category: "tacos",
    price: 26,
    stock: 20,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
    desc: "Corte de res asado al carbón en tortilla de maíz recién hecha."
  },
  {
    id: 5,
    sku: "TDS-TAC-005",
    name: "Tacos de Chorizo",
    category: "tacos",
    price: 23,
    stock: 20,
    image: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=800&q=80",
    desc: "Longaniza artesanal dorada a la plancha con cilantro y cebolla."
  },
  {
    id: 6,
    sku: "TDS-TAC-006",
    name: "Tacos de Cabeza",
    category: "tacos",
    price: 26,
    stock: 15,
    image: "https://images.unsplash.com/photo-1584208632735-5a0c35e6774c?auto=format&fit=crop&w=800&q=80",
    desc: "Carne suave cocinada lentamente con salsa roja de árbol."
  },
  {
    id: 7,
    sku: "TDS-ESP-007",
    name: "Gringa de Asada",
    category: "especiales",
    price: 55,
    stock: 18,
    image: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=800&q=80",
    desc: "Tortilla de harina dorada a la plancha con queso fundido y carne asada."
  },
  {
    id: 8,
    sku: "TDS-ESP-008",
    name: "Quesadilla Volcán",
    category: "especiales",
    price: 60,
    stock: 15,
    image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=800&q=80",
    desc: "Costra crujiente de queso dorado con carne marinada y salsa de la casa."
  },
  {
    id: 9,
    sku: "TDS-ESP-009",
    name: "Gringa de Pastor",
    category: "especiales",
    price: 52,
    stock: 18,
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=1000&q=80",
    desc: "Doble tortilla de harina con queso fundido, piña y pastor."
  },
  {
    id: 10,
    sku: "TDS-ESP-010",
    name: "Orden Quesadillas (3 pzas)",
    category: "especiales",
    price: 68,
    stock: 12,
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=900&q=80",
    desc: "Tres quesadillas de maíz con queso Oaxaca y salsa molcajeteada."
  },
  {
    id: 11,
    sku: "TDS-ESP-011",
    name: "Alambre de Arrachera",
    category: "especiales",
    price: 95,
    stock: 10,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    desc: "Arrachera con pimiento, cebolla, tocino y queso gratinado con tortillas."
  },
  {
    id: 12,
    sku: "TDS-BEB-012",
    name: "Agua de Jamaica (1L)",
    category: "bebidas",
    price: 35,
    stock: 25,
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
    desc: "Infusión natural de flor de jamaica mexicana servida bien fría."
  },
  {
    id: 13,
    sku: "TDS-BEB-013",
    name: "Agua de Horchata (1L)",
    category: "bebidas",
    price: 35,
    stock: 25,
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80",
    desc: "Preparada con arroz natural, canela y vainilla."
  },
  {
    id: 14,
    sku: "TDS-BEB-014",
    name: "Agua de Pepino con Limón",
    category: "bebidas",
    price: 32,
    stock: 20,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    desc: "Refrescante agua natural de pepino, limón recién exprimido y chía."
  },
  {
    id: 15,
    sku: "TDS-BEB-015",
    name: "Refresco de Vidrio 355ml",
    category: "bebidas",
    price: 25,
    stock: 40,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    desc: "Presentación clásica en botella de vidrio bien fría."
  }
];

const legalSections = {
  siete_apartados: {
    title: "Marco Legal y Transparencia — Los 7 Apartados (México)",
    content: `
      <p>En cumplimiento con la <strong>LFPC</strong>, la <strong>LFPDPPP</strong> y la norma <strong>NMX-COE-001-SCFI-2018</strong>, Taquería Don Sebas presenta sus siete apartados de transparencia:</p>
      <ul>
        <li><strong>1. Proveedor y transparencia:</strong> Identidad comercial, RFC ficticio académico, domicilio y contacto.</li>
        <li><strong>2. Términos, precios y facturación:</strong> Precios totales en MXN con IVA (16%) incluido y proceso de facturación.</li>
        <li><strong>3. Garantías y devoluciones:</strong> Reposición o reembolso ante errores, faltantes o cancelaciones válidas.</li>
        <li><strong>4. Promociones y ofertas:</strong> Condiciones, vigencia y disponibilidad de combos.</li>
        <li><strong>5. Atención y reclamaciones:</strong> Canales de contacto y registro de solicitudes.</li>
        <li><strong>6. Privacidad y datos personales:</strong> Tratamiento de datos de entrega y derechos ARCO.</li>
        <li><strong>7. Propiedad intelectual y seguridad:</strong> Protección de marca, fotografías y simulación segura de pagos.</li>
      </ul>
    `
  },
  proveedor: { title: "1. Proveedor y Transparencia", content: `<p><strong>Nombre Comercial:</strong> Taquería Don Sebas (Proyecto Académico — ¡El auténtico sabor de México!)</p><p><strong>RFC Ficticio:</strong> TDS260101MX9</p><p><strong>Domicilio:</strong> Av. Guerrero #450, Zona Centro, Nuevo Laredo, Tamaulipas, México.</p>` },
  terminos: { title: "2. Términos, Precios y Facturación", content: `<p>Todos los precios están expresados en <strong>Pesos Mexicanos (MXN)</strong> e incluyen el <strong>16% de IVA</strong>. Los comprobantes de esta demostración son simulados para fines académicos.</p>` },
  garantias: { title: "3. Garantías y Devoluciones", content: `<p>Puedes solicitar devolución, reposición o cancelación desde la sección de <strong>Seguimiento de Pedido</strong> si tu orden llega incompleta, equivocada o antes de iniciar su preparación.</p>` },
  promociones: { title: "4. Promociones y Ofertas", content: `<p>Las promociones aplican según disponibilidad de inventario y no son acumulables salvo indicación expresa.</p>` },
  atencion: { title: "5. Atención y Reclamaciones", content: `<p>Canal de atención: <strong>atencion@donsebas.mx</strong> | Teléfono demo: <strong>(867) 555-0192</strong>. Nunca compartas contraseñas ni datos bancarios reales.</p>` },
  privacidad: { title: "6. Privacidad y Datos Personales", content: `<p>Los datos capturados en este prototipo son únicamente para simular el flujo de compra y entrega. Puedes solicitar su eliminación o corrección en cualquier momento.</p>` },
  propiedad: { title: "7. Propiedad Intelectual y Seguridad", content: `<p>Marca académica Taquería Don Sebas. La simulación de pago no captura ni almacena tarjetas reales ni CVV.</p>` },
  favoritos: { title: "Favoritos de la Casa", content: `<p>Los favoritos de nuestros clientes: <strong>Tacos al Pastor</strong>, <strong>Gringa de Asada</strong> y <strong>Quesadilla Volcán</strong>.</p>` },
  envios: { title: "Envíos y Tiempos de Entrega", content: `<p>Entrega local estimada de 25 a 40 minutos dentro de la zona de cobertura.</p>` },
  porciones: { title: "Guía de Porciones y Salsas", content: `<p>Tacos en tortilla de maíz recién hecha; gringas y volcanes con queso fundido y salsas verde, roja y guacamole.</p>` },
  contacto: { title: "Contacto y Sucursal", content: `<p>Av. Guerrero #450, Zona Centro, Nuevo Laredo, Tamaulipas — Tel. (867) 555-0192.</p>` },
  nosotros: { title: "Sobre Don Sebas", content: `<p>Proyecto de tienda virtual B2C para Taquería Don Sebas: ¡El auténtico sabor de México!</p>` },
  eventos: { title: "Taquizas y Eventos", content: `<p>Servicio de taquiza para reuniones y eventos locales bajo cotización.</p>` },
  admin: { title: "Acceso Admin", content: `<p>Inicia sesión con la cuenta de administrador (<strong>admin@donsebas.mx</strong> / <strong>admin123</strong>) para abrir el Panel Administrativo.</p>` }
};

// Sincronizar versión del catálogo para reflejar nuevas imágenes automáticamente
const savedCatalogVersion = localStorage.getItem("donSebasCatalogVersion");
let products = JSON.parse(localStorage.getItem("donSebasProducts")) || initialProducts;

if (savedCatalogVersion !== CATALOG_VERSION) {
  products = initialProducts.map(fresh => {
    const existing = products.find(old => old.id === fresh.id);
    return existing ? { ...fresh, stock: existing.stock } : fresh;
  });
  localStorage.setItem("donSebasCatalogVersion", CATALOG_VERSION);
  localStorage.setItem("donSebasProducts", JSON.stringify(products));
}

let cart = JSON.parse(localStorage.getItem("donSebasCart")) || [];
let orders = JSON.parse(localStorage.getItem("donSebasOrders")) || [];
let auditLogs = JSON.parse(localStorage.getItem("donSebasAuditLogs")) || [
  "Sistema inicializado con catálogo de 15 productos de Taquería Don Sebas."
];

let currentCategory = "todos";
let currentSearch = "";

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTax = document.getElementById("cart-tax");
const cartTotal = document.getElementById("cart-total");

function saveAllState() {
  localStorage.setItem("donSebasProducts", JSON.stringify(products));
  localStorage.setItem("donSebasCart", JSON.stringify(cart));
  localStorage.setItem("donSebasOrders", JSON.stringify(orders));
  localStorage.setItem("donSebasAuditLogs", JSON.stringify(auditLogs));
}

function addAuditLog(message) {
  const stamp = new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
  auditLogs.unshift(`[${stamp}] ${message}`);
  if (auditLogs.length > 40) auditLogs.pop();
  saveAllState();
  renderAdminPanel();
}

// Renderizar catálogo con filtro y búsqueda
function renderProducts() {
  productGrid.innerHTML = "";
  const term = currentSearch.trim().toLowerCase();

  const filtered = products.filter(p => {
    const matchesCategory = currentCategory === "todos" || p.category === currentCategory;
    const matchesSearch = !term ||
      p.name.toLowerCase().includes(term) ||
      p.sku.toLowerCase().includes(term) ||
      p.desc.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p class="muted-note">No se encontraron productos que coincidan con tu búsqueda.</p>`;
    return;
  }

  filtered.forEach(product => {
    const outOfStock = product.stock <= 0;
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-box" onclick="openProductDetail(${product.id})">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-meta-row">
          <span>${product.sku}</span>
          <span>${outOfStock ? "AGOTADO" : `Stock: ${product.stock}`}</span>
        </div>
        <h3 onclick="openProductDetail(${product.id})">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-bottom">
          <span class="price">$${product.price.toFixed(0)} MXN</span>
          <div class="card-actions">
            <button class="detail-btn" onclick="openProductDetail(${product.id})">Ver</button>
            <button class="add-btn" ${outOfStock ? "disabled" : ""} onclick="addToCart(${product.id})">
              ${outOfStock ? "SIN STOCK" : "AGREGAR"}
            </button>
          </div>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// Detalle de producto
const detailModal = document.getElementById("detail-modal");
const detailModalContent = document.getElementById("detail-modal-content");

function openProductDetail(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  detailModalContent.innerHTML = `
    <img src="${p.image}" alt="${p.name}" class="detail-img">
    <div class="product-meta-row">
      <span>SKU: ${p.sku}</span>
      <span>Categoría: ${p.category.toUpperCase()}</span>
      <span>Disponibles: ${p.stock}</span>
    </div>
    <h3>${p.name}</h3>
    <p class="product-desc">${p.desc}</p>
    <div class="product-bottom">
      <span class="price">$${p.price.toFixed(2)} MXN (IVA incluido)</span>
      <button class="add-btn" ${p.stock <= 0 ? "disabled" : ""} onclick="addToCart(${p.id}); detailModal.classList.remove('open');">
        ${p.stock <= 0 ? "SIN STOCK" : "AGREGAR AL CARRITO"}
      </button>
    </div>
  `;
  detailModal.classList.add("open");
}

document.getElementById("close-detail-modal").addEventListener("click", () => {
  detailModal.classList.remove("open");
});

searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderProducts();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

function filterFromFooter(category) {
  filterBtns.forEach(b => b.classList.remove("active"));
  const targetBtn = document.querySelector(`.filter-btn[data-category="${category}"]`);
  if (targetBtn) targetBtn.classList.add("active");
  currentCategory = category;
  renderProducts();
}

// Carrito con control de inventario disponible
function addToCart(id) {
  const item = products.find(p => p.id === id);
  if (!item || item.stock <= 0) {
    alert("Producto sin existencia disponible.");
    return;
  }

  const existing = cart.find(c => c.id === id);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + 1 > item.stock) {
    alert(`Solo hay ${item.stock} unidades disponibles de ${item.name}.`);
    return;
  }

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, sku: item.sku, name: item.name, price: item.price, qty: 1 });
  }
  saveAllState();
  updateCart();
}

function changeQty(id, delta) {
  const product = products.find(p => p.id === id);
  const index = cart.findIndex(c => c.id === id);
  if (index === -1) return;

  const nextQty = cart[index].qty + delta;
  if (delta > 0 && product && nextQty > product.stock) {
    alert(`No puedes exceder el stock disponible (${product.stock} unidades).`);
    return;
  }

  cart[index].qty = nextQty;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveAllState();
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Tu carrito está vacío. ¡Agrega unos tacos!</p>`;
  } else {
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size: 0.85rem; color: #ffb703;">$${(item.price * item.qty).toFixed(2)} MXN</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const subtotal = total / 1.16;
  const tax = total - subtotal;

  cartSubtotal.textContent = `$${subtotal.toFixed(2)} MXN`;
  cartTax.textContent = `$${tax.toFixed(2)} MXN`;
  cartTotal.textContent = `$${total.toFixed(2)} MXN`;
}

document.getElementById("open-cart-btn").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
});

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("close-cart-btn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Checkout con descuento de inventario y generación de folio
const checkoutModal = document.getElementById("checkout-modal");

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Agrega al menos un producto antes de finalizar tu pedido.");
    return;
  }
  closeCart();
  checkoutModal.classList.add("open");
});

document.getElementById("close-checkout-modal").addEventListener("click", () => {
  checkoutModal.classList.remove("open");
});

document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();

  for (const item of cart) {
    const prod = products.find(p => p.id === item.id);
    if (!prod || prod.stock < item.qty) {
      alert(`Inventario insuficiente para ${item.name}. Disponible: ${prod ? prod.stock : 0}.`);
      return;
    }
  }

  cart.forEach(item => {
    const prod = products.find(p => p.id === item.id);
    if (prod) {
      prod.stock -= item.qty;
    }
  });

  const name = document.getElementById("customer-name").value.trim();
  const address = document.getElementById("customer-address").value.trim();
  const payment = document.getElementById("payment-method").value;
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const folio = "DS-" + Math.floor(1000 + Math.random() * 9000);

  const newOrder = {
    folio,
    customer: name,
    address,
    payment,
    total,
    status: "Pagado (Simulado)",
    items: [...cart],
    returnRequest: null,
    createdAt: new Date().toLocaleString("es-MX")
  };

  orders.unshift(newOrder);
  cart = [];
  saveAllState();
  updateCart();
  renderProducts();
  renderOrdersList();
  renderAdminPanel();
  addAuditLog(`Pedido ${folio} creado por ${name} por $${total.toFixed(2)} MXN e inventario descontado.`);

  checkoutModal.classList.remove("open");
  e.target.reset();
  alert(`¡Pedido confirmado! Tu folio de seguimiento es: ${folio}`);
});

// Seguimiento de pedidos y devoluciones/garantías
const trackingResult = document.getElementById("tracking-result");
const returnModal = document.getElementById("return-modal");

function renderOrdersList(filterFolio = "") {
  const cleanFolio = filterFolio.trim().toUpperCase();
  const list = cleanFolio
    ? orders.filter(o => o.folio.toUpperCase().includes(cleanFolio))
    : orders;

  if (list.length === 0) {
    trackingResult.innerHTML = `<p class="muted-note">No se encontraron pedidos con ese folio. Realiza un pedido de prueba en el menú.</p>`;
    return;
  }

  trackingResult.innerHTML = list.map(order => `
    <div class="order-card-item">
      <div>
        <strong>Folio: ${order.folio}</strong> — <span class="status-badge">${order.status}</span>
        <div class="muted-note">Cliente: ${order.customer} | Total: $${order.total.toFixed(2)} MXN | ${order.createdAt}</div>
        ${order.returnRequest
          ? `<div style="color:#ffb703;font-size:0.85rem;margin-top:0.25rem;">Solicitud (${order.returnRequest.folio}): ${order.returnRequest.reason} — Estado: ${order.returnRequest.status}</div>`
          : ""}
      </div>
      <div>
        ${!order.returnRequest && order.status !== "Cancelado"
          ? `<button class="detail-btn" onclick="openReturnModal('${order.folio}')">Solicitar Devolución / Garantía</button>`
          : ""}
      </div>
    </div>
  `).join("");
}

document.getElementById("track-order-btn").addEventListener("click", () => {
  const folioVal = document.getElementById("tracking-folio-input").value;
  renderOrdersList(folioVal);
});

function openReturnModal(folio) {
  document.getElementById("return-folio").value = folio;
  returnModal.classList.add("open");
}

document.getElementById("close-return-modal").addEventListener("click", () => {
  returnModal.classList.remove("open");
});

document.getElementById("return-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const folio = document.getElementById("return-folio").value;
  const reason = document.getElementById("return-reason").value;
  const notes = document.getElementById("return-notes").value.trim();

  const order = orders.find(o => o.folio === folio);
  if (order) {
    const retFolio = "DEV-" + Math.floor(100 + Math.random() * 900);
    order.returnRequest = {
      folio: retFolio,
      reason,
      notes,
      status: "En revisión"
    };
    saveAllState();
    renderOrdersList(document.getElementById("tracking-folio-input").value);
    renderAdminPanel();
    addAuditLog(`Solicitud ${retFolio} registrada para el pedido ${folio} (${reason}).`);
  }

  returnModal.classList.remove("open");
  e.target.reset();
  alert("Tu solicitud de devolución/garantía fue registrada.");
});

// Panel Administrativo (restringido a rol admin)
const adminPanel = document.getElementById("admin-panel");
const openAdminBtn = document.getElementById("open-admin-btn");

function renderAdminPanel() {
  if (!currentUser || currentUser.role !== "admin") {
    adminPanel.style.display = "none";
    openAdminBtn.style.display = "none";
    return;
  }

  openAdminBtn.style.display = "inline-block";

  const totalSales = orders.reduce((acc, o) => acc + o.total, 0);
  const lowStockCount = products.filter(p => p.stock <= 10).length;

  document.getElementById("admin-stats").innerHTML = `
    <div class="stat-card"><span>Pedidos Registrados</span><strong>${orders.length}</strong></div>
    <div class="stat-card"><span>Ventas Simuladas</span><strong>$${totalSales.toFixed(2)} MXN</strong></div>
    <div class="stat-card"><span>Productos Bajo Stock (≤10)</span><strong>${lowStockCount}</strong></div>
  `;

  document.getElementById("admin-inventory-body").innerHTML = products.map(p => `
    <tr>
      <td>${p.sku}</td>
      <td>${p.name}</td>
      <td>$${p.price} MXN</td>
      <td><strong>${p.stock}</strong></td>
      <td>
        <button class="qty-btn" onclick="adjustStock(${p.id}, -5)">-5</button>
        <button class="qty-btn" onclick="adjustStock(${p.id}, 5)">+5</button>
      </td>
    </tr>
  `).join("");

  document.getElementById("admin-orders-body").innerHTML = orders.length === 0
    ? `<tr><td colspan="5">Aún no hay pedidos.</td></tr>`
    : orders.map(o => `
      <tr>
        <td>${o.folio}</td>
        <td>${o.customer}</td>
        <td>$${o.total.toFixed(2)} MXN</td>
        <td>${o.status}</td>
        <td>
          <select onchange="changeOrderStatus('${o.folio}', this.value)">
            <option ${o.status === "Pagado (Simulado)" ? "selected" : ""}>Pagado (Simulado)</option>
            <option ${o.status === "Preparando" ? "selected" : ""}>Preparando</option>
            <option ${o.status === "En camino" ? "selected" : ""}>En camino</option>
            <option ${o.status === "Entregado" ? "selected" : ""}>Entregado</option>
            <option ${o.status === "Cancelado" ? "selected" : ""}>Cancelado</option>
          </select>
        </td>
      </tr>
    `).join("");

  document.getElementById("admin-audit-list").innerHTML = auditLogs.map(log => `<li>${log}</li>`).join("");
}

function adjustStock(id, delta) {
  if (!currentUser || currentUser.role !== "admin") return;
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  prod.stock = Math.max(0, prod.stock + delta);
  saveAllState();
  renderProducts();
  addAuditLog(`Admin ajustó stock de ${prod.name} (${delta > 0 ? "+" + delta : delta}) → Nuevo stock: ${prod.stock}.`);
}

function changeOrderStatus(folio, newStatus) {
  if (!currentUser || currentUser.role !== "admin") return;
  const order = orders.find(o => o.folio === folio);
  if (!order) return;
  order.status = newStatus;
  saveAllState();
  renderOrdersList(document.getElementById("tracking-folio-input").value);
  addAuditLog(`Admin cambió estado del pedido ${folio} a "${newStatus}".`);
}

openAdminBtn.addEventListener("click", () => {
  if (!currentUser || currentUser.role !== "admin") return;
  adminPanel.style.display = "block";
  adminPanel.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("close-admin-btn").addEventListener("click", () => {
  adminPanel.style.display = "none";
});

// Modal Informativo / Legal
const infoModal = document.getElementById("info-modal");
const infoModalTitle = document.getElementById("info-modal-title");
const infoModalBody = document.getElementById("info-modal-body");

function openInfoModal(sectionKey) {
  const section = legalSections[sectionKey];
  if (!section) return;
  infoModalTitle.textContent = section.title;
  infoModalBody.innerHTML = section.content;
  infoModal.classList.add("open");
}

document.getElementById("close-info-modal").addEventListener("click", () => {
  infoModal.classList.remove("open");
});

// Sistema de Inicio de Sesión y Registro
let usersDB = JSON.parse(localStorage.getItem("donSebasUsers")) || [
  {
    name: "Administrador Don Sebas",
    email: "admin@donsebas.mx",
    phone: "8675550192",
    password: "admin123",
    role: "admin"
  }
];

let currentUser = JSON.parse(localStorage.getItem("donSebasSession")) || null;

const authModal = document.getElementById("auth-modal");
const openAuthBtn = document.getElementById("open-auth-btn");
const closeAuthModal = document.getElementById("close-auth-modal");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

function switchAuthTab(tab) {
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");

  if (tab === "login") {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    loginForm.style.display = "flex";
    registerForm.style.display = "none";
  } else {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    registerForm.style.display = "flex";
    loginForm.style.display = "none";
  }
}

function updateAuthUI() {
  if (currentUser) {
    const firstName = currentUser.name.split(" ")[0];
    openAuthBtn.innerHTML = `🌮 Hola, ${firstName} (Salir)`;
    openAuthBtn.classList.add("logged-in");

    const customerInput = document.getElementById("customer-name");
    if (customerInput) customerInput.value = currentUser.name;
  } else {
    openAuthBtn.innerHTML = `👤 Iniciar Sesión`;
    openAuthBtn.classList.remove("logged-in");
  }
  renderAdminPanel();
}

openAuthBtn.addEventListener("click", () => {
  if (currentUser) {
    const confirmLogout = confirm(`¿Deseas cerrar la sesión de ${currentUser.name}?`);
    if (confirmLogout) {
      currentUser = null;
      localStorage.removeItem("donSebasSession");
      updateAuthUI();
    }
  } else {
    authModal.classList.add("open");
  }
});

closeAuthModal.addEventListener("click", () => {
  authModal.classList.remove("open");
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  const foundUser = usersDB.find(u => u.email === email && u.password === password);

  if (foundUser) {
    currentUser = foundUser;
    localStorage.setItem("donSebasSession", JSON.stringify(currentUser));
    updateAuthUI();
    authModal.classList.remove("open");
    loginForm.reset();

    if (foundUser.role === "admin") {
      adminPanel.style.display = "block";
      alert("¡Bienvenido Administrador! Panel administrativo habilitado.");
    } else {
      alert(`¡Bienvenido de nuevo a Taquería Don Sebas, ${foundUser.name}!`);
    }
  } else {
    alert("Correo o contraseña incorrectos.");
  }
});

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const phone = document.getElementById("reg-phone").value.trim();
  const password = document.getElementById("reg-password").value;

  if (usersDB.some(u => u.email === email)) {
    alert("Este correo ya está registrado. Por favor inicia sesión.");
    switchAuthTab("login");
    return;
  }

  const newUser = { name, email, phone, password, role: "cliente" };
  usersDB.push(newUser);
  localStorage.setItem("donSebasUsers", JSON.stringify(usersDB));

  currentUser = newUser;
  localStorage.setItem("donSebasSession", JSON.stringify(currentUser));
  updateAuthUI();
  authModal.classList.remove("open");
  registerForm.reset();
  alert(`¡Cuenta creada con éxito! Bienvenido, ${name}.`);
});

// Gestión de Cookies
const cookieBanner = document.getElementById("cookie-banner");
const cookieSettings = document.getElementById("cookie-settings");

function initCookies() {
  const savedConsent = localStorage.getItem("donSebasCookieConsent");
  if (!savedConsent) {
    cookieBanner.classList.add("show");
  }
}

function showCookieBanner() {
  cookieBanner.classList.add("show");
}

function saveCookiePreferences(analytics, marketing) {
  const preferences = {
    essential: true,
    analytics: analytics,
    marketing: marketing,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem("donSebasCookieConsent", JSON.stringify(preferences));
  document.cookie = `donSebas_consent=true; max-age=${60 * 60 * 24 * 180}; path=/; SameSite=Lax`;
  cookieBanner.classList.remove("show");
}

document.getElementById("toggle-cookie-settings").addEventListener("click", () => {
  const isHidden = cookieSettings.style.display === "none";
  cookieSettings.style.display = isHidden ? "flex" : "none";
});

document.getElementById("accept-cookies-btn").addEventListener("click", () => {
  const analytics = document.getElementById("cookie-analytics").checked;
  const marketing = document.getElementById("cookie-marketing").checked;
  saveCookiePreferences(analytics, marketing);
});

document.getElementById("reject-cookies-btn").addEventListener("click", () => {
  saveCookiePreferences(false, false);
});

// Inicializar aplicación
renderProducts();
renderOrdersList();
updateCart();
updateAuthUI();
initCookies();