/*
  Interacciones de Cami Clothing.
  Las fichas editables del catálogo están en catalogo.js.
*/
(() => {
  "use strict";

  // Configuración general y formato de precios
  const catalogo = window.CAMI_CATALOGO_API;
  const productos = catalogo?.productos || window.CAMI_CATALOGO || [];
  const numeroWhatsApp = "5491122905935";
  const talles = ["XS", "S", "M", "L", "XL", "XXL"];
  const moneda = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const porId = id => catalogo?.porId(id) || productos.find(producto => producto.id === id);
  const precioTexto = precio => Number.isFinite(precio) ? moneda.format(precio) : "";
  const whatsapp = mensaje => "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(mensaje);
  const escapar = texto => String(texto ?? "").replace(/[&<>"']/g, caracter => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[caracter]);
  const tipos = pieza => catalogo?.nombreCorte(pieza.corte) || "Clásica";
  const colores = pieza => catalogo?.colores(pieza) || [];
  const colorInicial = pieza => colores(pieza).find(opcion => opcion.color === pieza.color)?.color ||
    colores(pieza)[0]?.color || pieza.color;

  // Una ruta ausente muestra su propio aviso y nunca la foto de otro color.
  const marcadorFoto = texto => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
    '<rect width="400" height="500" fill="#e6e6e4"/>' +
    '<path d="M154 162l-29 18-24 43 36 22 14-22v77h98v-77l14 22 36-22-24-43-29-18q-46 29-92 0z" fill="none" stroke="#858583" stroke-width="5" stroke-linejoin="round"/>' +
    '<text x="200" y="350" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" fill="#565654">' + texto + '</text></svg>'
  );
  const fotoCargando = marcadorFoto("Cargando foto");
  const fotoPendiente = marcadorFoto("Foto pendiente");
  const solicitudesFoto = new WeakMap();
  const cargarFoto = (ruta, alCargar, alFallar) => {
    if (!ruta) { alFallar(); return; }
    const recurso = new Image();
    recurso.onload = alCargar;
    recurso.onerror = alFallar;
    recurso.src = ruta;
  };
  const mostrarFoto = (imagen, ruta, descripcion, alFallar = () => {}) => {
    const solicitud = {};
    solicitudesFoto.set(imagen, solicitud);
    const vigente = () => solicitudesFoto.get(imagen) === solicitud;
    const pendiente = () => {
      if (!vigente()) return;
      imagen.onerror = null;
      imagen.src = fotoPendiente;
      imagen.alt = descripcion ? "Foto pendiente" : "";
      alFallar();
    };
    imagen.onerror = null;
    imagen.src = fotoCargando;
    imagen.alt = descripcion ? "Cargando foto" : "";
    cargarFoto(ruta, () => {
      if (!vigente()) return;
      imagen.onerror = pendiente;
      imagen.src = ruta;
      imagen.alt = descripcion;
    }, pendiente);
  };

  // Enlaces de contacto del encabezado, menú y personalización
  $$("[data-contact]").forEach(enlace => {
    enlace.href = whatsapp("Hola buenas, queria consultar...");
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
  });

  // Carrusel de presentación
  const slides = [
    { image: "-imagenes/hero-image.png", alt: "Remera blanca de algodón con diseño minimalista" },
    { image: "-imagenes/hero-image-2.png", alt: "Estilo urbano y prendas con personalidad" },
    { image: "-imagenes/hero-image-3.png", alt: "Remera de diseño con estilo propio" }
  ];
  let slideIndex = 0;
  let carouselTimer;
  const heroImage = $("#hero-image");
  const showSlide = index => {
    slideIndex = (index + slides.length) % slides.length;
    const slide = slides[slideIndex];
    if (heroImage) {
      heroImage.style.opacity = "0.35";
      window.setTimeout(() => { heroImage.src = slide.image; heroImage.alt = slide.alt; heroImage.style.opacity = "1"; }, 120);
    }
  };
  const startCarousel = () => {
    window.clearInterval(carouselTimer);
    if (!document.hidden) carouselTimer = window.setInterval(() => showSlide(slideIndex + 1), 3000);
  };
  showSlide(0);
  startCarousel();
  document.addEventListener("visibilitychange", startCarousel);

  // Menú móvil, abierto desde la izquierda
  const menu = $(".menu-toggle");
  const navMovil = $(".mobile-nav");
  const fondoMenu = $(".mobile-nav-backdrop");
  const abrirMenu = () => {
    navMovil.inert = false;
    document.body.classList.add("mobile-nav-open", "no-scroll");
    menu.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Cerrar menú");
    menu.focus();
  };
  const cerrarMenu = (devolverFoco = true) => {
    const estabaAbierto = !navMovil.inert;
    navMovil.inert = true;
    document.body.classList.remove("mobile-nav-open", "no-scroll");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Abrir menú");
    if (estabaAbierto && devolverFoco) menu.focus();
  };
  menu.addEventListener("click", () => navMovil.inert ? abrirMenu() : cerrarMenu());
  fondoMenu.addEventListener("click", () => cerrarMenu());
  navMovil.querySelectorAll("a").forEach(enlace => enlace.addEventListener("click", () => cerrarMenu(false)));
  document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && !navMovil.inert) cerrarMenu();
  });
  window.matchMedia("(min-width: 701px)").addEventListener("change", evento => { if (evento.matches) cerrarMenu(false); });

  // Tarjetas del catálogo y del carrusel, con los estilos originales
  const tarjeta = (producto, esClon = false, indiceDestacado = -1) => {
    const cortes = producto.corte.split("/").map(corte => tipos({ corte }).toLowerCase());
    const tipo = "Remera " + cortes.join("/") + " · " + producto.material;
    const accesibilidadClon = esClon ? ' aria-hidden="true"' : "";
    const focoClon = esClon ? ' tabindex="-1"' : "";
    const indiceCarrusel = indiceDestacado >= 0 ? ' data-featured-index="' + indiceDestacado + '"' : "";
    return '<article class="product-card"' + accesibilidadClon + '>' +
      '<button type="button" class="product-image" data-open="' + escapar(producto.id) + '"' + indiceCarrusel + ' aria-label="Ver ' + escapar(producto.nombre) + '"' + focoClon + '>' +
      '<img src="' + escapar(producto.imagen) + '" alt="' + escapar(producto.nombre) + '" loading="lazy"></button>' +
      '<div class="product-info"><div class="product-info-top"><h3>' + escapar(producto.nombre) + '</h3>' +
      '<span class="product-price">' + precioTexto(producto.precio) + '</span></div><p class="product-type">' + escapar(tipo) + '</p>' +
      '<button type="button" class="product-buy" data-open="' + escapar(producto.id) + '"' + indiceCarrusel + focoClon + '>Sumar al pedido <span aria-hidden="true">＋</span></button></div></article>';
  };

  // Carrusel infinito con diez destacados, avance automático y flechas
  const rail = $("#featured-rail");
  const anteriorDestacado = $("#featured-prev");
  const siguienteDestacado = $("#featured-next");
  const productosDestacados = catalogo?.destacados(10) || [];
  const cantidadDestacados = productosDestacados.length;
  const inicioOriginales = cantidadDestacados;
  const tarjetasOriginales = productosDestacados.map((producto, indice) => tarjeta(producto, false, indice)).join("");
  // Las copias ocultas para teclado y lectores de pantalla cierran el ciclo sin saltos visibles.
  const tarjetasClon = productosDestacados.map((producto, indice) => tarjeta(producto, true, indice)).join("");
  rail.innerHTML = tarjetasClon + tarjetasOriginales + tarjetasClon;
  const tarjetasDestacadas = [...rail.querySelectorAll(".product-card")];

  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  let destinos = [];
  let indiceDestacado = 0;
  let desplazando = false;
  let finDesplazamiento;
  let relojDestacados;
  let centroVisualActivo = -1;

  const destinoCercano = () => destinos.reduce((cercano, destino, indice) =>
    Math.abs(destino - rail.scrollLeft) < Math.abs(destinos[cercano] - rail.scrollLeft) ? indice : cercano, 0);
  const actualizarCentroVisual = indice => {
    if (indice === centroVisualActivo) return;
    tarjetasDestacadas.forEach((tarjetaActual, posicion) => {
      tarjetaActual.classList.toggle("is-center", posicion === indice);
    });
    centroVisualActivo = indice;
  };
  const normalizarIndice = indice => inicioOriginales +
    ((indice - inicioOriginales) % cantidadDestacados + cantidadDestacados) % cantidadDestacados;

  const calcularDestinos = () => {
    if (!tarjetasDestacadas.length) return;
    const limite = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const borde = rail.getBoundingClientRect().left;
    destinos = tarjetasDestacadas.map(tarjetaActual => {
      const rectangulo = tarjetaActual.getBoundingClientRect();
      const centro = rectangulo.left - borde + rail.scrollLeft + rectangulo.width / 2;
      return Math.min(limite, Math.max(0, centro - rail.clientWidth / 2));
    });
    window.clearTimeout(finDesplazamiento);
    desplazando = false;
    if (destinos.length && rail.dataset.iniciado !== "true") {
      const columnas = Number.parseInt(getComputedStyle(rail.parentElement).getPropertyValue("--featured-columns"), 10) || 5;
      indiceDestacado = inicioOriginales + Math.min(cantidadDestacados - 1, Math.round((columnas - 1) / 2));
      rail.dataset.iniciado = "true";
    } else {
      indiceDestacado = normalizarIndice(indiceDestacado);
    }
    rail.scrollLeft = destinos[indiceDestacado];
    actualizarCentroVisual(indiceDestacado);
    anteriorDestacado.disabled = siguienteDestacado.disabled = destinos.length < 2;
  };

  const moverDestacados = direccion => {
    if (cantidadDestacados < 2 || destinos.length < 2) return;
    const indiceActual = normalizarIndice(indiceDestacado);
    if (indiceActual !== indiceDestacado) rail.scrollLeft = destinos[indiceActual];
    const siguiente = indiceActual + direccion;
    indiceDestacado = siguiente;
    desplazando = true;
    rail.scrollTo({ left: destinos[siguiente], behavior: movimientoReducido.matches ? "auto" : "smooth" });
    if (movimientoReducido.matches) actualizarCentroVisual(siguiente);
    window.clearTimeout(finDesplazamiento);
    finDesplazamiento = window.setTimeout(() => {
      desplazando = false;
      const indiceNormalizado = normalizarIndice(siguiente);
      if (indiceNormalizado !== siguiente) {
        rail.scrollTo({ left: destinos[indiceNormalizado], behavior: "auto" });
      }
      indiceDestacado = indiceNormalizado;
      actualizarCentroVisual(indiceNormalizado);
    }, 850);
  };

  const iniciarDestacados = () => {
    window.clearInterval(relojDestacados);
    if (document.hidden || destinos.length < 2) return;
    relojDestacados = window.setInterval(() => {
      if (document.querySelector("dialog[open]") || rail.contains(document.activeElement)) return;
      moverDestacados(1);
    }, 3000);
  };
  const moverConFlecha = direccion => {
    moverDestacados(direccion);
    iniciarDestacados();
  };
  const permitirDesplazamientoManual = () => {
    window.clearTimeout(finDesplazamiento);
    desplazando = false;
    indiceDestacado = destinoCercano();
  };
  anteriorDestacado.addEventListener("click", () => moverConFlecha(-1));
  siguienteDestacado.addEventListener("click", () => moverConFlecha(1));
  rail.addEventListener("scroll", () => {
    const indice = destinoCercano();
    actualizarCentroVisual(indice);
    if (!desplazando) indiceDestacado = indice;
  }, { passive: true });
  rail.addEventListener("pointerdown", permitirDesplazamientoManual, { passive: true });
  rail.addEventListener("wheel", () => {
    permitirDesplazamientoManual();
    iniciarDestacados();
  }, { passive: true });
  rail.addEventListener("pointerleave", iniciarDestacados);
  rail.addEventListener("focusout", iniciarDestacados);
  document.querySelectorAll("dialog").forEach(dialogo => dialogo.addEventListener("close", iniciarDestacados));
  document.addEventListener("visibilitychange", iniciarDestacados);
  window.addEventListener("resize", () => {
    calcularDestinos();
    iniciarDestacados();
  });
  calcularDestinos();
  iniciarDestacados();

  // En móvil se muestran cuatro prendas por página y en pantallas mayores, ocho.
  const vistaMovil = window.matchMedia("(max-width: 700px)");
  let cantidadPorPagina = vistaMovil.matches ? 4 : 8;
  let cantidadVisible = cantidadPorPagina;
  const grilla = $("#catalog-grid");
  const grillaCompartidas = $("#shared-grid");
  const mas = $("#load-more");
  const dibujarCatalogo = () => {
    const filtrados = catalogo?.individuales ||
      catalogo?.filtrar("normal") ||
      productos.filter(producto => producto.grupo !== "compartida");
    grilla.innerHTML = filtrados.slice(0, cantidadVisible).map(tarjeta).join("");
    mas.hidden = cantidadVisible >= filtrados.length;
  };
  const dibujarCompartidas = () => {
    const compartidas = catalogo?.compartidas ||
      catalogo?.filtrar("compartida") ||
      productos.filter(producto => producto.grupo === "compartida");
    grillaCompartidas.innerHTML = compartidas.map(tarjeta).join("");
  };
  mas.addEventListener("click", () => {
    cantidadVisible += cantidadPorPagina;
    dibujarCatalogo();
    if (mas.hidden) grilla.querySelector(".product-card:last-child .product-image")?.focus({ preventScroll: true });
  });
  vistaMovil.addEventListener("change", evento => {
    cantidadPorPagina = evento.matches ? 4 : 8;
    cantidadVisible = cantidadPorPagina;
    dibujarCatalogo();
  });
  dibujarCatalogo();
  dibujarCompartidas();

  // Detalle del producto, vista individual y colores
  const detalle = $("#product-dialog");
  const selectorTalle = $("#size-select");
  let ficha = null;
  let piezaActual = 0;
  let elecciones = [];
  const dibujarDetalle = () => {
    if (!ficha) return;
    const pieza = ficha.piezas[piezaActual];
    const seleccion = elecciones[piezaActual];
    const variante = colores(pieza).find(opcion => opcion.color === seleccion.color);
    $("#detail-title").textContent = ficha.nombre;
    $("#detail-type").textContent = (ficha.grupo === "compartida" ? "Compartidas · " : "") + "Remera " + tipos(pieza).toLowerCase();
    $("#detail-price").textContent = precioTexto(ficha.precio);
    const nota = $("#detail-note");
    nota.hidden = ficha.piezas.length < 2;
    nota.textContent = ficha.grupo === "compartida"
      ? "El pedido incluye todas las prendas. Elegí el talle de cada una."
      : "Usá las flechas para elegir una prenda.";

    mostrarFoto($("#detail-image"), variante?.imagen, ficha.nombre + " en " + seleccion.color);
    $("#piece-controls").hidden = ficha.piezas.length < 2;
    $("#piece-count").textContent = (piezaActual + 1) + " de " + ficha.piezas.length + " · " + pieza.nombre;
    $("#color-options").innerHTML = colores(pieza).map(opcion =>
      '<button type="button" class="color-choice" data-color="' + escapar(opcion.color) + '" aria-pressed="' +
      String(opcion.color === seleccion.color) + '">' + escapar(opcion.color) + '</button>'
    ).join("");
    selectorTalle.innerHTML = '<option value="">Elegí un talle</option>' +
      talles.map(talle => '<option value="' + talle + '">' + talle + '</option>').join("");
    selectorTalle.value = seleccion.talle;
    $("#detail-message").textContent = "";
  };
  const abrirDetalle = (id, productoDestacado = null) => {
    ficha = productoDestacado || porId(id);
    if (!ficha || !ficha.piezas.length) return;
    piezaActual = 0;
    elecciones = ficha.piezas.map(pieza => ({ color: colorInicial(pieza), talle: "" }));
    dibujarDetalle();
    detalle.showModal();
  };
  const moverPieza = direccion => {
    if (!ficha) return;
    piezaActual = (piezaActual + direccion + ficha.piezas.length) % ficha.piezas.length;
    dibujarDetalle();
  };
  $("#piece-prev").addEventListener("click", () => moverPieza(-1));
  $("#piece-next").addEventListener("click", () => moverPieza(1));
  $("#color-options").addEventListener("click", evento => {
    const boton = evento.target.closest("[data-color]");
    if (!boton || !ficha) return;
    elecciones[piezaActual].color = boton.dataset.color;
    dibujarDetalle();
    $$("#color-options button").find(item => item.dataset.color === boton.dataset.color)?.focus();
  });
  selectorTalle.addEventListener("change", () => {
    if (ficha) elecciones[piezaActual].talle = selectorTalle.value;
  });

  // Personalizador de remeras con vista previa en directo.
  const selectorBase = $("#base-picker-dialog");
  const personalizador = $("#customizer-dialog");
  const selectorCorteNombre = $("#custom-cut-name");
  const selectorColorPersonalizado = $$(".custom-color-choice");
  const archivoDiseno = $("#custom-design-file");
  const imagenDiseno = $("#custom-design-preview");
  const estadoDiseno = $("#custom-design-status");
  const mensajePersonalizador = $("#customizer-message");
  const imagenesCorte = Object.fromEntries($$(".base-cut-choice").map(boton =>
    [boton.dataset.baseCut, boton.querySelector("img").getAttribute("src")]));
  const imagenesEspalda = {
    clasica: "-imagenes/modelo-clasica-espalda.jpeg",
    entallada: "-imagenes/modelo-entallada-espalda.jpeg"
  };
  const nombreCorte = Object.fromEntries($$(".base-cut-choice").map(boton =>
    [boton.dataset.baseCut, boton.querySelector("span").textContent]));
  const selectorCaraDiseno = $$(".custom-placement-choice[data-custom-side]");
  const controlTamanoDiseno = $("#custom-design-size");
  const personalizacion = { corte: "clasica", color: "Blanco", talle: "", cara: "frente", archivo: null, urlDiseno: "", posicionX: 50, posicionY: 45, tamano: 34 };
  const zonaEstampa = { izquierda: 20, derecha: 80, arriba: 16, abajo: 90 };
  const limitarPosicionDiseno = () => {
    const vista = $("#custom-preview").getBoundingClientRect();
    const diseno = imagenDiseno.getBoundingClientRect();
    if (!vista.width || !vista.height || !diseno.width || !diseno.height) return;
    const mitadAncho = diseno.width / 2;
    const mitadAlto = diseno.height / 2;
    const minimoX = zonaEstampa.izquierda / 100 * vista.width + mitadAncho;
    const maximoX = zonaEstampa.derecha / 100 * vista.width - mitadAncho;
    const minimoY = zonaEstampa.arriba / 100 * vista.height + mitadAlto;
    const maximoY = zonaEstampa.abajo / 100 * vista.height - mitadAlto;
    personalizacion.posicionX = Math.max(minimoX, Math.min(maximoX, personalizacion.posicionX / 100 * vista.width)) / vista.width * 100;
    personalizacion.posicionY = Math.max(minimoY, Math.min(maximoY, personalizacion.posicionY / 100 * vista.height)) / vista.height * 100;
    imagenDiseno.style.left = personalizacion.posicionX + "%";
    imagenDiseno.style.top = personalizacion.posicionY + "%";
  };
  const actualizarLimiteTamanoDiseno = () => {
    if (!imagenDiseno.naturalWidth || !imagenDiseno.naturalHeight) return;
    const vista = $("#custom-preview").getBoundingClientRect();
    if (!vista.width || !vista.height) return;
    const anchoMaximo = zonaEstampa.derecha - zonaEstampa.izquierda;
    const altoMaximo = zonaEstampa.abajo - zonaEstampa.arriba;
    const maximo = Math.floor(Math.min(
      anchoMaximo,
      altoMaximo * vista.height / vista.width * imagenDiseno.naturalWidth / imagenDiseno.naturalHeight
    ));
    controlTamanoDiseno.max = String(Math.max(Number(controlTamanoDiseno.min), maximo));
    personalizacion.tamano = Math.min(personalizacion.tamano, Number(controlTamanoDiseno.max));
    imagenDiseno.style.width = personalizacion.tamano + "%";
    controlTamanoDiseno.value = personalizacion.tamano;
    limitarPosicionDiseno();
  };
  imagenDiseno.addEventListener("load", actualizarLimiteTamanoDiseno);
  window.addEventListener("resize", actualizarLimiteTamanoDiseno);
  const liberarScrollPersonalizador = () => {
    if (!selectorBase.open && !personalizador.open && navMovil.inert) document.body.classList.remove("no-scroll");
  };
  selectorBase.addEventListener("close", liberarScrollPersonalizador);
  personalizador.addEventListener("close", liberarScrollPersonalizador);
  const mostrarPersonalizacion = () => {
    const imagenBase = $("#custom-base-preview");
    const vistaTrasera = personalizacion.cara === "espalda";
    const rutaImagenBase = vistaTrasera ? imagenesEspalda[personalizacion.corte] : imagenesCorte[personalizacion.corte];
    if (rutaImagenBase) {
      imagenBase.src = rutaImagenBase;
    } else {
      imagenBase.removeAttribute("src");
    }
    imagenBase.alt = "Vista previa de la " + (vistaTrasera ? "espalda" : "parte frontal") + " de la remera " + nombreCorte[personalizacion.corte].toLowerCase();
    const vistaPersonalizada = $("#custom-preview");
    vistaPersonalizada.classList.toggle("is-black", personalizacion.color === "Negro");
    imagenDiseno.style.top = personalizacion.posicionY + "%";
    imagenDiseno.style.left = personalizacion.posicionX + "%";
    imagenDiseno.style.width = personalizacion.tamano + "%";
    controlTamanoDiseno.value = personalizacion.tamano;
    selectorCorteNombre.textContent = "Remera " + nombreCorte[personalizacion.corte].toLowerCase();
    selectorColorPersonalizado.forEach(boton => {
      boton.setAttribute("aria-pressed", String(boton.dataset.customColor === personalizacion.color));
    });
    selectorCaraDiseno.forEach(boton => {
      boton.setAttribute("aria-pressed", String(boton.dataset.customSide === personalizacion.cara));
    });
    const selectorTalle = $("#custom-size");
    if (personalizacion.corte === "entallada") {
      personalizacion.talle = "Talle único";
      selectorTalle.innerHTML = '<option value="Talle único" selected>Talle único</option>';
      selectorTalle.disabled = true;
    } else {
      selectorTalle.innerHTML = '<option value="">Elegí un talle</option>' +
        ["XS", "S", "M", "L", "XL", "XXL"].map(talle =>
          '<option value="' + talle + '"' + (personalizacion.talle === talle ? " selected" : "") + ">" + talle + "</option>"
        ).join("");
      if (personalizacion.talle === "Talle único") personalizacion.talle = "";
      selectorTalle.disabled = false;
    }
    selectorTalle.value = personalizacion.talle;
    imagenDiseno.hidden = !personalizacion.urlDiseno;
    if (personalizacion.urlDiseno) imagenDiseno.src = personalizacion.urlDiseno;
    else imagenDiseno.removeAttribute("src");
    $("#custom-preview-hint").hidden = Boolean(personalizacion.urlDiseno);
    actualizarLimiteTamanoDiseno();
  };
  $("#customize-open").addEventListener("click", () => {
    document.body.classList.add("no-scroll");
    selectorBase.showModal();
  });
  $$(".base-cut-choice").forEach(boton => boton.addEventListener("click", () => {
    personalizacion.corte = boton.dataset.baseCut;
    mostrarPersonalizacion();
    selectorBase.close();
    document.body.classList.add("no-scroll");
    personalizador.showModal();
  }));
  selectorColorPersonalizado.forEach(boton => boton.addEventListener("click", () => {
    personalizacion.color = boton.dataset.customColor;
    mostrarPersonalizacion();
  }));
  selectorCaraDiseno.forEach(boton => boton.addEventListener("click", () => {
    personalizacion.cara = boton.dataset.customSide;
    mostrarPersonalizacion();
  }));
  $("#custom-size").addEventListener("change", evento => {
    personalizacion.talle = evento.target.value;
  });
  controlTamanoDiseno.addEventListener("input", () => {
    personalizacion.tamano = Number(controlTamanoDiseno.value);
    mostrarPersonalizacion();
    limitarPosicionDiseno();
  });
  let arrastrandoDiseno = false;
  imagenDiseno.addEventListener("pointerdown", evento => {
    if (!personalizacion.urlDiseno) return;
    evento.preventDefault();
    arrastrandoDiseno = true;
    imagenDiseno.setPointerCapture(evento.pointerId);
  });
  imagenDiseno.addEventListener("pointermove", evento => {
    if (!arrastrandoDiseno) return;
    const vista = $("#custom-preview").getBoundingClientRect();
    personalizacion.posicionX = ((evento.clientX - vista.left) / vista.width) * 100;
    personalizacion.posicionY = ((evento.clientY - vista.top) / vista.height) * 100;
    limitarPosicionDiseno();
  });
  const terminarArrastre = evento => {
    if (!arrastrandoDiseno) return;
    arrastrandoDiseno = false;
    if (imagenDiseno.hasPointerCapture(evento.pointerId)) imagenDiseno.releasePointerCapture(evento.pointerId);
  };
  imagenDiseno.addEventListener("pointerup", terminarArrastre);
  imagenDiseno.addEventListener("pointercancel", terminarArrastre);
  archivoDiseno.addEventListener("change", () => {
    const archivo = archivoDiseno.files[0];
    mensajePersonalizador.textContent = "";
    if (!archivo) return;
    if (!archivo.type.startsWith("image/")) {
      if (personalizacion.urlDiseno) URL.revokeObjectURL(personalizacion.urlDiseno);
      personalizacion.archivo = null;
      personalizacion.urlDiseno = "";
      archivoDiseno.value = "";
      mostrarPersonalizacion();
      estadoDiseno.textContent = "El archivo debe ser una imagen.";
      return;
    }
    if (archivo.size > 10 * 1024 * 1024) {
      if (personalizacion.urlDiseno) URL.revokeObjectURL(personalizacion.urlDiseno);
      personalizacion.archivo = null;
      personalizacion.urlDiseno = "";
      archivoDiseno.value = "";
      mostrarPersonalizacion();
      estadoDiseno.textContent = "La imagen supera el límite de 10 MB.";
      return;
    }
    if (personalizacion.urlDiseno) URL.revokeObjectURL(personalizacion.urlDiseno);
    personalizacion.archivo = archivo;
    personalizacion.urlDiseno = URL.createObjectURL(archivo);
    estadoDiseno.textContent = archivo.name;
    mostrarPersonalizacion();
  });
  $("#customizer-back").addEventListener("click", () => {
    personalizador.close();
    selectorBase.showModal();
  });
  const cargarImagenCanvas = fuente => new Promise((resolve, reject) => {
    const imagen = new Image();
    imagen.onload = () => resolve(imagen);
    imagen.onerror = () => reject(new Error("No se pudo cargar una imagen para compartir."));
    imagen.src = fuente;
  });
  const dibujarImagenContenida = (contexto, imagen, ancho, alto) => {
    const escala = Math.min(ancho / imagen.naturalWidth, alto / imagen.naturalHeight);
    const anchoDibujado = imagen.naturalWidth * escala;
    const altoDibujado = imagen.naturalHeight * escala;
    const izquierda = (ancho - anchoDibujado) / 2;
    const arriba = (alto - altoDibujado) / 2;
    contexto.drawImage(imagen, izquierda, arriba, anchoDibujado, altoDibujado);
  };
  const crearImagenDiseño = async () => {
    const vistaTrasera = personalizacion.cara === "espalda";
    const rutaBase = vistaTrasera ? imagenesEspalda[personalizacion.corte] : imagenesCorte[personalizacion.corte];
    if (!rutaBase) throw new Error("No se encontró la imagen base.");
    const [imagenBase, imagenDisenoArchivo] = await Promise.all([
      cargarImagenCanvas(rutaBase),
      cargarImagenCanvas(personalizacion.urlDiseno)
    ]);
    const ancho = 700;
    const alto = 900;
    const canvas = document.createElement("canvas");
    canvas.width = ancho;
    canvas.height = alto;
    const contexto = canvas.getContext("2d");
    if (!contexto) throw new Error("No se pudo crear la imagen.");

    contexto.fillStyle = "#f4f1ea";
    contexto.fillRect(0, 0, ancho, alto);
    if (personalizacion.color === "Negro") contexto.filter = "invert(1) brightness(1.7)";
    dibujarImagenContenida(contexto, imagenBase, ancho, alto);
    contexto.filter = "none";

    const anchoDiseno = ancho * personalizacion.tamano / 100;
    const escalaDiseno = anchoDiseno / imagenDisenoArchivo.naturalWidth;
    const altoDiseno = imagenDisenoArchivo.naturalHeight * escalaDiseno;
    const posicionX = ancho * personalizacion.posicionX / 100;
    const posicionY = alto * personalizacion.posicionY / 100;
    contexto.drawImage(
      imagenDisenoArchivo,
      posicionX - anchoDiseno / 2,
      posicionY - altoDiseno / 2,
      anchoDiseno,
      altoDiseno
    );

    return new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob
        ? resolve(new File([blob], "diseno-cami-clothing.png", { type: "image/png" }))
        : reject(new Error("No se pudo generar la imagen.")),
      "image/png",
      1);
    });
  };
  $("#customizer-order").addEventListener("click", async () => {
    if (!personalizacion.talle) {
      mensajePersonalizador.textContent = "Elegí un talle para continuar.";
      $("#custom-size").focus();
      return;
    }
    if (!personalizacion.archivo) {
      mensajePersonalizador.textContent = "Cargá una imagen con el diseño que querés usar.";
      archivoDiseno.focus();
      return;
    }
    const nombreCortePedido = personalizacion.corte === "entallada" ? "Entallada" : "Clásica";
    const mensaje = "¡Hola! Me gustaría hacer una remera con:\n" +
      "Corte: " + nombreCortePedido + "\n" +
      "Color: " + personalizacion.color + "\n" +
      "Talle: " + personalizacion.talle + "\n" +
      "Lugar del diseño: " + (personalizacion.cara === "espalda" ? "Dorso" : "Frente");
    const avisoImagen = "IMPORTANTE: La imagen de referencia debe enviarse por mensaje separado.";
    mensajePersonalizador.textContent = avisoImagen;
    window.open(whatsapp(mensaje), "_blank", "noopener,noreferrer");
    window.alert(avisoImagen);

    try {
      const imagenDiseño = await crearImagenDiseño();
      const enlaceImagen = document.createElement("a");
      const urlImagen = URL.createObjectURL(imagenDiseño);
      enlaceImagen.href = urlImagen;
      enlaceImagen.download = imagenDiseño.name;
      document.body.appendChild(enlaceImagen);
      enlaceImagen.click();
      enlaceImagen.remove();
      setTimeout(() => URL.revokeObjectURL(urlImagen), 1000);
      mensajePersonalizador.textContent = avisoImagen + " Se descargó la foto de referencia.";
    } catch (error) {
      mensajePersonalizador.textContent = avisoImagen + " No se pudo descargar la foto automáticamente.";
    }
  });

  // Carrito guardado localmente y migración de pedidos anteriores
  const claveCarrito = "cami-cart";
  const seleccionInicial = pieza => ({ color: pieza.color, talle: "" });
  const normalizarCarrito = lista => {
    if (!Array.isArray(lista)) return [];
    return lista.flatMap(item => {
      if (!item || !Number.isInteger(item.qty) || item.qty < 1) return [];
      const id = catalogo?.idActual(item.id) || item.id;
      const producto = porId(id);
      if (!producto) return [];
      const indice = producto.grupo === "compartida" ? 0 :
        (Number.isInteger(item.pieza) && producto.piezas[item.pieza] ? item.pieza : 0);
      const piezas = producto.grupo === "compartida" ? producto.piezas : [producto.piezas[indice]];
      const selecciones = piezas.map((pieza, i) => {
        const anterior = item.selecciones?.[i] || {};
        const color = colores(pieza).some(opcion => opcion.color === anterior.color) ? anterior.color : pieza.color;
        const talle = talles.includes(anterior.talle || item.size) ? (anterior.talle || item.size) : "";
        return { color, talle };
      });
      return [{ id, pieza: indice, selecciones, qty: Math.min(item.qty, 99) }];
    });
  };
  const cargarCarrito = () => {
    try { return normalizarCarrito(JSON.parse(localStorage.getItem(claveCarrito) || "[]")); }
    catch { return []; }
  };
  let carrito = cargarCarrito();
  const guardarCarrito = () => {
    try { localStorage.setItem(claveCarrito, JSON.stringify(carrito)); }
    catch { /* El pedido sigue disponible durante esta sesión. */ }
  };
  const piezasDelItem = item => {
    const producto = porId(item.id);
    return producto.grupo === "compartida" ? producto.piezas : [producto.piezas[item.pieza]];
  };
  const identidad = item => JSON.stringify([item.id, item.pieza, item.selecciones]);
  const unidades = () => carrito.reduce((total, item) => total + item.qty, 0);
  const subtotal = () => carrito.reduce((total, item) => total + (porId(item.id).precio || 0) * item.qty, 0);
  const tienePrecioPendiente = () => carrito.some(item => !Number.isFinite(porId(item.id).precio));
  const dialogoCarrito = $("#cart-dialog");
  const dibujarCarrito = () => {
    $(".cart-count").textContent = unidades();
    $(".cart-trigger").setAttribute("aria-label", "Abrir carrito, " + unidades() + " unidades");
    const contenedor = $("#cart-items");
    if (!carrito.length) {
      contenedor.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>';
    } else {
      contenedor.innerHTML = carrito.map((item, indice) => {
        const producto = porId(item.id);
        const piezas = piezasDelItem(item);
        const opcionesTalle = piezas.map((pieza, i) =>
          '<label class="cart-size">' + escapar(pieza.nombre) +
          '<select data-cart-size="' + indice + '" data-piece="' + i + '">' +
          '<option value="">A coordinar</option>' + talles.map(talle =>
            '<option value="' + talle + '"' + (item.selecciones[i].talle === talle ? " selected" : "") + '>' + talle + '</option>'
          ).join("") + '</select></label>'
        ).join("");
        return '<article class="cart-line"><img data-cart-photo="' + indice + '" alt="">' +
          '<div><h3>' + escapar(producto.nombre) + '</h3>' +
          '<p>' + item.selecciones.map(s => escapar(s.color)).join(" / ") + '</p>' +
          '<p class="cart-photo-status" hidden>Foto pendiente</p>' +
          opcionesTalle + '<div class="quantity-control">' +
          '<button type="button" data-qty="' + indice + '" data-change="-1" aria-label="Quitar una unidad">−</button>' +
          '<span>' + item.qty + '</span><button type="button" data-qty="' + indice + '" data-change="1" aria-label="Agregar una unidad">＋</button></div>' +
          '<button type="button" class="remove-item" data-remove="' + indice + '">Quitar</button></div>' +
          '<strong class="line-price">' + precioTexto(Number.isFinite(producto.precio) ? producto.precio * item.qty : null) + '</strong></article>';
      }).join("");
    }
    contenedor.querySelectorAll("[data-cart-photo]").forEach(imagen => {
      const item = carrito[Number(imagen.dataset.cartPhoto)];
      const opciones = piezasDelItem(item).map((pieza, i) =>
        colores(pieza).find(opcion => opcion.color === item.selecciones[i].color));
      const estado = imagen.closest(".cart-line").querySelector(".cart-photo-status");
      const marcarPendiente = () => { estado.hidden = false; };
      mostrarFoto(imagen, opciones[0]?.imagen, "", marcarPendiente);
      opciones.slice(1).forEach(opcion => cargarFoto(opcion?.imagen, () => {}, marcarPendiente));
    });
    $("#cart-subtotal").textContent = carrito.length
      ? "Subtotal estimado: " + moneda.format(subtotal()) + (tienePrecioPendiente() ? " + precios a consultar" : "")
      : "Subtotal estimado: " + moneda.format(0);
    $("#checkout").disabled = !carrito.length;
    guardarCarrito();
  };
  const abrirCarrito = () => {
    dibujarCarrito();
    if (!dialogoCarrito.open) dialogoCarrito.showModal();
  };
  $("#add-to-cart").addEventListener("click", () => {
    if (!ficha) return;
    const indices = ficha.grupo === "compartida" ? ficha.piezas.map((_, i) => i) : [piezaActual];
    const faltante = indices.find(i => !elecciones[i].talle);
    if (faltante !== undefined) {
      piezaActual = faltante;
      dibujarDetalle();
      $("#detail-message").textContent = "Elegí un talle para esta prenda.";
      selectorTalle.focus();
      return;
    }
    const item = {
      id: ficha.id, pieza: ficha.grupo === "compartida" ? 0 : piezaActual,
      selecciones: indices.map(i => ({ ...elecciones[i] })), qty: 1
    };
    const existente = carrito.find(entrada => identidad(entrada) === identidad(item));
    if (existente) existente.qty = Math.min(99, existente.qty + 1);
    else carrito.push(item);
    detalle.close();
    abrirCarrito();
  });
  $(".cart-trigger").addEventListener("click", abrirCarrito);
  $("#cart-items").addEventListener("click", evento => {
    const cantidad = evento.target.closest("[data-qty]");
    const quitar = evento.target.closest("[data-remove]");
    if (cantidad) {
      const indice = Number.parseInt(cantidad.dataset.qty, 10);
      const cambio = Number(cantidad.dataset.change);
      if (!Number.isInteger(indice) || !carrito[indice] || !Number.isFinite(cambio)) return;
      carrito[indice].qty = Math.min(99, carrito[indice].qty + cambio);
      if (carrito[indice].qty < 1) {
        carrito = carrito.filter((_, posicion) => posicion !== indice);
      }
      dibujarCarrito();
    } else if (quitar) {
      const indice = Number.parseInt(quitar.dataset.remove, 10);
      if (!Number.isInteger(indice) || !carrito[indice]) return;
      carrito = carrito.filter((_, posicion) => posicion !== indice);
      dibujarCarrito();
    }
  });
  $("#cart-items").addEventListener("change", evento => {
    const selector = evento.target.closest("[data-cart-size]");
    if (!selector) return;
    const item = carrito[Number(selector.dataset.cartSize)];
    if (item?.selecciones[Number(selector.dataset.piece)]) {
      item.selecciones[Number(selector.dataset.piece)].talle = selector.value;
      guardarCarrito();
    }
  });
  $("#checkout").addEventListener("click", () => {
    if (!carrito.length) return;
    const lineas = carrito.map(item => {
      const producto = porId(item.id);
      const detalles = item.selecciones.map(s => s.color + ", talle " + (s.talle || "a coordinar")).join(" / ");
      return "• " + item.qty + " × " + producto.nombre + " (" + detalles + ") · " + precioTexto(producto.precio);
    });
    const mensaje = "¡Hola! Este es mi pedido:\n" + lineas.join("\n") +
      "\n\nSUBTOTAL ESTIMADO: " + moneda.format(subtotal()) + (tienePrecioPendiente() ? " + precios a consultar" : "") +
      "\nQuisiera coordinar disponibilidad, pago y entrega.";
    window.open(whatsapp(mensaje), "_blank", "noopener,noreferrer");
  });

  // Apertura de fichas y cierre de ventanas desde sus controles o el fondo
  document.addEventListener("click", evento => {
    const abrir = evento.target.closest("[data-open]");
    const cerrar = evento.target.closest("[data-close]");
    if (abrir) {
      const indiceDestacado = Number.parseInt(abrir.dataset.featuredIndex, 10);
      const productoDestacado = Number.isInteger(indiceDestacado)
        ? productosDestacados[indiceDestacado]
        : null;
      abrirDetalle(abrir.dataset.open, productoDestacado);
    }
    if (cerrar) document.getElementById(cerrar.dataset.close)?.close();
  });
  [detalle, dialogoCarrito].forEach(dialogo => dialogo.addEventListener("click", evento => {
    if (evento.target === dialogo) {
      const rect = dialogo.getBoundingClientRect();
      if (evento.clientX < rect.left || evento.clientX > rect.right || evento.clientY < rect.top || evento.clientY > rect.bottom) dialogo.close();
    }
  }));
  dibujarCarrito();
})();
