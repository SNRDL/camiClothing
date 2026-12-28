/*
  CATÁLOGO DE CAMI CLOTHING
  Cargá cada producto una sola vez en CAMI_CATALOGO con un id único,
  nombre, corte, grupo, precio e imagen.
  Las secciones se arman indicando IDs en CAMI_CATALOGO_IDS_INDIVIDUALES
  y CAMI_CATALOGO_IDS_COMPARTIDAS. Al mover un producto, actualizá su grupo
  y los IDs de sección correspondientes.

  Las rutas parten de index.html. grupo admite "normal" o "compartida".
  Un precio null muestra "Consultar precio".
  corte admite "clasica", "oversize" o "entallada" y elige una guía de referencia.
  Podés agregar guia: "-imagenes/mi-guia.svg" a una pieza para usar tu propia imagen.
  Cada pieza tiene su foto principal y puede incluir variantes de color.
  Las vistas individuales y las variantes deben usar -imagenes/-prendas-normales
  o -imagenes/-prendas-compartidas. Las variantes no deben apuntar a otra carpeta.
  En normales se elige una pieza. En compartidas se agregan todas al pedido.
*/
// Fuente única de todos los productos.
window.CAMI_CATALOGO = [
  {
    id: "normal-1", nombre: "Shadow Cap - Billie Eilish", grupo: "normal", corte: "clasica",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-1.jpeg",
    piezas: [
      { nombre: "Remera", color: "Negro", imagen: "-imagenes/-prendas-normales/img-1.jpeg" }
    ]
  },

  {
    id: "normal-2", nombre: "Silver Icon - Marilyn Monroe", grupo: "normal", corte: "clasica",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-2.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-2.jpeg" }
    ]
  },

  {
    id: "normal-5", nombre: "Michi Glitch", grupo: "normal", corte: "oversize",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-5.jpeg",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-5.jpeg" }
    ]
  },

  {
    id: "normal-4", nombre: "Fur Riot - Olivia Rodrigo", grupo: "normal", corte: "clasica",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-4.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-4.jpeg" }
    ]
  },

  {
    id: "normal-6", nombre: "That’s What She Said - Michael Scott", grupo: "normal", corte: "oversize",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-6.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-6.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-6-blanco.jpeg" }] }
    ]
  },

  {
    id: "normal-9", nombre: "Treat Your Girl Right", grupo: "normal", corte: "oversize",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-9.jpeg",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-9.jpeg", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-9-blanco.jpeg" }] }
    ]
  },

  {
    id: "normal-11", nombre: "Pixel Cat", grupo: "normal", corte: "clasica",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-11.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-11.jpeg" }
    ]
  },

  {
    id: "normal-13", nombre: "I Love Hot Nerds", grupo: "normal", corte: "entallada",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-13.png",
    piezas: [
      { nombre: "Remera", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-13.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-13-blanco.jpeg" }] }
    ]
  },

  {
    id: "normal-17", nombre: "Lip Split", grupo: "normal", corte: "clasica",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-17.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-17.jpeg" }
    ]
  },

  {
    id: "normal-19", nombre: "Gotic Heaven", grupo: "normal", corte: "oversize",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-19.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-19.png" }
    ]
  },
  {
    id: "normal-21", nombre: "Iconic", grupo: "normal", corte: "clasica",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-21.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-21.png" }
    ]
  },

  {
    id: "normal-22", nombre: "Rihanna muse", grupo: "normal", corte: "oversize",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-22.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-22.png" }
    ]
  },

  {
    id: "normal-23", nombre: "BILLIE", grupo: "normal", corte: "clasica",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-23.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-23.png" }
    ]
  },

  {
    id: "normal-24", nombre: "Billie Eilish - Retrato", grupo: "normal", corte: "clasica",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-24.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-24.png" }
    ]
  },

  {
    id: "normal-25", nombre: "Marilyn Icon", grupo: "normal", corte: "clasica",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-25.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-25.png" }
    ]
  },

  {
    id: "normal-26", nombre: "Seduce My Mind", grupo: "normal", corte: "clasica",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-26.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-26.png" }
    ]
  },

  {
    id: "normal-27", nombre: "Does This Shirt Make My Boobs Look Big?", grupo: "normal", corte: "entallada",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-27.png",
    piezas: [
      { nombre: "Remera", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-27.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-27-blanco.jpeg" }] }
    ]
  },


  {
    id: "normal-32", nombre: "Lord Kennedy", grupo: "normal", corte: "oversize",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-32.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-32.png" }
    ]
  },

  {
    id: "normal-33", nombre: "Lion Kennedy - Resident Evil", grupo: "normal", corte: "oversize",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-33.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-33.png" }
    ]
  },

  {
    id: "normal-34", nombre: "Leon S. Kennedy Do It Better", grupo: "normal", corte: "clasica",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-34.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-34.png" }
    ]
  },

  {
    id: "normal-35", nombre: "Guido Sardelli - Airbag", grupo: "normal", corte: "oversize",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-35.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-35.png" }
    ]
  },

  {
    id: "normal-36", nombre: "Rock Star - Guido Sardelli", grupo: "normal", corte: "oversize",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-36.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-36.png" }
    ]
  },

  {
    id: "normal-37", nombre: "The Baddest Argentina", grupo: "normal", corte: "entallada",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-37.jpeg",
    piezas: [
      { nombre: "Primera prenda", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-37.jpeg", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-37-blanco.jpeg" }] },
    ]
  },
  {
    id: "compartida-18", nombre: "Creeper / Enderman", grupo: "compartida", corte: "clasica",
    precio: null, imagen: "-imagenes/-prendas-compartidas/compartida-1.jpeg",
    piezas: [
      { nombre: "Creeper", corte: "clasica", color: "Verde", imagen: "-imagenes/-prendas-compartidas/compartida-1.jpeg" },
      { nombre: "Enderman", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-1-bis.jpeg" }
    ]
  },

  {
    id: "compartida-28", nombre: "I’m So Sexy / I’m Life", grupo: "compartida", corte: "oversize",
    precio: null, imagen: "-imagenes/-prendas-compartidas/compartida-2.jpeg",
    piezas: [
      { nombre: "I’m So Sexy", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-2.jpeg" },
      { nombre: "I’m Life", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-2-bis.jpeg" }
    ]
  },

  {
    id: "compartida-29", nombre: "You Are the / To My 3", grupo: "compartida", corte: "oversize",
    precio: null, imagen: "-imagenes/-prendas-compartidas/compartida-4.jpeg",
    piezas: [
      { nombre: "You Are the", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-4.jpeg" },
      { nombre: "To My 3", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-4-bis.jpeg" }
    ]
  },
  {
    id: "compartida-30", nombre: "I love my girlfriend / boyfriend", grupo: "compartida", corte: "oversize",
    precio: null, imagen: "-imagenes/-prendas-compartidas/compartida-5.jpeg",
    piezas: [
      { nombre: "I love my girlfriend", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-5.jpeg" },
      { nombre: "I love my boyfriend", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-5-bis.jpeg" }
    ]
  },
  {
    id: "compartida-12", nombre: "Jaguar", grupo: "compartida", corte: "oversize",
    precio: null, imagen: "-imagenes/-prendas-compartidas/compartida-3.jpeg",
    piezas: [
      { nombre: "Jaguar de espaldas", corte: "oversize", color: "Blanco", imagen: "-imagenes/-prendas-compartidas/compartida-3.jpeg", variantes: [{ color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-3-bis.jpeg" }] },
    ]
  },
];





// ----------------------------------------- ⬆️ ALOJAMIENTO DE PRENDAS ⬆️ ---------------------------------------------------------





window.CAMI_CATALOGO_IDS_INDIVIDUALES = [
  "normal-1", "normal-2", "normal-5", "normal-4", "normal-6",
  "normal-9", "normal-11", "normal-13", "normal-17", "normal-19",
  "normal-21", "normal-22", "normal-23", "normal-24", "normal-25",
  "normal-26", "normal-27", "normal-32", "normal-33", "normal-34",
  "normal-35", "normal-36", "normal-37","compartida-12"
];

window.CAMI_CATALOGO_IDS_COMPARTIDAS = [
  "compartida-18", "compartida-28", "compartida-29", "compartida-30",
];

window.CAMI_DESTACADAS = [
  { id: "compartida-18", imagen: "-imagenes/-destacadas-/1.jpeg" },
  { id: "normal-33", imagen: "-imagenes/-destacadas-/2.jpeg" },
  { id: "compartida-12", imagen: "-imagenes/-destacadas-/3.jpeg" },
  { id: "normal-37", imagen: "-imagenes/-destacadas-/4.jpeg" },
  { id: "normal-6", imagen: "-imagenes/-destacadas-/5.jpeg" }
];





// ----------------------------------------- ⬆️ CARGA DE PRENDAS POR SECCIÓN (CON ID DE PRENDA) ⬆️ ---------------------------------------------------------





//  ----------------------------------------- ⬇️ DESARROLLO ⬇️ --------------------------------------------------------------------------------------------





window.CAMI_IDS_ANTERIORES = {
  "buzo-soft-14": "normal-1",
  "buzo-soft-14-2": "normal-2",
  "buzo-soft-15": "normal-5",
  "buzo-soft-17": "normal-4",
  "buzo-soft-12": "normal-36",
  "buzo-soft-14-3": "normal-6",
  "buzo-soft-15-2": "normal-35",
  "buzo-soft-17-2": "normal-11",
  "buzo-soft-12-2": "normal-19",
  "buzo-soft-15-3": "normal-32",
  "buzo-soft-17-3": "normal-17",
  "buzo-soft-12-3": "normal-9",
  "buzo-soft-14-4": "normal-21",
  "buzo-soft-14-5": "normal-33",
  "buzo-soft-14-6": "normal-13",
  "buzo-soft-14-7": "normal-22",
  "buzo-soft-14-8": "normal-23",
  "buzo-soft-14-9": "normal-24",
  "buzo-soft-14-10": "normal-25",
  "buzo-soft-14-11": "normal-26",
  "buzo-soft-14-12": "normal-27",
  "buzo-soft-14-13": "normal-34",
  "buzo-soft-14-14": "normal-37"
};

(() => {
  "use strict";

  const cortes = {
    clasica: "Clásica",
    oversize: "Oversize",
    entallada: "Entallada"
  };

  const claveCorte = corte => {
    const clave = String(corte || "clasica")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
    return Object.hasOwn(cortes, clave) ? clave : "clasica";
  };

  const nombreCorte = corte => cortes[claveCorte(corte)] || cortes.clasica;

  const colores = pieza => {
    const opciones = [{ color: pieza?.color, imagen: pieza?.imagen }, ...(pieza?.variantes || [])];
    const unicos = new Map();

    opciones.forEach(opcion => {
      if (!opcion?.color) return;
      const clave = opcion.color.trim().toLowerCase();
      if (!unicos.has(clave)) unicos.set(clave, {
        color: opcion.color,
        imagen: opcion.imagen || pieza?.imagen
      });
    });

    const prioridad = color => {
      const nombre = color.trim().toLowerCase();
      return nombre === "negro" ? 0 : nombre === "blanco" ? 1 : 2;
    };

    return [...unicos.values()].sort((a, b) => prioridad(a.color) - prioridad(b.color));
  };

  const normalizarProducto = producto => {
    const piezas = (producto.piezas || []).map(pieza => {
      const normalizada = {
        ...pieza,
        corte: claveCorte(pieza.corte),
        imagen: pieza.imagen || producto.imagen
      };
      normalizada.variantes = (pieza.variantes || []).map(variante => ({
        ...variante,
        imagen: variante.imagen || normalizada.imagen
      }));
      return normalizada;
    });

    return {
      ...producto,
      corte: claveCorte(producto.corte || piezas[0]?.corte),
      piezas
    };
  };

  const normalizarProductos = lista => {
    if (!Array.isArray(lista)) {
      console.error("[Catálogo] CAMI_CATALOGO debe ser una lista.");
      return [];
    }
    const idsProductos = new Set();
    return lista.flatMap(producto => {
      if (!producto?.id) {
        console.error("[Catálogo] Se omitió una ficha sin id.");
        return [];
      }
      if (idsProductos.has(producto.id)) {
        console.error("[Catálogo] Se omitió el id duplicado: " + producto.id);
        return [];
      }
      if (!producto.nombre || !["normal", "compartida"].includes(producto.grupo) ||
          !["clasica", "oversize", "entallada"].includes(producto.corte) ||
          !producto.imagen || !Array.isArray(producto.piezas) || !producto.piezas.length) {
        console.error("[Catálogo] Se omitió " + producto.id + ": la ficha está incompleta.");
        return [];
      }
      if (producto.precio !== null && !Number.isFinite(producto.precio)) {
        console.error("[Catálogo] Se omitió " + producto.id + ": el precio debe ser numérico o null.");
        return [];
      }
      idsProductos.add(producto.id);
      return [normalizarProducto(producto)];
    });
  };

  const productos = normalizarProductos(window.CAMI_CATALOGO);
  window.CAMI_CATALOGO = productos;

  const porId = id => productos.find(producto => producto.id === id);
  const idsIndividuales = window.CAMI_CATALOGO_IDS_INDIVIDUALES;
  const idsCompartidas = window.CAMI_CATALOGO_IDS_COMPARTIDAS;
  const idsEnAmbasSecciones = new Set(
    (Array.isArray(idsIndividuales) ? idsIndividuales : [])
      .filter(id => Array.isArray(idsCompartidas) && idsCompartidas.includes(id))
  );
  idsEnAmbasSecciones.forEach(id => {
    console.error("[Catálogo] El ID " + id + " está en ambas secciones y se omitirá de las dos.");
  });
  const resolverSeccion = (nombre, ids, grupoEsperado) => {
    if (!Array.isArray(ids)) {
      console.error("[Catálogo] " + nombre + " debe ser una lista de IDs.");
      return [];
    }
    const incluidos = new Set();
    return ids.flatMap(id => {
      if (incluidos.has(id)) {
        console.error("[Catálogo] ID repetido en " + nombre + ": " + id);
        return [];
      }
      incluidos.add(id);
      if (idsEnAmbasSecciones.has(id)) return [];
      const producto = porId(id);
      if (!producto) {
        console.error("[Catálogo] No existe el producto " + id + " de " + nombre + ".");
        return [];
      }
      if (producto.grupo !== grupoEsperado) {
        console.warn("[Catálogo] Se sincronizó el grupo de " + id + " con " + nombre + ".");
      }
      producto.grupo = grupoEsperado;
      return [producto];
    });
  };
  const individuales = resolverSeccion(
    "CAMI_CATALOGO_IDS_INDIVIDUALES",
    idsIndividuales,
    "normal"
  );
  const compartidas = resolverSeccion(
    "CAMI_CATALOGO_IDS_COMPARTIDAS",
    idsCompartidas,
    "compartida"
  );
  const destacados = limite => (window.CAMI_DESTACADAS || []).slice(0, limite).flatMap(destacada => {
    const producto = porId(destacada.id);
    if (!producto) {
      console.error("[Catálogo] Se omitió el destacado sin producto: " + destacada.id);
      return [];
    }
    return [{ ...producto, imagen: destacada.imagen || producto.imagen }];
  });
  const idsEnSecciones = new Set([...individuales, ...compartidas].map(producto => producto.id));
  productos.forEach(producto => {
    if (!idsEnSecciones.has(producto.id)) {
      console.error("[Catálogo] El producto " + producto.id + " no está asignado a una sección.");
    }
  });
  const filtrar = grupo => {
    if (grupo === "normal") return [...individuales];
    if (grupo === "compartida") return [...compartidas];
    return [...productos];
  };
  const idActual = id => window.CAMI_IDS_ANTERIORES?.[id] || id;

  window.CAMI_CATALOGO_API = {
    productos,
    individuales,
    compartidas,
    porId,
    destacados,
    filtrar,
    colores,
    nombreCorte,
    claveCorte,
    idActual
  };
})();

