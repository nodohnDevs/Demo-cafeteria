/* =========================================================
   NODO Coffee — Catálogo interactivo y navegación
   ========================================================= */

const CURRENCY = "L.";

const resolveMenuImg = (path) =>
  path.startsWith("img/") || path.startsWith("http") ? path : `img/menu/${path}`;

/* ---------- Categorías del menú ---------- */
const CATS = [
  { id: "calientes", name: "Bebidas Calientes", desc: "Espresso, bebidas con leche texturizada, matcha, chai y métodos filtrados." },
  { id: "frias", name: "Bebidas Frías", desc: "Cafés sobre hielo, frappés, smoothies de fruta natural y limonadas." },
  { id: "salados", name: "Salados y Brunch", desc: "Sándwiches en pan artesanal con chips y opciones recién preparadas." },
  { id: "postres", name: "Repostería y Postres", desc: "Waffles, galletas horneadas en casa y postres del día." },
  { id: "extras", name: "Extras", desc: "Personaliza tu bebida con leches vegetales, jarabes y toppings." },
];

/* ---------- Opciones de leche ---------- */
const MILKS = [
  { name: "Leche entera (incluida)", delta: 0 },
  { name: "Leche deslactosada", delta: 39 },
  { name: "Leche de almendra", delta: 69 },
  { name: "Leche de avena", delta: 79 },
];

const SIZE_8_12 = (p8, p12) => [
  { label: "8 oz", price: p8, scale: 0 },
  { label: "12 oz", price: p12, scale: 1 },
];

