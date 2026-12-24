const whatsappPhoneNumber = "5511955094643";

const products = {
  "cacheado-premium": {
    name: "Cacheado Premium",
    image: "assets/cacheado-premium-01.webp",
    detailImage: "assets/cacheado-premium-02.webp",
    gallery: [
      {
        src: "assets/cacheado-premium-01.webp",
        alt: "Modelo com cabelos cacheados longos e definidos, usando blusa branca",
        caption: "Cachos definidos — capa",
      },
      {
        src: "assets/cacheado-premium-02.webp",
        alt: "Modelo com cabelo cacheado volumoso, usando robe branco",
        caption: "Volume e definição",
      },
      {
        src: "assets/cacheado-premium-03.webp",
        alt: "Modelo com cabelo cacheado volumoso e definido",
        caption: "Cachos naturais",
      },
      {
        src: "assets/cacheado-premium-04.webp",
        alt: "Modelo com cabelos cacheados longos e naturais",
        caption: "Cachos longos",
      },
    ],
    intro: "Cachos encorpados que valorizam o volume e a textura natural.",
    specifications: [
      "Cabelo 100% humano",
      "Textura cacheada com volume natural",
      "Comprimentos disponíveis: 50 cm, 60 cm e 70 cm",
      "Opções de peso: 100 g, 150 g e 200 g",
      "Seleção cuidadosa para um resultado natural",
    ],
    description: "Uma textura cacheada para quem busca definição e volume. Nossa equipe pode orientar na escolha de comprimento e quantidade para o efeito desejado.",
  },
  "moreno-natural": {
    name: "Moreno Natural",
    image: "assets/hair-moreno-01.webp",
    detailImage: "assets/hair-moreno-02.webp",
    gallery: [
      {
        src: "assets/hair-moreno-01.webp",
        alt: "Modelo com cabelos longos em tom moreno escuro e ondas naturais",
        caption: "Moreno natural — capa",
      },
      {
        src: "assets/hair-moreno-02.webp",
        alt: "Modelo com cabelos morenos longos e volumosos",
        caption: "Volume natural",
      },
      {
        src: "assets/hair-moreno-03.webp",
        alt: "Modelo com cabelos escuros ondulados e compridos",
        caption: "Ondas morenas",
      },
      {
        src: "assets/hair-moreno-04.webp",
        alt: "Modelo com cabelos castanho-escuros e ondas definidas",
        caption: "Tom castanho-escuro",
      },
    ],
    intro: "Cabelos em tons escuros com brilho e movimento natural.",
    specifications: [
      "Cabelo 100% humano",
      "Tonalidade morena escura",
      "Comprimentos disponíveis: 50 cm, 60 cm e 70 cm",
      "Opções de peso: 100 g, 150 g e 200 g",
      "Seleção cuidadosa para um resultado natural",
    ],
    description: "Conheça os tons morenos da FioLovers. Consulte nossa equipe para encontrar o comprimento e a quantidade ideais para o resultado que você deseja.",
  },
  "moreno-iluminado": {
    name: "Moreno Iluminado",
    image: "assets/hair-moreno-iluminado-01.webp",
    detailImage: "assets/hair-moreno-iluminado-02.webp",
    gallery: [
      {
        src: "assets/hair-moreno-iluminado-01.webp",
        alt: "Modelo com cabelos castanhos longos e mechas iluminadas",
        caption: "Moreno iluminado — capa",
      },
      {
        src: "assets/hair-moreno-iluminado-02.webp",
        alt: "Modelo com cabelos castanhos e reflexos claros",
        caption: "Reflexos iluminados",
      },
      {
        src: "assets/hair-moreno-iluminado-03.webp",
        alt: "Modelo com cabelos morenos longos e mechas douradas",
        caption: "Mechas douradas",
      },
      {
        src: "assets/hair-moreno-iluminado-04.webp",
        alt: "Modelo com cabelos castanhos iluminados e ondas naturais",
        caption: "Ondas iluminadas",
      },
    ],
    intro: "Tons castanhos com mechas claras para um visual iluminado.",
    specifications: [
      "Cabelo 100% humano",
      "Tonalidade morena com mechas iluminadas",
      "Comprimentos disponíveis: 50 cm, 60 cm e 70 cm",
      "Opções de peso: 100 g, 150 g e 200 g",
      "Seleção cuidadosa para um resultado natural",
    ],
    description: "Mechas claras sobre uma base morena para dar luz e dimensão ao visual. Converse com nossa equipe para consultar as opções de comprimento e quantidade.",
  },
  "loiro-premium": {
    name: "Loiro Premium",
    image: "assets/hair-loiro-01.webp",
    detailImage: "assets/hair-loiro-02.webp",
    gallery: [
      {
        src: "assets/hair-loiro-01.webp",
        alt: "Modelo com cabelos loiros longos e ondulados",
        caption: "Loiro Premium — capa",
      },
      {
        src: "assets/hair-loiro-02.webp",
        alt: "Modelo com cabelos loiros claros e ondas definidas",
        caption: "Loiro claro",
      },
      {
        src: "assets/hair-loiro-03.webp",
        alt: "Modelo com cabelos loiros dourados e longos",
        caption: "Loiro dourado",
      },
      {
        src: "assets/hair-loiro-04.webp",
        alt: "Modelo com cabelos loiros volumosos e naturais",
        caption: "Volume loiro",
      },
    ],
    intro: "Cabelos loiros com movimento e tons luminosos.",
    specifications: [
      "Cabelo 100% humano",
      "Tonalidade loira",
      "Comprimentos disponíveis: 50 cm, 60 cm e 70 cm",
      "Opções de peso: 100 g, 150 g e 200 g",
      "Seleção cuidadosa para um resultado natural",
    ],
    description: "Explore os tons loiros disponíveis e fale com nossa equipe para escolher o comprimento e a quantidade que combinam com seu visual.",
  },
  "ruivo-premium": {
    name: "Ruivo Premium",
    image: "assets/hair-ruivo-01.webp",
    detailImage: "assets/hair-ruivo-02.webp",
    gallery: [
      {
        src: "assets/hair-ruivo-01.webp",
        alt: "Modelo com cabelos ruivos acobreados longos",
        caption: "Ruivo Premium — capa",
      },
      {
        src: "assets/hair-ruivo-02.webp",
        alt: "Modelo com cabelos ruivos naturais e volumosos",
        caption: "Ruivo natural",
      },
      {
        src: "assets/hair-ruivo-03.webp",
        alt: "Modelo com cabelos ruivos longos em tom acobreado",
        caption: "Tom acobreado",
      },
    ],
    intro: "Tons ruivos marcantes com brilho e movimento natural.",
    specifications: [
      "Cabelo 100% humano",
      "Tonalidade ruiva acobreada",
      "Comprimentos disponíveis: 50 cm, 60 cm e 70 cm",
      "Opções de peso: 100 g, 150 g e 200 g",
      "Seleção cuidadosa para um resultado natural",
    ],
    description: "Uma seleção de tons ruivos para realçar seu visual. Consulte nossa equipe para verificar comprimento, quantidade e valor.",
  },
};

