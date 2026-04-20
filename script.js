const categories = [
  { id: "all", label: "Todos", icon: "fa-solid fa-layer-group" },
  { id: "hamburgueres", label: "Hambúrgueres", icon: "fa-solid fa-burger" },
  { id: "executivos", label: "Executivos", icon: "fa-solid fa-bowl-food" },
  { id: "pizzas", label: "Pizzas", icon: "fa-solid fa-pizza-slice" },
  { id: "bebidas", label: "Bebidas", icon: "fa-solid fa-martini-glass-citrus" },
  { id: "sobremesas", label: "Sobremesas", icon: "fa-solid fa-ice-cream" }
];

const fallbackMenuImage =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80";

const products = [
  {
    id: 1,
    category: "hamburgueres",
    name: "Brasa Prime Burger",
    description: "Blend angus de 180g, cheddar maturado, cebola tostada, picles da casa e maionese defumada.",
    price: "R$ 42,90",
    time: "18-22 min",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    category: "hamburgueres",
    name: "Smoke House Melt",
    description: "Burger smash duplo, queijo derretido, bacon crocante e barbecue da casa no brioche selado.",
    price: "R$ 39,90",
    time: "18-22 min",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    category: "hamburgueres",
    name: "Truffle Brasa",
    description: "Hambúrguer artesanal, creme de grana padano, rúcula fresca e toque de maionese trufada.",
    price: "R$ 46,90",
    time: "20-25 min",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    category: "executivos",
    name: "Filé da Casa",
    description: "Filé grelhado, arroz soltinho, feijão temperado, fritas rústicas e salada crocante.",
    price: "R$ 48,90",
    time: "25-30 min",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    category: "executivos",
    name: "Frango Supreme Grill",
    description: "Peito de frango marinado, legumes salteados, purê aveludado e molho cítrico amanteigado.",
    price: "R$ 39,90",
    time: "22-28 min",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 6,
    category: "executivos",
    name: "Parmegiana Brasa",
    description: "Filé empanado com crosta fina, molho rústico, queijo gratinado e arroz com batata chips.",
    price: "R$ 52,90",
    time: "28-32 min",
    image: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 7,
    category: "pizzas",
    name: "Calabresa Prime",
    description: "Massa de longa fermentação, molho da casa, mussarela especial e calabresa premium fatiada.",
    price: "R$ 54,90",
    time: "20-30 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 8,
    category: "pizzas",
    name: "Burrata Fire",
    description: "Tomate assado, pesto fresco, burrata cremosa e finalização com manjericão e azeite.",
    price: "R$ 62,90",
    time: "20-30 min",
    image: "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 9,
    category: "pizzas",
    name: "Pepperoni Speciale",
    description: "Cobertura generosa de pepperoni, queijo extra, orégano fresco e borda levemente crocante.",
    price: "R$ 58,90",
    time: "20-30 min",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 10,
    category: "bebidas",
    name: "Soda de Frutas Vermelhas",
    description: "Leve, refrescante e cítrica na medida certa para acompanhar burgers, pizzas e grelhados.",
    price: "R$ 16,90",
    time: "5 min",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 11,
    category: "bebidas",
    name: "Limonada da Brasa",
    description: "Limonada cremosa com hortelã fresca e gelo batido, feita para cortar a intensidade da grelha.",
    price: "R$ 13,90",
    time: "5 min",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 12,
    category: "bebidas",
    name: "Tônica Golden Spice",
    description: "Água tônica, xarope especiado e cítricos selecionados para um drink sem álcool mais elegante.",
    price: "R$ 18,90",
    time: "5 min",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 13,
    category: "sobremesas",
    name: "Brownie Vulcão",
    description: "Brownie intenso, calda quente, crumble crocante e sorvete de baunilha para dividir sem culpa.",
    price: "R$ 21,90",
    time: "8-12 min",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 14,
    category: "sobremesas",
    name: "Cheesecake Caramelo Salgado",
    description: "Base amanteigada, creme leve e cobertura brilhante de caramelo salgado com flor de sal.",
    price: "R$ 22,90",
    time: "8-12 min",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 15,
    category: "sobremesas",
    name: "Mousse Noir",
    description: "Mousse aerada de chocolate meio amargo com nibs de cacau e ganache de café.",
    price: "R$ 18,90",
    time: "8-12 min",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=1200&q=80"
  }
];

const popularIds = [1, 8, 13];