/* ---------- Catálogo curado de NODO Coffee (40 productos) ---------- */
const PRODUCTS = [
  // ==================== BEBIDAS CALIENTES ====================
  {
    id: "espresso",
    cat: "calientes",
    name: "Espresso",
    price: 69,
    icon: "espresso",
    optionsTitle: "Tamaño",
    options: [
      { label: "Sencillo", price: 69, scale: 0 },
      { label: "Doble", price: 79, scale: 1 },
    ],
    img: "img/menu/espresso.jpg",
    temp: "Caliente",
    desc: "Cuerpo intenso, crema avellanada y notas a cacao oscuro.",
    ingr: ["100% Arábica de altura"]
  },
  {
    id: "macchiato",
    cat: "calientes",
    name: "Macchiato",
    price: 79,
    milk: true,
    icon: "espresso",
    unitLabel: "Taza 4 oz",
    img: "img/menu/macchiato.jpg",
    temp: "Caliente",
    desc: "Shot de espresso suavizado con un toque de espuma sedosa.",
    ingr: ["Espresso", "Espuma de leche"]
  },
  {
    id: "cortado",
    cat: "calientes",
    name: "Cortado",
    price: 99,
    milk: true,
    icon: "espresso",
    unitLabel: "Vaso 6 oz",
    img: "img/menu/cortadito.jpg",
    temp: "Caliente",
    desc: "Partes iguales de espresso y leche tibia para un sabor equilibrado.",
    ingr: ["Espresso doble", "Leche vaporizada"]
  },
  {
    id: "americano",
    cat: "calientes",
    name: "Americano",
    price: 79,
    icon: "cup",
    optionsTitle: "Tamaño",
    options: SIZE_8_12(79, 89),
    img: "img/menu/americano.jpg",
    temp: "Caliente",
    desc: "Espresso diluido en agua filtrada caliente; perfil limpio y aromático.",
    ingr: ["Espresso", "Agua filtrada"]
  },
  {
    id: "cappuccino",
    cat: "calientes",
    name: "Cappuccino",
    price: 99,
    milk: true,
    badge: "Clásico",
    icon: "cup",
    optionsTitle: "Tamaño",
    options: SIZE_8_12(99, 109),
    img: "img/menu/capuccino.jpg",
    temp: "Caliente",
    desc: "Espresso con leche vaporizada y espuma densa de textura cremosa.",
    ingr: ["Espresso", "Leche vaporizada", "Microespuma"]
  },
  {
    id: "latte",
    cat: "calientes",
    name: "Latte",
    price: 99,
    milk: true,
    icon: "cup",
    optionsTitle: "Tamaño",
    options: SIZE_8_12(99, 109),
    img: "img/menu/latte.jpg",
    temp: "Caliente",
    desc: "Espresso suave integrado con leche sedosa y capa ligera de espuma.",
    ingr: ["Espresso", "Leche texturizada"]
  },
  {
    id: "mocha",
    cat: "calientes",
    name: "Mocha",
    price: 139,
    milk: true,
    badge: "Favorito",
    icon: "cup",
    optionsTitle: "Tamaño",
    options: SIZE_8_12(139, 149),
    img: "img/menu/mocha.jpg",
    temp: "Caliente",
    desc: "Espresso con cacao semiamargo y leche vaporizada.",
    ingr: ["Espresso", "Cacao semiamargo", "Leche vaporizada"]
  },
  {
    id: "chocolate-caliente",
    cat: "calientes",
    name: "Chocolate caliente",
    price: 119,
    milk: true,
    icon: "cup",
    optionsTitle: "Tamaño",
    options: SIZE_8_12(119, 129),
    img: "img/menu/hot-chocolate.jpg",
    temp: "Caliente",
    desc: "Cacao cremoso fundido en leche caliente con notas tostadas.",
    ingr: ["Chocolate de mesa", "Leche vaporizada"]
  },
  {
    id: "chai-latte",
    cat: "calientes",
    name: "Chai Latte",
    price: 129,
    milk: true,
    icon: "cup",
    optionsTitle: "Tamaño",
    options: SIZE_8_12(129, 139),
    img: "img/menu/chai-latte.jpg",
    temp: "Caliente",
    desc: "Té negro especiado con canela, cardamomo y jengibre en leche tibia.",
    ingr: ["Té chai especiado", "Canela", "Leche vaporizada"]
  },
  {
    id: "matcha-latte",
    cat: "calientes",
    name: "Matcha Latte",
    price: 159,
    milk: true,
    badge: "Especialidad",
    badgeTone: "olive",
    icon: "matcha",
    optionsTitle: "Tamaño",
    options: SIZE_8_12(159, 169),
    img: "img/menu/matcha.jpg",
    temp: "Caliente",
    desc: "Té verde matcha batido a mano con leche texturizada.",
    ingr: ["Matcha grado ceremonial", "Leche vaporizada"]
  },
  {
    id: "metodo-v60",
    cat: "calientes",
    name: "Método V60",
    price: 119,
    badge: "Origen",
    badgeTone: "olive",
    icon: "v60",
    unitLabel: "Filtrado 10 oz",
    img: "img/menu/metodov60.jpg",
    temp: "Caliente",
    desc: "Filtrado manual por goteo que resalta acidez dulce y notas florales.",
    ingr: ["Café de origen", "Extracción en V60"]
  },
  {
    id: "infusiones-tes",
    cat: "calientes",
    name: "Infusiones y Tés",
    price: 69,
    icon: "tea",
    unitLabel: "Taza 10 oz",
    img: "img/menu/variedad-tes.jpg",
    temp: "Caliente",
    desc: "Selección en hebras: té verde, negro, manzanilla o frutos rojos.",
    ingr: ["Té en hebras", "Infusión natural"]
  },

  // ==================== BEBIDAS FRÍAS ====================
  {
    id: "cafe-frio",
    cat: "frias",
    name: "Café frío",
    price: 119,
    icon: "iced",
    unitLabel: "Vaso 12 oz",
    img: "img/menu/iced-coffe.jpg",
    temp: "Frío",
    desc: "Extracción en frío de cuerpo ligero y final refrescante.",
    ingr: ["Café de especialidad", "Hielo"]
  },
  {
    id: "latte-frio",
    cat: "frias",
    name: "Latte frío",
    price: 129,
    milk: true,
    icon: "iced",
    unitLabel: "Vaso 12 oz",
    img: "img/menu/iced-latte.jpg",
    temp: "Frío",
    desc: "Doble espresso vertido sobre leche fría y hielo cristalino.",
    ingr: ["Espresso", "Leche fría", "Hielo"]
  },
  {
    id: "caramel-latte-frio",
    cat: "frias",
    name: "Caramel Latte frío",
    price: 159,
    milk: true,
    badge: "Popular",
    icon: "iced",
    unitLabel: "Vaso 12 oz",
    img: "img/menu/iced-caramel-latte.jpg",
    temp: "Frío",
    desc: "Espresso sobre hielo con leche fría y jarabe de caramelo tostado.",
    ingr: ["Espresso", "Leche fría", "Caramelo", "Hielo"]
  },
  {
    id: "mocha-frio",
    cat: "frias",
    name: "Mocha frío",
    price: 169,
    milk: true,
    icon: "iced",
    unitLabel: "Vaso 12 oz",
    img: "img/menu/iced-moccha.jpg",
    temp: "Frío",
    desc: "Cacao oscuro, espresso y leche fría servidos sobre hielo.",
    ingr: ["Espresso", "Cacao", "Leche fría", "Hielo"]
  },
  {
    id: "chai-frio",
    cat: "frias",
    name: "Chai Latte frío",
    price: 159,
    milk: true,
    icon: "iced",
    unitLabel: "Vaso 12 oz",
    img: "img/menu/iced-chai-latte.jpg",
    temp: "Frío",
    desc: "Infusión especiada de chai servida con leche fría y hielo.",
    ingr: ["Chai especiado", "Leche fría", "Hielo"]
  },
  {
    id: "matcha-frio",
    cat: "frias",
    name: "Matcha frío",
    price: 189,
    milk: true,
    icon: "iced",
    unitLabel: "Vaso 12 oz",
    img: "img/menu/iced-matcha.jpg",
    temp: "Frío",
    desc: "Té verde matcha batido en frío sobre leche y hielo.",
    ingr: ["Matcha", "Leche fría", "Hielo"]
  },
  {
    id: "matcha-fresa",
    cat: "frias",
    name: "Matcha con fresa",
    price: 209,
    milk: true,
    badge: "Favorito",
    icon: "iced",
    unitLabel: "Vaso 12 oz",
    img: "img/menu/iced-strawberry-matcha.jpg",
    temp: "Frío",
    desc: "Capas de puré de fresa natural, leche fría y té verde matcha.",
    ingr: ["Matcha", "Puré de fresa", "Leche fría", "Hielo"]
  },
  {
    id: "frappe",
    cat: "frias",
    name: "Frappé",
    price: 149,
    milk: true,
    badge: "Favorito",
    icon: "frappe",
    optionsTitle: "Sabor",
    options: [
      { label: "Clásico", price: 149, scale: 1 },
      { label: "Mocha", price: 169, scale: 1 },
      { label: "Cookies & Cream", price: 169, scale: 1 },
    ],
    img: "img/menu/frappe.jpg",
    temp: "Granizado",
    desc: "Batido helado y cremoso a base de espresso, terminado con crema.",
    ingr: ["Clásico", "Mocha", "Cookies & Cream"]
  },
  {
    id: "smoothie-fruta",
    cat: "frias",
    name: "Smoothie de fruta",
    price: 129,
    icon: "smoothie",
    optionsTitle: "Sabor y base",
    options: [
      { label: "Fresa (agua)", price: 129, scale: 1 },
      { label: "Arándano (agua)", price: 129, scale: 1 },
      { label: "Frutos rojos (leche)", price: 169, scale: 1 },
    ],
    img: "img/menu/smoothie-mixed-berries.jpg",
    temp: "Frío",
    desc: "Fruta natural licuada al momento, disponible a base de agua o leche.",
    ingr: ["Fresa", "Arándano", "Frutos rojos"]
  },
  {
    id: "limonada",
    cat: "frias",
    name: "Limonada con menta",
    price: 129,
    icon: "lemonade",
    optionsTitle: "Estilo",
    options: [
      { label: "Clásica o Frozen", price: 129, scale: 1 },
      { label: "Con fresa", price: 149, scale: 1 },
      { label: "Con arándano", price: 149, scale: 1 },
    ],
    img: "img/menu/limonada.jpg",
    temp: "Frío / Frozen",
    desc: "Jugo de limón recién exprimido con hojas frescas de hierbabuena.",
    ingr: ["Limón natural", "Menta fresca", "Fruta opcional"]
  },

  // ==================== SALADOS Y BRUNCH ====================
  {
    id: "croissant-melt",
    cat: "salados",
    name: "Croissant de jamón y queso",
    price: 159,
    portion: "Incluye chips",
    icon: "croissant",
    unitLabel: "1 pieza",
    img: "img/menu/croissant-melt.jpg",
    temp: "Caliente",
    desc: "Croissant de mantequilla relleno de jamón y queso fundido.",
    ingr: ["Croissant", "Jamón", "Queso americano", "Chips"]
  },
  {
    id: "panini-casa",
    cat: "salados",
    name: "Panini de la casa",
    price: 289,
    badge: "Recomendado",
    portion: "Incluye chips",
    icon: "panini",
    unitLabel: "1 porción",
    img: "img/menu/loaded-panini.jpg",
    temp: "Caliente",
    desc: "Pan artesanal prensado con pollo a la plancha, jamón, tocino y mozzarella.",
    ingr: ["Pollo", "Jamón", "Tocino", "Mozzarella", "Chips"]
  },
  {
    id: "sandwich-pepperoni",
    cat: "salados",
    name: "Sándwich Pepperoni",
    price: 169,
    portion: "Incluye chips",
    icon: "sandwich",
    unitLabel: "1 porción",
    img: "img/menu/little-italy-melt.jpg",
    temp: "Caliente",
    desc: "Pan brioche dorado con pepperoni curado y queso mozzarella fundido.",
    ingr: ["Pan brioche", "Pepperoni", "Mozzarella", "Chips"]
  },
  {
    id: "sandwich-caprese",
    cat: "salados",
    name: "Sándwich Caprese",
    price: 149,
    badge: "Vegetariano",
    badgeTone: "olive",
    portion: "Incluye chips",
    icon: "sandwich",
    unitLabel: "1 porción",
    img: "img/menu/capri-melt.jpg",
    temp: "Caliente",
    desc: "Pan brioche tostado con queso mozzarella y tomates deshidratados.",
    ingr: ["Pan brioche", "Mozzarella", "Tomates secos", "Chips"]
  },
  {
    id: "quiche-sin-masa",
    cat: "salados",
    name: "Quiche sin masa",
    price: 129,
    badge: "Sin harina",
    badgeTone: "olive",
    portion: "Porción individual",
    icon: "quiche",
    unitLabel: "1 porción",
    img: "img/menu/crustless-quiche.jpg",
    temp: "Caliente",
    desc: "Tarta salada horneada a base de huevo, mezcla de quesos y tocino.",
    ingr: ["Huevo", "Quesos", "Tocino"]
  },
  {
    id: "baleada",
    cat: "salados",
    name: "Baleada",
    price: 69,
    portion: "Hecha al momento",
    icon: "baleada",
    optionsTitle: "Preparación",
    options: [
      { label: "Sencilla", price: 69, scale: 0 },
      { label: "Con huevo y tocino", price: 109, scale: 1 },
    ],
    img: "img/menu/baleada.jpg",
    temp: "Caliente",
    desc: "Tortilla de harina recién hecha con frijoles fritos y quesos.",
    ingr: ["Tortilla de harina", "Frijoles", "Quesos", "Huevo y tocino opcional"]
  },
  {
    id: "pan-con-frijoles",
    cat: "salados",
    name: "Pan con frijoles",
    price: 69,
    portion: "Hecho al momento",
    icon: "bread",
    optionsTitle: "Preparación",
    options: [
      { label: "Sencillo", price: 69, scale: 0 },
      { label: "Con huevo y tocino", price: 109, scale: 1 },
    ],
    img: "img/menu/pan-con-frijoles.jpg",
    temp: "Caliente",
    desc: "Pan tostado con frijoles cremosos y queso derretido.",
    ingr: ["Pan artesanal", "Frijoles", "Quesos", "Huevo y tocino opcional"]
  },

  // ==================== REPOSTERÍA Y POSTRES ====================
  {
    id: "waffles",
    cat: "postres",
    name: "Waffles artesanales",
    price: 149,
    icon: "waffle",
    optionsTitle: "Toppings",
    options: [
      { label: "1 topping", price: 149, scale: 0 },
      { label: "2 toppings", price: 169, scale: 1 },
    ],
    img: "img/menu/waffles.jpg",
    temp: "Caliente",
    desc: "Crujientes por fuera y suaves por dentro, servidos con crema batida.",
    ingr: ["Miel de maple", "Nutella", "Fresas", "Arándanos", "Helado de vainilla", "Chocolate"]
  },
  {
    id: "galleta-mantequilla",
    cat: "postres",
    name: "Galleta de mantequilla",
    price: 79,
    portion: "Horneada en casa",
    icon: "cookie",
    unitLabel: "1 unidad",
    img: "img/menu/butter-cookie.jpg",
    temp: "Del día",
    desc: "Masa suave de mantequilla dorada con toque sutil de vainilla.",
    ingr: ["Mantequilla", "Vainilla natural"]
  },
  {
    id: "galleta-avena",
    cat: "postres",
    name: "Galleta de avena",
    price: 79,
    icon: "cookie",
    optionsTitle: "Presentación",
    options: [
      { label: "Sencilla", price: 79, scale: 0 },
      { label: "Rellena de vainilla", price: 99, scale: 1 },
    ],
    img: "img/menu/oatmeal-cookie.jpg",
    temp: "Del día",
    desc: "Avena horneada con especias suaves; disponible doble con crema de vainilla.",
    ingr: ["Avena integral", "Crema de vainilla"]
  },
  {
    id: "galletas-chispas",
    cat: "postres",
    name: "Galletas con chispas",
    price: 39,
    badge: "Para compartir",
    icon: "cookie",
    optionsTitle: "Presentación",
    options: [
      { label: "Individual", price: 39, scale: 0 },
      { label: "Bolsa (6 uds.)", price: 179, scale: 1 },
    ],
    img: "img/menu/chocolate-chip-cookies.jpg",
    temp: "Del día",
    desc: "Bordes crocantes, centro suave y chispas de chocolate semiamargo.",
    ingr: ["Masa artesanal", "Chocolate semiamargo"]
  },
  {
    id: "brownie-casa",
    cat: "postres",
    name: "Brownie de la casa",
    price: 139,
    badge: "Favorito",
    icon: "brownie",
    unitLabel: "1 porción",
    img: "img/menu/signature-brownie.jpg",
    temp: "Tibio",
    desc: "Textura húmeda y cacao intenso, servido ligeramente tibio.",
    ingr: ["Cacao oscuro", "Mantequilla", "Trozos de chocolate"]
  },
  {
    id: "cheesecake",
    cat: "postres",
    name: "Cheesecake",
    price: 159,
    icon: "cake",
    optionsTitle: "Sabor",
    options: [
      { label: "Fresa", price: 159, scale: 0 },
      { label: "Arándano", price: 159, scale: 0 },
      { label: "Brownie", price: 159, scale: 0 },
      { label: "Temporada", price: 159, scale: 0 },
    ],
    img: "img/menu/cheescake mora.jpg",
    temp: "Frío",
    desc: "Base crujiente de galleta y relleno cremoso de queso con salsa a elección.",
    ingr: ["Fresa", "Arándano", "Brownie", "Temporada"]
  },
  {
    id: "affogato",
    cat: "postres",
    name: "Affogato",
    price: 169,
    icon: "affogato",
    unitLabel: "1 copa",
    img: "img/menu/affogato.jpg",
    temp: "Frío y caliente",
    desc: "Helado artesanal de vainilla bañado al momento con espresso caliente.",
    ingr: ["Helado de vainilla", "Espresso recién extraído"]
  },
  {
    id: "tiramisu",
    cat: "postres",
    name: "Tiramisú",
    price: 189,
    icon: "tiramisu",
    unitLabel: "1 porción",
    img: "img/menu/tiramisu.jpg",
    temp: "Frío",
    desc: "Bizcochos remojados en espresso, crema de mascarpone y cacao espolvoreado.",
    ingr: ["Espresso", "Mascarpone", "Cacao"]
  },

  // ==================== EXTRAS ====================
  {
    id: "extra-leches",
    cat: "extras",
    name: "Leches vegetales y deslactosada",
    price: 39,
    icon: "milk",
    optionsTitle: "Tipo de leche",
    options: [
      { label: "Deslactosada", price: 39, scale: 0 },
      { label: "Almendra", price: 69, scale: 0 },
      { label: "Avena", price: 79, scale: 0 },
    ],
    img: "img/menu/extra-leches.jpg",
    temp: "Complemento",
    desc: "Sustituye la leche de cualquier bebida caliente o fría.",
    ingr: ["Deslactosada", "Almendra", "Avena"]
  },
  {
    id: "extra-saborizantes",
    cat: "extras",
    name: "Jarabes y saborizantes",
    price: 39,
    icon: "syrup",
    unitLabel: "1 shot",
    img: "img/menu/extra-saborizantes.jpg",
    temp: "Complemento",
    desc: "Añade un toque aromático a tu café o té.",
    ingr: ["Vainilla", "Avellana", "Caramelo", "Coco", "Lavanda", "Menta"]
  },
  {
    id: "extra-toppings",
    cat: "extras",
    name: "Salsas y toppings",
    price: 39,
    icon: "topping",
    optionsTitle: "Opción",
    options: [
      { label: "Caramelo o chocolate", price: 39, scale: 0 },
      { label: "Galleta Oreo", price: 39, scale: 0 },
      { label: "Puré de fresa", price: 49, scale: 0 },
    ],
    img: "img/menu/extra-toppings.jpg",
    temp: "Complemento",
    desc: "Personaliza bebidas frías, frappés o postres.",
    ingr: ["Salsa de caramelo", "Chocolate oscuro o blanco", "Galleta Oreo", "Puré de fresa"]
  }
];