const params = new URLSearchParams(window.location.search);
const productSlug = params.get("produto");
const product = Object.prototype.hasOwnProperty.call(products, productSlug) ? products[productSlug] : undefined;
const productContent = document.querySelector(".product-content");
const errorMessage = document.querySelector(".product-error");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

if (!product) {
  document.title = "Produto não encontrado | FioLovers";
  errorMessage.hidden = false;
} else {
  productContent.hidden = false;
  document.title = `${product.name} | FioLovers`;
  document.querySelector('meta[name="description"]').content = product.intro;
  document.querySelector(".breadcrumb-product").textContent = product.name;
  document.querySelector("#product-name").textContent = product.name;
  document.querySelector(".product-intro").textContent = product.intro;
  document.querySelector(".detail-price").textContent = "Consulte o preço pelo WhatsApp conforme o comprimento e a quantidade escolhidos.";
  document.querySelector(".detail-care-copy").textContent = product.description;

  const galleryImages = product.gallery || [
    { src: product.image, alt: `${product.name} — vista completa`, caption: "Vista completa" },
    { src: product.detailImage, alt: `${product.name} — detalhe da textura`, caption: "Detalhe da textura" },
    { src: "assets/hero-model.webp", alt: "Inspiração da coleção FioLovers", caption: "Inspiração da coleção" },
  ];
  const mainImage = document.querySelector(".gallery-main-image");
  const galleryCaption = document.querySelector(".gallery-caption");
  const thumbnailContainer = document.querySelector(".gallery-thumbnails");

  galleryImages.forEach((image, index) => {
    const thumbnail = document.createElement("button");
    const thumbnailImage = document.createElement("img");
    const thumbnailLabel = document.createElement("span");
    thumbnail.type = "button";
    thumbnail.className = "gallery-thumbnail";
    thumbnail.setAttribute("aria-label", image.caption);
    thumbnail.setAttribute("aria-pressed", String(index === 0));
    thumbnailImage.src = image.src;
    thumbnailImage.alt = "";
    thumbnailLabel.textContent = image.caption;
    thumbnail.append(thumbnailImage, thumbnailLabel);
    thumbnail.addEventListener("click", () => {
      mainImage.src = image.src;
      mainImage.alt = image.alt;
      galleryCaption.textContent = image.caption;
      thumbnailContainer.querySelectorAll(".gallery-thumbnail").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === thumbnail));
      });
    });
    thumbnailContainer.append(thumbnail);
  });

  mainImage.src = galleryImages[0].src;
  mainImage.alt = galleryImages[0].alt;
  galleryCaption.textContent = galleryImages[0].caption;

  const selectedOptions = { length: "50 cm", weight: "100 g" };
  const buildOptions = (container, values, optionName, selectedValue) => {
    values.forEach((value) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "product-option";
      option.textContent = value;
      option.setAttribute("aria-pressed", String(value === selectedValue));
      option.addEventListener("click", () => {
        selectedOptions[optionName] = value;
        container.querySelectorAll(".product-option").forEach((item) => {
          item.setAttribute("aria-pressed", String(item === option));
        });
        updateOrderLink();
      });
      container.append(option);
    });
  };

  const orderLink = document.querySelector(".whatsapp-order");
  const updateOrderLink = () => {
    const message = `Olá! Gostaria de consultar o preço do cabelo ${product.name}, com ${selectedOptions.length} e ${selectedOptions.weight}.`;
    orderLink.href = `https://wa.me/${whatsappPhoneNumber}?text=${encodeURIComponent(message)}`;
  };

  buildOptions(document.querySelector(".length-options"), ["50 cm", "60 cm", "70 cm"], "length", selectedOptions.length);
  buildOptions(document.querySelector(".weight-options"), ["100 g", "150 g", "200 g"], "weight", selectedOptions.weight);
  product.specifications.forEach((specification) => {
    const item = document.createElement("li");
    item.textContent = specification;
    document.querySelector(".specification-list").append(item);
  });
  updateOrderLink();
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