const categoryFilters = document.querySelector("#categoryFilters");
const menuGrid = document.querySelector("#menuGrid");
const popularGrid = document.querySelector("#popularGrid");
const heroSlides = Array.from(document.querySelectorAll("[data-slide]"));
const heroDots = document.querySelector("#heroDots");
const heroPrev = document.querySelector("#heroPrev");
const heroNext = document.querySelector("#heroNext");
const navbar = document.querySelector(".navbar");

let activeCategory = "all";
let currentSlide = 0;
let heroAutoplayId;

function formatCategoryLabel(categoryId) {
  const match = categories.find((category) => category.id === categoryId);
  return match ? match.label : categoryId;
}

function renderPopular() {
  const popularProducts = popularIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  popularGrid.innerHTML = popularProducts
    .map(
      (product, index) => `
        <article class="popular-item ${index === 0 ? "popular-item--large" : ""} reveal is-visible">
          <img src="${product.image}" alt="${product.name}" data-fallback-image="${fallbackMenuImage}">
          <div class="popular-item__content">
            <span>
              <i class="fa-solid fa-fire"></i>
              ${index === 0 ? "campeão de pedidos" : formatCategoryLabel(product.category)}
            </span>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <strong>${product.price}</strong>
          </div>
        </article>
      `
    )
    .join("");
}

function renderFilters() {
  categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button
          class="filter-btn ${category.id === activeCategory ? "is-active" : ""}"
          type="button"
          data-category="${category.id}"
          aria-pressed="${category.id === activeCategory}"
        >
          <i class="${category.icon}"></i>
          ${category.label}
        </button>
      `
    )
    .join("");
}

function renderProducts() {
  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);

  menuGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="menu-card reveal is-visible">
          <div class="menu-card__media">
            <span class="menu-card__tag">
              <i class="fa-solid fa-fire"></i>
              ${formatCategoryLabel(product.category)}
            </span>
            <img src="${product.image}" alt="${product.name}" data-fallback-image="${fallbackMenuImage}">
          </div>

          <div class="menu-card__content">
            <div class="menu-card__top">
              <h3>${product.name}</h3>
              <span class="menu-card__price">${product.price}</span>
            </div>

            <p>${product.description}</p>

            <div class="menu-card__meta">
              <span>
                <i class="fa-regular fa-clock"></i>
                ${product.time}
              </span>
              <span>
                <i class="fa-solid fa-bag-shopping"></i>
                peça no delivery
              </span>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  setupImageFallbacks();
}

function handleFilterClick(event) {
  const button = event.target.closest("[data-category]");

  if (!button) {
    return;
  }

  activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
}

function setupRevealOnScroll() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function renderHeroDots() {
  if (!heroDots) {
    return;
  }

  heroDots.innerHTML = heroSlides
    .map(
      (_, index) => `
        <button
          class="hero-dot ${index === currentSlide ? "is-active" : ""}"
          type="button"
          data-dot-index="${index}"
          aria-label="Ir para o slide ${index + 1}"
          aria-pressed="${index === currentSlide}"
        ></button>
      `
    )
    .join("");
}

function showSlide(index) {
  if (!heroSlides.length) {
    return;
  }

  currentSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });

  renderHeroDots();
}

function startHeroAutoplay() {
  if (!heroSlides.length) {
    return;
  }

  clearInterval(heroAutoplayId);
  heroAutoplayId = window.setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

function setupHeroCarousel() {
  if (!heroSlides.length) {
    return;
  }

  renderHeroDots();
  showSlide(0);
  startHeroAutoplay();

  heroPrev?.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startHeroAutoplay();
  });

  heroNext?.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startHeroAutoplay();
  });

  heroDots?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-dot-index]");

    if (!button) {
      return;
    }

    showSlide(Number(button.dataset.dotIndex));
    startHeroAutoplay();
  });
}

function setupNavbarOnScroll() {
  if (!navbar) {
    return;
  }

  const updateNavbarState = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateNavbarState();
  window.addEventListener("scroll", updateNavbarState, { passive: true });
}

function setupImageFallbacks() {
  const images = document.querySelectorAll("img[data-fallback-image]");

  images.forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        if (image.src !== image.dataset.fallbackImage) {
          image.src = image.dataset.fallbackImage;
        }
      },
      { once: true }
    );
  });
}

renderPopular();
renderFilters();
renderProducts();
setupRevealOnScroll();
setupHeroCarousel();
setupNavbarOnScroll();
setupImageFallbacks();

categoryFilters.addEventListener("click", handleFilterClick);