const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const catName = (id) => CATS.find((c) => c.id === id)?.name ?? "";
const money = (n) => `${CURRENCY}${Number(n).toFixed(2)}`;
const hasOptions = (p) => Array.isArray(p.options) && p.options.length > 0;

/* =========================================================
   Gestión de carga de imágenes (.img-slot)
   ========================================================= */
function markPlaceholder(imgEl) {
  const slot = imgEl.closest(".img-slot");
  if (!slot) return;
  imgEl.classList.add("is-placeholder");
  slot.classList.add("has-placeholder");
  slot.setAttribute("data-img-alt", imgEl.getAttribute("alt") || "NODO Coffee");
}

function clearPlaceholder(imgEl) {
  const slot = imgEl.closest(".img-slot");
  if (!slot) return;
  imgEl.classList.remove("is-placeholder");
  slot.classList.remove("has-placeholder");
}

window.addEventListener("error", (e) => {
  if (e.target && e.target.tagName === "IMG") markPlaceholder(e.target);
}, true);

window.addEventListener("load", (e) => {
  if (e.target && e.target.tagName === "IMG" && e.target.naturalWidth > 0) clearPlaceholder(e.target);
}, true);

function verifyExistingImages(root = document) {
  root.querySelectorAll(".img-slot img").forEach((imgEl) => {
    if (imgEl.complete) {
      if (imgEl.naturalWidth === 0) markPlaceholder(imgEl);
      else clearPlaceholder(imgEl);
    }
  });
}

