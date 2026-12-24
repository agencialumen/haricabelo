const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector(".search-panel");
const searchInput = document.querySelector("#catalog-search");
const searchForm = document.querySelector(".search-panel");
const productCards = [...document.querySelectorAll(".product-card")];
const emptyState = document.querySelector(".empty-state");
const carousel = document.querySelector(".promo-carousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll(".carousel-slide")];
  const dots = [...carousel.querySelectorAll(".carousel-dot")];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeSlide = 0;
  let rotationTimer;

  const showSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeSlide;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
      dots[slideIndex].setAttribute("aria-current", String(isActive));
    });
  };

  const scheduleRotation = () => {
    window.clearTimeout(rotationTimer);
    if (
      prefersReducedMotion
      || document.hidden
      || carousel.matches(":hover")
      || carousel.contains(document.activeElement)
    ) {
      return;
    }

    rotationTimer = window.setTimeout(() => {
      showSlide(activeSlide + 1);
      scheduleRotation();
    }, 5500);
  };

  carousel.querySelector(".carousel-previous").addEventListener("click", () => {
    showSlide(activeSlide - 1);
    scheduleRotation();
  });
  carousel.querySelector(".carousel-next").addEventListener("click", () => {
    showSlide(activeSlide + 1);
    scheduleRotation();
  });
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      scheduleRotation();
    });
  });
  carousel.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") window.clearTimeout(rotationTimer);
  });
  carousel.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") scheduleRotation();
  });
  carousel.addEventListener("focusin", () => window.clearTimeout(rotationTimer));
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) scheduleRotation();
  });
  document.addEventListener("visibilitychange", scheduleRotation);
  showSlide(0);
  scheduleRotation();
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }
});

searchToggle.addEventListener("click", () => {
  const isOpen = searchToggle.getAttribute("aria-expanded") === "true";
  searchToggle.setAttribute("aria-expanded", String(!isOpen));
  searchPanel.hidden = isOpen;
  if (!isOpen) searchInput.focus();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matches = card.dataset.search.toLocaleLowerCase("pt-BR").includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() === "") {
    productCards.forEach((card) => { card.hidden = false; });
    emptyState.hidden = true;
  }
});
