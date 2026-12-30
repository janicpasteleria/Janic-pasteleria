(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* Config                                                              */
  /* ------------------------------------------------------------------ */

  var WHATSAPP_NUMBER = "18644203336"; // +1 864 420 3336
  var CONTACT_EMAIL = "janic.pasteleria@gmail.com";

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
      image: "./assets/Alfajores1.jpeg" ,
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
      "menu.title": "Five things, done properly.",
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
      "contact.form.email": "Email",
      "contact.form.message": "What are you dreaming of?",
      "contact.form.submit": "Send message",
      "contact.form.note": "Sent straight to us on WhatsApp.",
      "footer.tagline": "Small-batch Peruvian desserts, baked in Greenville and delivered by hand.",
      "footer.explore": "Explore",
      "footer.sayHola": "Say hola",
      "footer.copyright": "© 2026 Janic · Hecho con cariño",
      "cart.title": "Your order",
      "cart.empty": "Your cart is empty. Add something sweet from the menu.",
      "cart.subtotal": "Subtotal",
      "cart.checkout": "Continue on WhatsApp",
      "cart.remove": "Remove",
      "modal.details": "Product details",
      "modal.addToCart": "Add to cart"
    },
    es: {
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
      "menu.title": "Cinco cosas, hechas bien.",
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
      "contact.form.email": "Correo",
      "contact.form.message": "¿Qué se te antoja?",
      "contact.form.submit": "Enviar mensaje",
      "contact.form.note": "Se envía directo a nuestro WhatsApp.",
      "footer.tagline": "Postres peruanos en lotes pequeños, horneados en Greenville y entregados a mano.",
      "footer.explore": "Explorar",
      "footer.sayHola": "Di hola",
      "footer.copyright": "© 2026 Janic · Hecho con cariño",
      "cart.title": "Tu pedido",
      "cart.empty": "Tu carrito está vacío. Agrega algo dulce de la carta.",
      "cart.subtotal": "Subtotal",
      "cart.checkout": "Continuar por WhatsApp",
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

  /* ------------------------------------------------------------------ */
  /* i18n rendering                                                       */
  /* ------------------------------------------------------------------ */

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.setAttribute("aria-current", btn.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
    renderProducts();
    renderReviews();
    renderCart();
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

  function renderProducts() {
    track.innerHTML = "";
    PRODUCTS.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML =
        '<div class="product-photo" data-open-modal="' + p.id + '">' +
          (p.image
            ? '<img src="' + p.image + '" alt="' + p.name[state.lang] + '" style="width:100%;height:100%;object-fit:cover;">'
            : PHOTO_ICON + "<span>" + p.photoCaption[state.lang] + "</span>") +
        "</div>" +
        '<div class="product-body">' +
          '<h3 data-open-modal="' + p.id + '">' + p.name[state.lang] + "</h3>" +
          "<p>" + p.desc[state.lang] + "</p>" +
          '<div class="product-footer">' +
            '<span class="product-price">' + fmtPrice(p.price) + "</span>" +
            '<button class="btn btn-solid btn-sm" data-add-to-cart="' + p.id + '">' + t("menu.addToCart") + "</button>" +
          "</div>" +
        "</div>";
      track.appendChild(card);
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

  document.querySelector(".carousel-arrow.prev").addEventListener("click", function () {
    track.scrollBy({ left: -340, behavior: "smooth" });
  });
  document.querySelector(".carousel-arrow.next").addEventListener("click", function () {
    track.scrollBy({ left: 340, behavior: "smooth" });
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
        var row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML =
          '<div class="cart-item-thumb">' + PHOTO_ICON + "</div>" +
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
    cartSubtotalEl.textContent = fmtPrice(cartTotal());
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
    lines.push((state.lang === "es" ? "Total estimado: " : "Estimated total: ") + fmtPrice(cartTotal()));
    return lines.join("\n");
  }

  cartCheckoutBtn.addEventListener("click", function () {
    if (!state.cart.length) return;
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
    modalState.productId = id;
    modalState.qty = 1;
    modalName.textContent = p.name[state.lang];
    modalDesc.textContent = p.desc[state.lang];
    modalPhoto.innerHTML = PHOTO_ICON + "<span>" + p.photoCaption[state.lang] + "</span>";
    qtyValueEl.textContent = "1";
    modalPrice.textContent = fmtPrice(p.price);
    modal.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
  }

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
    var email = document.getElementById("contactEmail").value.trim();
    var message = document.getElementById("contactMessage").value.trim();
    if (!name || !message) return;

    var msg =
      (state.lang === "es" ? "Hola, soy " : "Hi, I'm ") + name + ". " + message +
      (email ? (state.lang === "es" ? "\n\nMi correo: " : "\n\nMy email: ") + email : "");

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

  /* ------------------------------------------------------------------ */
  /* Init                                                                 */
  /* ------------------------------------------------------------------ */

  document.getElementById("cartToggleIcon").innerHTML = BAG_ICON;
  document.getElementById("navToggleIcon").innerHTML = MENU_ICON;

  applyTranslations();
})();