/* =========================================================
   Menú móvil desplegable
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const navToggle = $("#navToggle");
const mobileNav = $("#mobileNav");

if (navToggle && mobileNav) {
  const closeMobileNav = () => {
    navToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.hidden = isOpen;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileNav.hidden) {
      closeMobileNav();
      navToggle.focus();
    }
  });
}

/* =========================================================
   Menú: pestañas + grilla de productos
   ========================================================= */
const tabsEl = $("#tabs");
const gridEl = $("#grid");
let currentCat = "calientes";

function productsFor(cat) {
  return PRODUCTS.filter((p) => p.cat === cat);
}

function itemHTML(p) {
  const src = resolveMenuImg(p.img);
  const priceLabel = hasOptions(p) ? `desde ${money(p.price)}` : money(p.price);
  const badgeClass = p.badgeTone === "olive" ? "badge badge--olive" : "badge";
  return `
    <li>
      <button class="item" type="button" data-id="${p.id}" aria-label="${p.name}, ${priceLabel}. Ver detalle">
        ${p.badge ? `<span class="${badgeClass}">${p.badge}</span>` : ""}
        <span class="item__circle img-slot">
          <img src="${src}" alt="${p.name}" loading="lazy" width="186" height="186" />
        </span>
        <span class="item__name">${p.name}</span>
        <span class="item__meta">${priceLabel}</span>
        <span class="item__more">Ver detalle</span>
      </button>
    </li>`;
}

