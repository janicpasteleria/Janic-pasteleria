(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* Config                                                              */
  /* ------------------------------------------------------------------ */

  var WHATSAPP_NUMBER = "18644203336"; // +1 864 420 3336
  var CONTACT_EMAIL = "janic.pasteleria@gmail.com";
  var SITE_URL = "https://janic-pasteleria.pages.dev/";

  var PHOTO_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="M21 15l-5-5-9 9"/></svg>';

  var BAG_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

  var MENU_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  /* ------------------------------------------------------------------ */
  /* Content: products                                                   */
  /* ------------------------------------------------------------------ */

  var PRODUCTS = [
    {
      id: "alfajores",
      price: 28,
      images: [
        "./assets/Alfajores1.jpeg",
        "./assets/Alfajores2.jpeg",
        "./assets/Alfajores3.jpeg"
      ],
      name: { en: "Alfajores", es: "Alfajores" },
      desc: {
        en: "Butter shortbread, manjar blanco, a snowfall of sugar.",
        es: "Galleta de mantequilla, manjar blanco y una nevada de azúcar."
      },
      photoCaption: {
        en: "Photo — alfajores dusted with sugar",
        es: "Foto — alfajores con azúcar impalpable"
      }
    },
    {
      id: "torta-chocolate",
      price: 75,
      images: [
        "./assets/Cake1.jpeg",
        "./assets/Cake2.jpeg",
        "./assets/Cake3.jpeg"
      ],
      name: { en: "Torta de Chocolate", es: "Torta de Chocolate" },
      desc: {
        en: "Dark, damp chocolate cake with a thin fudge glaze.",
        es: "Torta de chocolate húmeda y oscura con un baño fino de fudge."
      },
      photoCaption: {
        en: "Photo — sliced chocolate cake",
        es: "Foto — torta de chocolate en rebanadas"
      }
    },
    {
      id: "suspiro-limeno",
      price: 18,
      images: [
        "./assets/Suspiro1.jpg",
        "./assets/Suspiro2.jpg",
        "./assets/Suspiro3.jpg"
      ],
      name: { en: "Suspiro Limeño", es: "Suspiro Limeño" },
      desc: {
        en: "Caramel custard under a cloud of port meringue.",
        es: "Manjar acaramelado bajo una nube de merengue al oporto."
      },
      photoCaption: {
        en: "Photo — suspiro limeño in a jar",
        es: "Foto — suspiro limeño en un frasco"
      }
    },
    {
      id: "empanadas-dulces",
      price: 32,
      images: [
        "./assets/Empanadas1.jpg",
        "./assets/Empanadas2.jpg",
        "./assets/Empanadas3.jpg"
      ],
      name: { en: "Empanadas Dulces", es: "Empanadas Dulces" },
      desc: {
        en: "Flaky pastry, warm fruit and manjar filling.",
        es: "Masa hojaldrada con relleno tibio de fruta y manjar."
      },
      photoCaption: {
        en: "Photo — empanadas fresh from the oven",
        es: "Foto — empanadas recién horneadas"
      }
    },
    {
      id: "mazamorra-morada",
      price: 15,
      images: [
        "./assets/Mazamorra1.jpg",
        "./assets/Mazamorra2.jpeg"
      ],
      name: { en: "Mazamorra Morada", es: "Mazamorra Morada" },
      desc: {
        en: "Purple corn, dried fruit, clove and lime.",
        es: "Maíz morado, fruta seca, clavo y limón."
      },
      photoCaption: {
        en: "Photo — mazamorra morada in a bowl",
        es: "Foto — mazamorra morada en un tazón"
      }
    }
  ];

  /* ------------------------------------------------------------------ */
  /* Content: translations                                               */
  /* ------------------------------------------------------------------ */

  var REVIEWS = [
    {
      initial: "M",
      quote: {
        en: "The alfajores tasted exactly like the ones my abuela used to make. I ordered one box and went back for three.",
        es: "Los alfajores sabían igual a los que hacía mi abuela. Pedí una caja y volví por tres."
      },
      name: "Marisol R.",
      meta: { en: "Alfajores · ordered 4 times", es: "Alfajores · pedido 4 veces" }
    },
    {
      initial: "D",
      quote: {
        en: "Ordered the chocolate cake for my daughter's birthday. It arrived on time, still cool, and there was none left by nine.",
        es: "Pedí la torta de chocolate para el cumpleaños de mi hija. Llegó a tiempo, fresca, y a las nueve ya no quedaba nada."
      },
      name: "Daniel K.",
      meta: { en: "Torta de Chocolate · Greenville", es: "Torta de Chocolate · Greenville" }
    },
    {
      initial: "A",
      quote: {
        en: "I had never tried mazamorra morada. Janic explained it, sent a small tub, and now it lives in my fridge every week.",
        es: "Nunca había probado mazamorra morada. Janic me explicó, mandó una tina pequeña, y ahora vive en mi refri cada semana."
      },
      name: "Anne T.",
      meta: { en: "Mazamorra Morada · first order", es: "Mazamorra Morada · primer pedido" }
    }
  ];

  var I18N = {
    en: {
      "meta.title": "Janic · Peruvian desserts, made by hand in Greenville",
      "meta.description": "Janic is a small kitchen in Greenville keeping Peruvian family recipes alive — alfajores, suspiro limeño, mazamorra morada — baked in small batches and delivered the same week.",
      "aria.cart": "Cart",
      "aria.menu": "Menu",
      "aria.prev": "Previous",
      "aria.next": "Next",
      "aria.close": "Close",
      "aria.decrease": "Decrease",
      "aria.increase": "Increase",
      "banner.text": "Baked weekly in Greenville · Order via WhatsApp",
      "nav.home": "Home",
      "nav.purpose": "Our Purpose",
      "nav.menu": "Menu",
      "hero.eyebrow": "Peruvian desserts · hecho en casa",
      "hero.title": "Dulces peruanos, made slowly and by hand.",
      "hero.body": "Janic is a small kitchen keeping family recipes alive — alfajores, suspiro limeño, mazamorra morada — baked in small batches and delivered the same week.",
      "hero.ctaPrimary": "Get in touch",
      "hero.ctaSecondary": "See the menu",
      "purpose.eyebrow": "Our purpose",
      "purpose.title": "Three reasons this kitchen exists.",
      "purpose.card1Title": "Recipes, kept",
      "purpose.card1Body": "Written by hand in one family notebook, made the same way today.",
      "purpose.card2Title": "Easy to love",
      "purpose.card2Body": "Familiar portions and plain language — no need to know the tradition first.",
      "purpose.card3Title": "Honest things",
      "purpose.card3Body": "Whole milk, real purple corn, no shortcuts and nothing we cannot name.",
      "purpose.link": "Read our story →",
      "menu.eyebrow": "The menu",
      "menu.title": "House favorites",
      "menu.fullMenu": "Full menu",
      "menu.addToCart": "Add to cart",
      "reviews.eyebrow": "Reviews",
      "reviews.title": "What neighbors say.",
      "reviews.of5": "out of 5",
      "reviews.orders": "· 128 orders in Greenville",
      "contact.eyebrow": "Connect",
      "contact.title": "Ordering for something special?",
      "contact.body": "Birthdays, gifts, big trays for the office. Tell us what you need and we'll write back within a day.",
      "contact.whatsappLabel": "WhatsApp",
      "contact.form.name": "Your name",
      "contact.form.message": "What are you dreaming of?",
      "contact.form.submit": "Send message",
      "contact.form.note": "Opens WhatsApp with your message ready to send.",
      "footer.tagline": "Small-batch Peruvian desserts, baked in Greenville and delivered by hand.",
      "footer.explore": "Explore",
      "footer.sayHola": "Say hola",
      "footer.copyright": "© 2026 Janic · Hecho con cariño",
      "cart.title": "Your order",
      "cart.empty": "Your cart is empty. Add something sweet from the menu.",
      "cart.subtotal": "Subtotal",
      "cart.checkout": "Continue on WhatsApp",
      "cart.note": "Payment and availability are confirmed via chat.",
      "cart.remove": "Remove",
      "modal.details": "Product details",
      "modal.addToCart": "Add to cart"
    },
    es: {
      "meta.title": "Janic · Postres peruanos hechos a mano en Greenville",
      "meta.description": "Janic es una cocina pequeña en Greenville que mantiene vivas las recetas de familia — alfajores, suspiro limeño, mazamorra morada — horneados en lotes pequeños y entregados la misma semana.",
      "aria.cart": "Carrito",
      "aria.menu": "Menú",
      "aria.prev": "Anterior",
      "aria.next": "Siguiente",
      "aria.close": "Cerrar",
      "aria.decrease": "Disminuir",
      "aria.increase": "Aumentar",
      "banner.text": "Horneado cada semana en Greenville · Pide por WhatsApp",
      "nav.home": "Inicio",
      "nav.purpose": "Nuestro Propósito",
      "nav.menu": "Carta",
      "hero.eyebrow": "Postres peruanos · hecho en casa",
      "hero.title": "Dulces peruanos, hechos despacio y a mano.",
      "hero.body": "Janic es una cocina pequeña que mantiene vivas las recetas de familia — alfajores, suspiro limeño, mazamorra morada — hechos en lotes pequeños y entregados la misma semana.",
      "hero.ctaPrimary": "Escríbenos",
      "hero.ctaSecondary": "Ver la carta",
      "purpose.eyebrow": "Nuestro propósito",
      "purpose.title": "Tres razones por las que existe esta cocina.",
      "purpose.card1Title": "Recetas guardadas",
      "purpose.card1Body": "Escritas a mano en un cuaderno de familia, hechas igual hasta hoy.",
      "purpose.card2Title": "Fáciles de querer",
      "purpose.card2Body": "Porciones familiares y palabras claras — no hace falta conocer la tradición.",
      "purpose.card3Title": "Cosas honestas",
      "purpose.card3Body": "Leche entera, maíz morado de verdad, sin atajos y nada que no podamos nombrar.",
      "purpose.link": "Lee nuestra historia →",
      "menu.eyebrow": "La carta",
      "menu.title": "Favoritos de la casa",
      "menu.fullMenu": "Carta completa",
      "menu.addToCart": "Agregar al carrito",
      "reviews.eyebrow": "Reseñas",
      "reviews.title": "Lo que dicen los vecinos.",
      "reviews.of5": "de 5",
      "reviews.orders": "· 128 pedidos en Greenville",
      "contact.eyebrow": "Contacto",
      "contact.title": "¿Un pedido para algo especial?",
      "contact.body": "Cumpleaños, regalos, bandejas grandes para la oficina. Cuéntanos qué necesitas y te respondemos en un día.",
      "contact.whatsappLabel": "WhatsApp",
      "contact.form.name": "Tu nombre",
      "contact.form.message": "¿Qué se te antoja?",
      "contact.form.submit": "Enviar mensaje",
      "contact.form.note": "Abre WhatsApp con tu mensaje listo para enviar.",
      "footer.tagline": "Postres peruanos en lotes pequeños, horneados en Greenville y entregados a mano.",
      "footer.explore": "Explorar",
      "footer.sayHola": "Di hola",
      "footer.copyright": "© 2026 Janic · Hecho con cariño",
      "cart.title": "Tu pedido",
      "cart.empty": "Tu carrito está vacío. Agrega algo dulce de la carta.",
      "cart.subtotal": "Subtotal",
      "cart.checkout": "Continuar por WhatsApp",
      "cart.note": "El pago y la disponibilidad se confirman por chat.",
      "cart.remove": "Quitar",
      "modal.details": "Detalles del producto",
      "modal.addToCart": "Agregar al carrito"
    }
  };

  /* ------------------------------------------------------------------ */
  /* State                                                                */
  /* ------------------------------------------------------------------ */

  var state = {
    lang: localStorage.getItem("janic:lang") || "en",
    cart: JSON.parse(localStorage.getItem("janic:cart") || "[]")
  };

  function t(key) {
    return I18N[state.lang][key] || key;
  }

  function fmtPrice(n) {
    return "$" + n.toFixed(2);
  }

  function saveCart() {
    localStorage.setItem("janic:cart", JSON.stringify(state.cart));
  }

  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function productImages(p) {
    if (p.images && p.images.length) return p.images;
    if (p.image) return [p.image];
    return [];
  }

  /* ------------------------------------------------------------------ */
  /* i18n rendering                                                       */
  /* ------------------------------------------------------------------ */

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("meta.title");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });
    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.setAttribute("aria-current", btn.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
    renderProducts();
    renderReviews();
    renderCart();
    if (typeof modal !== "undefined" && modal && modal.classList.contains("is-open") && modalState.productId) {
      var openProduct = productById(modalState.productId);
      if (openProduct) {
        modalName.textContent = openProduct.name[state.lang];
        modalDesc.textContent = openProduct.desc[state.lang];
      }
    }
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("janic:lang", lang);
    applyTranslations();
  }

  /* ------------------------------------------------------------------ */
  /* Menu / carousel                                                      */
  /* ------------------------------------------------------------------ */

  var track = document.getElementById("menuTrack");
  var dotsWrap = document.getElementById("menuDots");
  var cardTimers = [];

  function clearCardTimers() {
    cardTimers.forEach(function (id) {
      window.clearInterval(id);
    });
    cardTimers = [];
  }

  function renderProducts() {
    clearCardTimers();
    track.innerHTML = "";
    PRODUCTS.forEach(function (p) {
      var imgs = productImages(p);
      var mediaHtml = imgs.length
        ? imgs.map(function (src, i) {
            return '<img src="' + src + '" alt="' + p.name[state.lang] + '"' + (i === 0 ? ' class="is-active"' : "") + ">";
          }).join("")
        : PHOTO_ICON + "<span>" + p.photoCaption[state.lang] + "</span>";
      var card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML =
        '<div class="product-photo' + (imgs.length ? " has-image" : "") + '" data-open-modal="' + p.id + '">' +
          mediaHtml +
        "</div>" +
        '<div class="product-body">' +
          '<h3 data-open-modal="' + p.id + '">' + p.name[state.lang] + "</h3>" +
          "<p>" + p.desc[state.lang] + "</p>" +
          '<div class="product-footer">' +
            '<span class="product-price">' + fmtPrice(p.price) + "</span>" +
            '<button type="button" class="btn-add-compact" data-add-to-cart="' + p.id + '" aria-label="' + t("menu.addToCart") + '" title="' + t("menu.addToCart") + '">+</button>' +
          "</div>" +
        "</div>";
      track.appendChild(card);

      if (imgs.length >= 2) {
        var slides = card.querySelectorAll(".product-photo img");
        var current = 0;
        var paused = false;

        card.addEventListener("mouseenter", function () { paused = true; });
        card.addEventListener("mouseleave", function () { paused = false; });

        cardTimers.push(window.setInterval(function () {
          if (paused) return;
          slides[current].classList.remove("is-active");
          current = (current + 1) % slides.length;
          slides[current].classList.add("is-active");
        }, 3500));
      }
    });
    buildDots();
  }

  function buildDots() {
    var visible = Math.max(1, Math.round(track.clientWidth / (track.firstElementChild ? track.firstElementChild.offsetWidth + 24 : 340)));
    var pages = Math.max(1, Math.ceil(PRODUCTS.length / visible));
    dotsWrap.innerHTML = "";
    for (var i = 0; i < pages; i++) {
      var dot = document.createElement("button");
      dot.setAttribute("aria-current", i === 0 ? "true" : "false");
      dot.addEventListener("click", function (idx) {
        return function () {
          scrollToPage(idx, pages);
        };
      }(i));
      dotsWrap.appendChild(dot);
    }
  }

  function scrollToPage(pageIndex, pages) {
    var maxScroll = track.scrollWidth - track.clientWidth;
    var target = pages <= 1 ? 0 : (maxScroll * pageIndex) / (pages - 1);
    track.scrollTo({ left: target, behavior: "smooth" });
  }

  function updateActiveDot() {
    var dots = dotsWrap.querySelectorAll("button");
    if (!dots.length) return;
    var maxScroll = track.scrollWidth - track.clientWidth;
    var ratio = maxScroll <= 0 ? 0 : track.scrollLeft / maxScroll;
    var idx = Math.round(ratio * (dots.length - 1));
    dots.forEach(function (d, i) {
      d.setAttribute("aria-current", i === idx ? "true" : "false");
    });
  }

  track.addEventListener("scroll", function () {
    window.requestAnimationFrame(updateActiveDot);
  });

  function carouselStep() {
    return track.firstElementChild ? track.firstElementChild.offsetWidth + 24 : 340;
  }

  document.querySelector(".carousel-arrow.prev").addEventListener("click", function () {
    track.scrollBy({ left: -carouselStep(), behavior: "smooth" });
  });
  document.querySelector(".carousel-arrow.next").addEventListener("click", function () {
    track.scrollBy({ left: carouselStep(), behavior: "smooth" });
  });

  window.addEventListener("resize", buildDots);

  /* ------------------------------------------------------------------ */
  /* Reviews                                                              */
  /* ------------------------------------------------------------------ */

  var reviewsGrid = document.getElementById("reviewsGrid");

  function renderReviews() {
    reviewsGrid.innerHTML = "";
    REVIEWS.forEach(function (r) {
      var card = document.createElement("article");
      card.className = "review-card";
      card.innerHTML =
        '<div class="stars">★★★★★</div>' +
        '<p class="quote">' + r.quote[state.lang] + "</p>" +
        '<div class="review-person">' +
          '<div class="review-avatar">' + r.initial + "</div>" +
          "<div><div class=\"name\">" + r.name + "</div><div class=\"meta\">" + r.meta[state.lang] + "</div></div>" +
        "</div>";
      reviewsGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Cart                                                                 */
  /* ------------------------------------------------------------------ */

  var cartToggle = document.getElementById("cartToggle");
  var cartDrawer = document.getElementById("cartDrawer");
  var cartClose = document.getElementById("cartClose");
  var drawerBackdrop = document.getElementById("drawerBackdrop");
  var cartItemsEl = document.getElementById("cartItems");
  var cartSubtotalEl = document.getElementById("cartSubtotal");
  var cartCountEl = document.getElementById("cartCount");
  var cartCheckoutBtn = document.getElementById("cartCheckout");

  function cartTotal() {
    return state.cart.reduce(function (sum, item) {
      var p = productById(item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  function cartCount() {
    return state.cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function addToCart(id, qty) {
    qty = qty || 1;
    var existing = state.cart.filter(function (i) { return i.id === id; })[0];
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: id, qty: qty });
    }
    saveCart();
    renderCart();
    openCart();
  }

  function changeQty(id, delta) {
    var item = state.cart.filter(function (i) { return i.id === id; })[0];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter(function (i) { return i.id !== id; });
    }
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    state.cart = state.cart.filter(function (i) { return i.id !== id; });
    saveCart();
    renderCart();
  }

  function renderCart() {
    var count = cartCount();
    cartCountEl.textContent = String(count);
    cartCountEl.hidden = count === 0;

    if (!state.cart.length) {
      cartItemsEl.innerHTML = '<p class="cart-empty">' + t("cart.empty") + "</p>";
    } else {
      cartItemsEl.innerHTML = "";
      state.cart.forEach(function (item) {
        var p = productById(item.id);
        if (!p) return;
        var imgs = productImages(p);
        var row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML =
          '<div class="cart-item-thumb' + (imgs.length ? " has-image" : "") + '">' +
            (imgs.length
              ? '<img src="' + imgs[0] + '" alt="' + p.name[state.lang] + '">'
              : PHOTO_ICON) +
          "</div>" +
          '<div class="cart-item-info">' +
            '<div class="name">' + p.name[state.lang] + "</div>" +
            '<div class="price">' + fmtPrice(p.price) + "</div>" +
            '<div class="cart-item-qty">' +
              '<button data-qty-minus="' + p.id + '">−</button>' +
              "<span>" + item.qty + "</span>" +
              '<button data-qty-plus="' + p.id + '">+</button>' +
            "</div>" +
            '<div class="cart-item-remove" data-remove="' + p.id + '">' + t("cart.remove") + "</div>" +
          "</div>";
        cartItemsEl.appendChild(row);
      });
    }
    var total = cartTotal();
    var isEmpty = !state.cart.length || total <= 0;
    cartSubtotalEl.textContent = fmtPrice(total);
    cartCheckoutBtn.disabled = isEmpty;
    cartCheckoutBtn.setAttribute("aria-disabled", isEmpty ? "true" : "false");
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
  }
  function closeCart() {
    cartDrawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
  }

  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  drawerBackdrop.addEventListener("click", function () {
    closeCart();
    closeModal();
  });

  cartItemsEl.addEventListener("click", function (e) {
    var minus = e.target.closest("[data-qty-minus]");
    var plus = e.target.closest("[data-qty-plus]");
    var remove = e.target.closest("[data-remove]");
    if (minus) changeQty(minus.getAttribute("data-qty-minus"), -1);
    if (plus) changeQty(plus.getAttribute("data-qty-plus"), 1);
    if (remove) removeFromCart(remove.getAttribute("data-remove"));
  });

  track.addEventListener("click", function (e) {
    var addBtn = e.target.closest("[data-add-to-cart]");
    var openBtn = e.target.closest("[data-open-modal]");
    if (addBtn) {
      addToCart(addBtn.getAttribute("data-add-to-cart"), 1);
    } else if (openBtn) {
      openModal(openBtn.getAttribute("data-open-modal"));
    }
  });

  function buildWhatsAppOrderMessage() {
    var lines = state.lang === "es" ? ["Hola, quisiera pedir:"] : ["Hi! I'd like to order:"];
    state.cart.forEach(function (item) {
      var p = productById(item.id);
      if (!p) return;
      lines.push("• " + item.qty + "x " + p.name[state.lang] + " (" + fmtPrice(p.price) + " " + (state.lang === "es" ? "c/u" : "each") + ")");
    });
    lines.push("");
    lines.push((state.lang === "es" ? "Subtotal estimado: " : "Estimated subtotal: ") + fmtPrice(cartTotal()));
    lines.push((state.lang === "es" ? "Pedido desde: " : "Ordered from: ") + SITE_URL);
    return lines.join("\n");
  }

  cartCheckoutBtn.addEventListener("click", function () {
    if (!state.cart.length || cartTotal() <= 0) return;
    var msg = buildWhatsAppOrderMessage();
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  /* ------------------------------------------------------------------ */
  /* Product modal                                                       */
  /* ------------------------------------------------------------------ */

  var modal = document.getElementById("productModal");
  var modalClose = document.getElementById("modalClose");
  var modalPhoto = document.getElementById("modalPhoto");
  var modalName = document.getElementById("modalName");
  var modalDesc = document.getElementById("modalDesc");
  var modalPrice = document.getElementById("modalPrice");
  var qtyValueEl = document.getElementById("qtyValue");
  var qtyMinusBtn = document.getElementById("qtyMinus");
  var qtyPlusBtn = document.getElementById("qtyPlus");
  var modalAddToCartBtn = document.getElementById("modalAddToCart");

  var modalState = { productId: null, qty: 1 };

  function openModal(id) {
    var p = productById(id);
    if (!p) return;
    var imgs = productImages(p);
    modalState.productId = id;
    modalState.qty = 1;
    modalName.textContent = p.name[state.lang];
    modalDesc.textContent = p.desc[state.lang];
    if (imgs.length) {
      modalPhoto.classList.add("has-image");
      var thumbsHtml = "";
      if (imgs.length > 1) {
        thumbsHtml =
          '<div class="modal-thumbs">' +
            imgs.map(function (src, i) {
              var label = p.name[state.lang] + " (" + (i + 1) + "/" + imgs.length + ")";
              return (
                '<button type="button" class="modal-thumb" data-img-index="' + i + '" aria-current="' + (i === 0 ? "true" : "false") + '" aria-label="' + label + '">' +
                  '<img src="' + src + '" alt="' + label + '">' +
                "</button>"
              );
            }).join("") +
          "</div>";
      }
      modalPhoto.innerHTML =
        '<div class="modal-photo-main">' +
          '<img src="' + imgs[0] + '" alt="' + p.name[state.lang] + '">' +
        "</div>" +
        thumbsHtml;
    } else {
      modalPhoto.classList.remove("has-image");
      modalPhoto.innerHTML = PHOTO_ICON + "<span>" + p.photoCaption[state.lang] + "</span>";
    }
    qtyValueEl.textContent = "1";
    modalPrice.textContent = fmtPrice(p.price);
    modal.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
  }

  modalPhoto.addEventListener("click", function (e) {
    var thumb = e.target.closest(".modal-thumb");
    if (!thumb) return;
    var idx = Number(thumb.getAttribute("data-img-index"));
    var p = productById(modalState.productId);
    if (!p) return;
    var imgs = productImages(p);
    if (!imgs[idx]) return;
    var mainImg = modalPhoto.querySelector(".modal-photo-main img");
    if (mainImg) {
      mainImg.src = imgs[idx];
      mainImg.alt = p.name[state.lang] + " (" + (idx + 1) + "/" + imgs.length + ")";
    }
    modalPhoto.querySelectorAll(".modal-thumb").forEach(function (btn, i) {
      btn.setAttribute("aria-current", i === idx ? "true" : "false");
    });
  });

  function closeModal() {
    modal.classList.remove("is-open");
    if (!cartDrawer.classList.contains("is-open")) {
      drawerBackdrop.classList.remove("is-open");
    }
  }

  function updateModalPrice() {
    var p = productById(modalState.productId);
    if (!p) return;
    modalPrice.textContent = fmtPrice(p.price * modalState.qty);
  }

  qtyMinusBtn.addEventListener("click", function () {
    if (modalState.qty > 1) modalState.qty--;
    qtyValueEl.textContent = String(modalState.qty);
    updateModalPrice();
  });
  qtyPlusBtn.addEventListener("click", function () {
    modalState.qty++;
    qtyValueEl.textContent = String(modalState.qty);
    updateModalPrice();
  });
  modalAddToCartBtn.addEventListener("click", function () {
    if (!modalState.productId) return;
    addToCart(modalState.productId, modalState.qty);
    closeModal();
  });
  modalClose.addEventListener("click", closeModal);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
      closeCart();
    }
  });

  /* ------------------------------------------------------------------ */
  /* Contact form → WhatsApp                                             */
  /* ------------------------------------------------------------------ */

  var contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("contactName").value.trim();
    var message = document.getElementById("contactMessage").value.trim();
    if (!name || !message) return;

    var msg =
      (state.lang === "es" ? "Hola, soy " : "Hi, I'm ") + name + ". " + message +
      "\n\n" + (state.lang === "es" ? "Enviado desde: " : "Sent from: ") + SITE_URL;

    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    contactForm.reset();
  });

  /* ------------------------------------------------------------------ */
  /* Language toggle + mobile nav                                        */
  /* ------------------------------------------------------------------ */

  document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang"));
    });
  });

  var navToggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");
  navToggle.addEventListener("click", function () {
    mobileNav.classList.toggle("is-open");
  });
  mobileNav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { mobileNav.classList.remove("is-open"); });
  });

  var siteHeader = document.getElementById("siteHeader");
  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 60);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* ------------------------------------------------------------------ */
  /* ScrollReveal                                                        */
  /* ------------------------------------------------------------------ */

  function initScrollReveal() {
    if (typeof window.ScrollReveal !== "function") return;
    var sr = window.ScrollReveal({
      origin: "bottom",
      distance: "24px",
      duration: 700,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      reset: false
    });
    sr.reveal(".hero-copy", { origin: "left", delay: 80 });
    sr.reveal(".hero-media", { origin: "right", delay: 160 });
    sr.reveal(".purpose .eyebrow, .purpose h2, .purpose .story-link", { interval: 70 });
    sr.reveal(".purpose-card", { interval: 100 });
    sr.reveal("#menu .section-head");
    sr.reveal("#menu .carousel");
    sr.reveal("#menu .product-card", { interval: 90, container: track });
    sr.reveal(".reviews .section-head");
    sr.reveal("#reviewsGrid .review-card", { interval: 100 });
    sr.reveal("#contact .contact-copy", { origin: "left" });
    sr.reveal("#contact .contact-form", { origin: "right", delay: 100 });
    sr.reveal(".site-footer .footer-grid > div", { interval: 90 });
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                 */
  /* ------------------------------------------------------------------ */

  document.getElementById("cartToggleIcon").innerHTML = BAG_ICON;
  document.getElementById("navToggleIcon").innerHTML = MENU_ICON;

  applyTranslations();
  initScrollReveal();
})();