function renderTabs() {
  tabsEl.innerHTML = CATS.map(
    (c) => `<button class="tab" role="tab" id="tab-${c.id}" data-cat="${c.id}"
              aria-selected="${c.id === currentCat}" tabindex="${c.id === currentCat ? 0 : -1}"
              aria-controls="grid">${c.name}</button>`
  ).join("");
}

function setCategory(cat, { focus = false } = {}) {
  const c = CATS.find((x) => x.id === cat) || CATS[0];
  currentCat = c.id;
  tabsEl.querySelectorAll(".tab").forEach((t) => {
    const on = t.dataset.cat === currentCat;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  $("#catTitle").textContent = c.name;
  $("#catDesc").textContent = c.desc;
  gridEl.innerHTML = productsFor(currentCat).map((p) => itemHTML(p)).join("");
  verifyExistingImages(gridEl);
  gridEl.classList.remove("is-swapping");
  void gridEl.offsetWidth;
  gridEl.classList.add("is-swapping");
}

tabsEl.addEventListener("click", (e) => {
  const t = e.target.closest(".tab");
  if (t) setCategory(t.dataset.cat);
});

tabsEl.addEventListener("keydown", (e) => {
  const i = CATS.findIndex((c) => c.id === currentCat);
  let n = null;
  if (e.key === "ArrowRight") n = (i + 1) % CATS.length;
  if (e.key === "ArrowLeft") n = (i - 1 + CATS.length) % CATS.length;
  if (e.key === "Home") n = 0;
  if (e.key === "End") n = CATS.length - 1;
  if (n !== null) {
    e.preventDefault();
    setCategory(CATS[n].id, { focus: true });
  }
});

// Enlaces del footer que filtran directamente una categoría del menú
document.querySelectorAll("[data-cat]:not(.tab)").forEach((a) =>
  a.addEventListener("click", () => setCategory(a.dataset.cat))
);

/* =========================================================
   Íconos SVG contextuales por tipo de producto
   ========================================================= */
function optionIconSVG(type = "cup", scale = 0) {
  const sz = 28 + scale * 4;
  switch (type) {
    case "espresso":
      // Taza demitasse de espresso con platillo y vapor
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 13 H22 V19 A6 6 0 0 1 16 25 H14 A6 6 0 0 1 8 19 Z"/>
        <path d="M22 15 H24.5 A2.5 2.5 0 0 1 24.5 20 H22"/>
        <path d="M6 27 H24"/>
        <path d="M13 6.5 C12 8, 14 9, 13 10.5"/>
        <path d="M17.5 6.5 C16.5 8, 18.5 9, 17.5 10.5"/>
      </svg>`;
    case "matcha":
      // Cuenco chawan de matcha con batidor
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 15 H26 V18 A8 8 0 0 1 18 26 H14 A8 8 0 0 1 6 18 Z"/>
        <ellipse cx="16" cy="15" rx="10" ry="2.2"/>
        <path d="M20 7 L16 15"/>
        <path d="M17 7.5 L15 14.5"/>
        <path d="M22.5 8.5 L17.5 14.8"/>
      </svg>`;
    case "v60":
      // Cono filtrado V60 sobre jarra de vidrio
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 6 H24 L18 15 H14 Z"/>
        <path d="M12 15 H20 L23 26 H9 Z"/>
        <path d="M21 17 H24.5 A2.5 2.5 0 0 1 24.5 22 H22"/>
        <path d="M11 21 H21"/>
      </svg>`;
    case "tea":
      // Taza de té con etiqueta de infusión
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 11 H22 V19 A6 6 0 0 1 16 25 H13 A6 6 0 0 1 7 19 Z"/>
        <path d="M22 13 H25 A2.5 2.5 0 0 1 25 18 H22"/>
        <path d="M14 11 V17"/>
        <rect x="11.5" y="17" width="5" height="4.5" rx="1"/>
      </svg>`;
    case "iced":
      // Vaso alto frío con hielos y popote
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 10 H23 L21 27 H11 Z"/>
        <path d="M19 4 L16 16"/>
        <rect x="11.5" y="13" width="4" height="4" rx="0.8"/>
        <rect x="16.5" y="16" width="4" height="4" rx="0.8"/>
      </svg>`;
    case "frappe":
      // Vaso de frappé con tapa domo, crema y popote
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 13 H24 L21.5 27 H10.5 Z"/>
        <path d="M9 13 A7 7 0 0 1 23 13"/>
        <path d="M18 3.5 L16 12"/>
        <path d="M10.5 18 Q16 16 21.5 18"/>
      </svg>`;
    case "smoothie":
      // Copa alta de smoothie con fruta y popote
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 10 H22 C22 18, 20 21, 16 22 C12 21, 10 18, 10 10 Z"/>
        <path d="M16 22 V27"/>
        <path d="M11.5 27 H20.5"/>
        <path d="M19 4 L16.5 12"/>
        <circle cx="11" cy="10" r="2.2"/>
      </svg>`;
    case "lemonade":
      // Vaso frío con rodaja de limón en el borde y popote
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8.5 11 H22.5 L20.5 27 H10.5 Z"/>
        <path d="M14 4 L16 16"/>
        <circle cx="22.5" cy="11" r="4"/>
        <path d="M22.5 7.5 V14.5 M19 11 H26"/>
      </svg>`;
    case "croissant":
      // Croissant artesanal de media luna
      return `<svg width="${sz + 4}" height="${sz}" viewBox="0 0 36 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 19 C7 9, 29 9, 31 19 C28 22, 24 20, 22 18 C19 19.5, 17 19.5, 14 18 C12 20, 8 22, 5 19 Z"/>
        <path d="M13 11.5 L14 18"/>
        <path d="M23 11.5 L22 18"/>
        <path d="M18 10.5 V18.5"/>
      </svg>`;
    case "panini":
      // Panini prensado con marcas de parrilla
      return `<svg width="${sz + 4}" height="${sz}" viewBox="0 0 36 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="8" width="28" height="12" rx="6"/>
        <path d="M11 8 L14 20 M17 8 L20 20 M23 8 L26 20"/>
      </svg>`;
    case "sandwich":
      // Sándwich triangular en capas
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 17 L16 7 L28 17 Z"/>
        <path d="M5 17 V23 H27 V17"/>
        <path d="M5 20 Q10.5 18.5 16 20 Q21.5 21.5 27 20"/>
      </svg>`;
    case "quiche":
      // Porción de quiche / tarta salada
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 16 L24 9 L27 16 V23 H5 Z"/>
        <path d="M5 16 H27"/>
        <circle cx="13" cy="19.5" r="1.1" fill="currentColor" stroke="none"/>
        <circle cx="19" cy="19.5" r="1.1" fill="currentColor" stroke="none"/>
        <circle cx="23" cy="19.5" r="1.1" fill="currentColor" stroke="none"/>
      </svg>`;
    case "baleada":
      // Tortilla doblada tipo baleada con relleno
      return `<svg width="${sz + 4}" height="${sz}" viewBox="0 0 36 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 21 C4 10, 32 10, 32 21 Z"/>
        <path d="M7 21 C10 15, 26 15, 29 21"/>
        <circle cx="14" cy="18.5" r="1.2" fill="currentColor" stroke="none"/>
        <circle cx="18.5" cy="17.8" r="1.2" fill="currentColor" stroke="none"/>
        <circle cx="22.5" cy="18.5" r="1.2" fill="currentColor" stroke="none"/>
      </svg>`;
    case "bread":
      // Rebanada de pan artesanal tostado
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 13 C5 12, 5 7, 10 6 C13 5, 19 5, 22 6 C27 7, 27 12, 24 13 L23 26 H9 Z"/>
        <path d="M12 15 Q16 13.5 20 15"/>
        <path d="M12 20 Q16 18.5 20 20"/>
      </svg>`;
    case "waffle":
      // Waffle redondo con rejilla
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <circle cx="16" cy="16" r="11"/>
        <path d="M11 6.5 V25.5 M16 5 V27 M21 6.5 V25.5"/>
        <path d="M6.5 11 H25.5 M5 16 H27 M6.5 21 H25.5"/>
      </svg>`;
    case "cookie":
      // Galleta artesanal con chispas
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
        <circle cx="16" cy="16" r="11"/>
        <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>
        <circle cx="19" cy="11" r="1.3" fill="currentColor" stroke="none"/>
        <circle cx="15" cy="17" r="1.4" fill="currentColor" stroke="none"/>
        <circle cx="21" cy="18" r="1.2" fill="currentColor" stroke="none"/>
        <circle cx="11.5" cy="20" r="1.2" fill="currentColor" stroke="none"/>
      </svg>`;
    case "brownie":
      // Cuadro de brownie con glaseado de chocolate
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 13 L16 8 L27 13 V22 L16 27 L5 22 Z"/>
        <path d="M5 13 L16 18 L27 13"/>
        <path d="M16 18 V27"/>
        <path d="M10 11 L21 15"/>
      </svg>`;
    case "cake":
      // Rebanada de cheesecake / pastel
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 14 L25 8 L27 14 V24 H5 Z"/>
        <path d="M5 14 H27"/>
        <path d="M5 19 H27"/>
        <circle cx="19" cy="8.5" r="2"/>
      </svg>`;
    case "affogato":
      // Copa con bola de helado y espresso
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 14 H24 L21.5 25 H10.5 Z"/>
        <path d="M10 14 A6 6 0 0 1 22 14"/>
        <path d="M9.5 19 H22.5"/>
        <path d="M16 4 V8"/>
      </svg>`;
    case "tiramisu":
      // Porción en capas de tiramisú con cacao
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="6" y="10" width="20" height="15" rx="2"/>
        <path d="M6 15 H26"/>
        <path d="M6 20 H26"/>
        <circle cx="11" cy="7.5" r="1" fill="currentColor" stroke="none"/>
        <circle cx="16" cy="7" r="1" fill="currentColor" stroke="none"/>
        <circle cx="21" cy="7.5" r="1" fill="currentColor" stroke="none"/>
      </svg>`;
    case "milk":
      // Jarra de leche
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 6 H21 L22 11 L24 16 V26 H8 V16 L10 11 Z"/>
        <path d="M8 18 H24"/>
      </svg>`;
    case "syrup":
      // Botella dosificadora de jarabe
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 5 V9 M13 5 H20 L22 7"/>
        <path d="M13 9 H19 L21 15 V26 H11 V15 Z"/>
        <path d="M11 19 H21"/>
      </svg>`;
    case "topping":
      // Gota de salsa / topping dulce
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 5 C16 5 9 14 9 19 A7 7 0 0 0 23 19 C23 14 16 5 16 5 Z"/>
        <path d="M13 19.5 A3 3 0 0 0 16 22.5"/>
      </svg>`;
    case "plate":
      // Plato genérico para comidas
      return `<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
        <circle cx="16" cy="16" r="11"/>
        <circle cx="16" cy="16" r="6.5"/>
      </svg>`;
    case "cup":
    default: {
      const h = 25 + scale * 5;
      const w = 18 + scale * 3;
      return `<svg width="${w + 6}" height="${h + 4}" viewBox="0 0 ${w + 6} ${h + 4}" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round">
          <rect x="2" y="2" width="${w + 2}" height="5" rx="2"/>
          <path d="M4 7 L6 ${h + 2} H${w} L${w + 2} 7"/>
          <circle cx="${(w + 6) / 2}" cy="${h / 2 + 5}" r="${2.8 + scale}"/>
        </g>
      </svg>`;
    }
  }
}

/* =========================================================
   Detalle de producto (Modal informativo)
   ========================================================= */
const dlg = $("#productDialog");
const state = { p: null, optIndex: 0, milk: 0 };

function unitPrice() {
  const p = state.p;
  if (!p) return 0;
  let n = hasOptions(p) ? p.options[state.optIndex].price : p.price;
  if (p.milk) n += MILKS[state.milk].delta;
  return n;
}

function updatePrice() {
  const priceEl = $("#pPrice");
  if (priceEl) priceEl.textContent = money(unitPrice());
}

function radioGroup(container, items, selected, render, onPick) {
  container.innerHTML = items.map((it, i) => render(it, i, i === selected)).join("");
  const btns = [...container.children];
  btns.forEach((b, i) => {
    b.addEventListener("click", () => pick(i));
    b.addEventListener("keydown", (e) => {
      if (["ArrowRight", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        pick((i + 1) % btns.length, true);
      }
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        pick((i - 1 + btns.length) % btns.length, true);
      }
    });
  });
  function pick(i, focus) {
    btns.forEach((b, j) => {
      b.setAttribute("aria-checked", i === j);
      b.tabIndex = i === j ? 0 : -1;
    });
    if (focus) btns[i].focus();
    onPick(i);
  }
}

function openProduct(id, { push = true } = {}) {
  const p = byId[id];
  if (!p) return;
  Object.assign(state, { p, optIndex: 0, milk: 0 });

  $("#pCrumbCat").textContent = catName(p.cat);
  $("#pCrumbName").textContent = p.name;
  $("#pTitle").textContent = p.name;
  $("#pDesc").textContent = p.desc;

  const badge = $("#pBadge");
  badge.hidden = !p.badge;
  badge.textContent = p.badge ?? "";
  badge.className = p.badgeTone === "olive" ? "badge badge--olive" : "badge";

  const pImg = $("#pImg");
  clearPlaceholder(pImg);
  pImg.alt = p.name;
  pImg.src = resolveMenuImg(p.img);

  const facts = [
    ["Precio base", money(p.price)],
    p.portion ? ["Detalle", p.portion] : null,
    p.temp ? ["Se sirve", p.temp] : null,
  ].filter(Boolean);
  $("#pFacts").innerHTML = facts
    .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
    .join("");

  // Presentación / Tamaños con ícono específico para TODOS los productos
  const displayOptions = hasOptions(p)
    ? p.options
    : [{ label: p.unitLabel || "Estándar", price: p.price, scale: 0 }];
  $("#pSizesWrap").hidden = false;
  const titleEl = $("#pSizesTitle");
  if (titleEl) titleEl.textContent = p.optionsTitle || "Presentación";
  const iconType = p.icon || (p.cat === "salados" ? "plate" : p.cat === "frias" ? "iced" : "cup");
  radioGroup(
    $("#pSizes"),
    displayOptions,
    state.optIndex,
    (opt, i, on) => `<button type="button" class="size" role="radio" aria-checked="${on}" tabindex="${on ? 0 : -1}"
                      aria-label="${opt.label}, ${money(opt.price)}">
                      ${optionIconSVG(iconType, opt.scale ?? 0)}<small>${opt.label}</small><em>${money(opt.price)}</em></button>`,
    (i) => {
      state.optIndex = i;
      updatePrice();
    }
  );

  // Opciones de leche
  $("#pMilkWrap").hidden = !p.milk;
  if (p.milk) {
    radioGroup(
      $("#pMilk"),
      MILKS,
      state.milk,
      (m, i, on) => `<button type="button" class="pill" role="radio" aria-checked="${on}" tabindex="${on ? 0 : -1}">
                        ${m.name}${m.delta ? ` +${money(m.delta)}` : ""}</button>`,
      (i) => {
        state.milk = i;
        updatePrice();
      }
    );
  }

  const ingrWrap = $("#pIngrWrap");
  if (p.ingr && p.ingr.length) {
    ingrWrap.hidden = false;
    $("#pIngr").innerHTML = p.ingr.map((x) => `<li>${x}</li>`).join("");
  } else {
    ingrWrap.hidden = true;
  }

  // 4 productos relacionados (simétrico en 4 columnas PC y 2x2 móvil)
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const pRelated = $("#pRelated");
  pRelated.innerHTML = related.map((x) => itemHTML(x)).join("");
  verifyExistingImages(dlg);

  updatePrice();
  const wasOpen = dlg.open;
  if (!wasOpen) dlg.showModal();
  dlg.scrollTop = 0;
  $("#pBack").focus();
  if (push) {
    history[wasOpen ? "replaceState" : "pushState"]({ product: id }, "", `#producto/${id}`);
  }
}

function closeProduct() {
  if (dlg && dlg.open) dlg.close();
}

dlg.addEventListener("close", () => {
  if (location.hash.startsWith("#producto/")) {
    history.replaceState({}, "", location.pathname + "#menu");
  }
});

$("#pBack").addEventListener("click", closeProduct);
const pCloseBtn = $("#pCloseBtn");
if (pCloseBtn) pCloseBtn.addEventListener("click", closeProduct);

document.addEventListener("click", (e) => {
  const item = e.target.closest(".item");
  if (item) openProduct(item.dataset.id);
});

function syncFromHash() {
  const m = location.hash.match(/^#producto\/(.+)$/);
  if (m && byId[m[1]]) openProduct(m[1], { push: false });
  else closeProduct();
}
window.addEventListener("popstate", syncFromHash);

/* =========================================================
   Señalización de navegación activa (Scrollspy)
   ========================================================= */
function initNavScrollSpy() {
  const navLinks = [...document.querySelectorAll("[data-nav-link]")];
  if (!navLinks.length) return;

  const sectionIds = ["menu", "nuestro-cafe", "comunidad", "visitanos"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  let activeId = "";
  let lockUntil = 0;

  function applyActiveSection(id) {
    if (activeId === id) return;
    activeId = id;
    const targetHref = id ? `#${id}` : "";
    navLinks.forEach((link) => {
      const isMatch = Boolean(targetHref && link.getAttribute("href") === targetHref);
      link.classList.toggle("is-active", isMatch);
      if (isMatch) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function computeActiveFromScroll() {
    if (performance.now() < lockUntil) return;
    const scrollY = window.scrollY || window.pageYOffset;
    const probeLine = scrollY + Math.min(window.innerHeight * 0.34, 260);

    if (sections.length && probeLine < sections[0].offsetTop - 40) {
      applyActiveSection("");
      return;
    }

    let current = sections[0]?.id || "";
    for (const sec of sections) {
      if (probeLine >= sec.offsetTop) current = sec.id;
      else break;
    }

    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
      current = sections[sections.length - 1]?.id || current;
    }

    applyActiveSection(current);
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => {
        computeActiveFromScroll();
        ticking = false;
      });
    }
  }, { passive: true });

  document.addEventListener("scrollend", () => {
    lockUntil = 0;
    computeActiveFromScroll();
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const rawHash = anchor.getAttribute("href") || "";
      if (rawHash === "#") {
        lockUntil = performance.now() + 700;
        applyActiveSection("");
        return;
      }
      const targetId = rawHash.slice(1);
      if (sectionIds.includes(targetId)) {
        lockUntil = performance.now() + 800;
        applyActiveSection(targetId);
      }
    });
  });

  window.addEventListener("resize", computeActiveFromScroll, { passive: true });
  computeActiveFromScroll();
}

/* =========================================================
   Carga diferida del mapa en Visítanos
   ========================================================= */
function initVisitMap() {
  const mapFrame = document.getElementById("visitMapFrame");
  if (!mapFrame) return;

  const ensureMapLoaded = () => {
    const dataSrc = mapFrame.getAttribute("data-src");
    if (dataSrc && mapFrame.getAttribute("src") !== dataSrc) {
      mapFrame.setAttribute("src", dataSrc);
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          ensureMapLoaded();
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(mapFrame);
  } else {
    ensureMapLoaded();
  }
}

/* =========================================================
   Animación de entrada (Jarra sirviendo café + NODO Coffee)
   ========================================================= */
function initCoffeeSplash() {
  const splash = document.getElementById("coffeeSplash");
  if (!splash) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const displayDuration = reducedMotion ? 650 : 3200;
  let dismissed = false;

  document.body.classList.add("is-splashing");

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    splash.classList.add("is-leaving");
    document.body.classList.remove("is-splashing");
    window.setTimeout(() => {
      splash.hidden = true;
    }, reducedMotion ? 50 : 780);
  };

  const timer = window.setTimeout(dismiss, displayDuration);

  // Permite omitir la intro haciendo clic o presionando Escape si el usuario quiere
  splash.addEventListener("click", () => {
    window.clearTimeout(timer);
    dismiss();
  });
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && !dismissed) {
        window.clearTimeout(timer);
        dismiss();
      }
    },
    { once: true }
  );
}

/* =========================================================
   Animaciones sutiles: trazo de aroma y paralaje del orbe
   ========================================================= */
function initEditorialMotion() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const aromaLines = [...document.querySelectorAll("[data-aroma-line]")];
  const orbs = [...document.querySelectorAll("[data-parallax-orb]")];

  if (reducedMotion || !("IntersectionObserver" in window)) {
    aromaLines.forEach((el) => el.classList.add("is-drawn"));
    return;
  }

  const aromaObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-drawn");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  aromaLines.forEach((el) => aromaObserver.observe(el));

  if (orbs.length) {
    let rafPending = false;
    const updateOrbs = () => {
      rafPending = false;
      const vh = window.innerHeight || 1;
      orbs.forEach((orb) => {
        const parent = orb.closest("section");
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const progress = (vh - rect.top) / (vh + rect.height);
        const speed = Number(orb.dataset.parallaxOrb) || 0.12;
        const shiftY = (progress - 0.5) * 140 * speed * 4;
        const scale = 0.94 + Math.sin(progress * Math.PI) * 0.1;
        orb.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      });
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateOrbs);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateOrbs();
  }
}

/* ---------- Inicialización ---------- */
initCoffeeSplash();
renderTabs();
setCategory("calientes");
verifyExistingImages(document);
syncFromHash();
initNavScrollSpy();
initVisitMap();
initEditorialMotion();
