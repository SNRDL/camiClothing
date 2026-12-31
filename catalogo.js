/*
  CATÁLOGO DE CAMI CLOTHING
  Cargá cada producto una sola vez en CAMI_CATALOGO con un id entero positivo y único,
  nombre, corte, grupo, precio, material e imagen.
  Las secciones se arman indicando IDs en CAMI_CATALOGO_IDS_INDIVIDUALES
  y CAMI_CATALOGO_IDS_COMPARTIDAS. Al mover un producto, actualizá su grupo
  y los IDs de sección correspondientes.

  Las rutas parten de index.html. grupo admite "normal" o "compartida".
  Un precio null muestra "Consultar precio".
  corte admite esos valores; compartidas pueden combinar hasta dos con "/".
  Podés agregar guia: "-imagenes/mi-guia.svg" a una pieza para usar tu propia imagen.
  Cada pieza tiene su foto principal y puede incluir variantes de color.
  Las vistas individuales y las variantes deben usar -imagenes/-prendas-normales
  o -imagenes/-prendas-compartidas. Las variantes no deben apuntar a otra carpeta.
  En normales se elige una pieza. En compartidas se agregan todas al pedido.
*/
// Fuente única de todos los productos.
window.CAMI_CATALOGO = [
  {
    id: 1, nombre: "Shadow Cap - Billie Eilish", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-1.jpeg",
    piezas: [
      { nombre: "Remera", color: "Negro", imagen: "-imagenes/-prendas-normales/img-1.jpeg" }
    ]
  },

  {
    id: 2, nombre: "Silver Icon - Marilyn Monroe", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-2.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-2.jpeg" }
    ]
  },

  {
    id: 5, nombre: "Michi Glitch", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-5.jpeg",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-5.jpeg" }
    ]
  },

  {
    id: 4, nombre: "Fur Riot - Olivia Rodrigo", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-4.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-4.jpeg" }
    ]
  },

  {
    id: 6, nombre: "That’s What She Said - Michael Scott", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-6.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-6.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-6-blanco.jpeg" }] }
    ]
  },

  {
    id: 9, nombre: "Treat Your Girl Right", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-9.jpeg",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-9.jpeg", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-9-blanco.jpeg" }] }
    ]
  },

  {
    id: 11, nombre: "Pixel Cat", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-11.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-11.jpeg" }
    ]
  },

  {
    id: 13, nombre: "I Love Hot Nerds", grupo: "normal", corte: "entallada", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-13.png",
    piezas: [
      { nombre: "Remera", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-13.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-13-blanco.jpeg" }] }
    ]
  },

  {
    id: 17, nombre: "Lip Split", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-17.jpeg",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-17.jpeg" }
    ]
  },

  {
    id: 19, nombre: "Gotic Heaven", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-19.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-19.png" }
    ]
  },
  {
    id: 21, nombre: "Iconic", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-21.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-21.png" }
    ]
  },

  {
    id: 22, nombre: "Rihanna muse", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-22.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-22.png" }
    ]
  },

  {
    id: 23, nombre: "BILLIE", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-23.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-23.png" }
    ]
  },

  {
    id: 24, nombre: "Billie Eilish - Retrato", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-24.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-24.png" }
    ]
  },

  {
    id: 25, nombre: "Marilyn Icon", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-25.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-25.png" }
    ]
  },

  {
    id: 26, nombre: "Seduce My Mind", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-26.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-26.png" }
    ]
  },

  {
    id: 27, nombre: "Does This Shirt Make My Boobs Look Big?", grupo: "normal", corte: "entallada", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-27.png",
    piezas: [
      { nombre: "Remera", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-27.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-27-blanco.jpeg" }] }
    ]
  },


  {
    id: 32, nombre: "Lord Kennedy", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-32.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-32.png" }
    ]
  },

  {
    id: 33, nombre: "Leon Kennedy - Resident Evil", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-33.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-33.png" }
    ]
  },

  {
    id: 34, nombre: "Leon S. Kennedy Do It Better", grupo: "normal", corte: "clasica", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-34.png",
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-34.png" }
    ]
  },

  {
    id: 35, nombre: "Guido Sardelli - Airbag", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-35.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-35.png" }
    ]
  },

  {
    id: 36, nombre: "Rock Star - Guido Sardelli", grupo: "normal", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-normales/img-36.png",
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-36.png" }
    ]
  },

  {
    id: 37, nombre: "The Baddest Argentina", grupo: "normal", corte: "entallada", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-37.jpeg",
    piezas: [
      { nombre: "Primera prenda", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-37.jpeg", variantes: [{ color: "Blanco", imagen: "-imagenes/-prendas-normales/img-37-blanco.jpeg" }] },
    ]
  },
  {
    id: 18, nombre: "Creeper / Enderman", grupo: "compartida", corte: "clásica/oversize", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-compartidas/compartida-1-portada.jpeg",
    piezas: [
      { nombre: "Creeper", corte: "clasica", color: "Verde", imagen: "-imagenes/-prendas-compartidas/compartida-1.jpeg" },
      { nombre: "Enderman", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-1-bis.jpeg" }
    ]
  },

  {
    id: 28, nombre: "I’m So Sexy / I’m Life", grupo: "compartida", corte: "oversize", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-compartidas/compartida-2-portada.jpeg",
    piezas: [
      { nombre: "I’m So Sexy", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-2.jpeg" },
      { nombre: "I’m Life", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-2-bis.jpeg" }
    ]
  },

  {
    id: 29, nombre: "You Are the / To My 3", grupo: "compartida", corte: "oversize", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-compartidas/compartida-4-portada.jpeg",
    piezas: [
      { nombre: "You Are the", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-4.jpeg" },
      { nombre: "To My 3", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-4-bis.jpeg" }
    ]
  },
  {
    id: 30, nombre: "I love my girlfriend / boyfriend", grupo: "compartida", corte: "oversize/entallada", material: "Algodón",
    precio: 15000, imagen: "-imagenes/-prendas-compartidas/compartida-5-portada.jpeg",
    piezas: [
      { nombre: "I love my girlfriend", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-5.jpeg" },
      { nombre: "I love my boyfriend", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-5-bis.jpeg" }
    ]
  },
  {
    id: 12, nombre: "Jaguar", grupo: "compartida", corte: "oversize", material: "Algodón",
    precio: 20000, imagen: "-imagenes/-prendas-compartidas/compartida-3.jpeg",
    piezas: [
      { nombre: "Jaguar de espaldas", corte: "oversize", color: "Blanco", imagen: "-imagenes/-prendas-compartidas/compartida-3.jpeg", variantes: [{ color: "Negro", imagen: "-imagenes/-prendas-compartidas/compartida-3-bis.jpeg" }] },
    ]
  },
];





// ----------------------------------------- ⬆️ ALOJAMIENTO DE PRENDAS ⬆️ ---------------------------------------------------------





window.CAMI_CATALOGO_IDS_INDIVIDUALES = [
  1, 2, 5, 4, 6,
  9, 11, 13, 17, 19,
  21, 22, 23, 24, 25,
  26, 27, 32, 33, 34,
  35, 36, 37, 12
];

window.CAMI_CATALOGO_IDS_COMPARTIDAS = [
  18, 28, 29, 30
];

window.CAMI_DESTACADAS = [
  { id: 18, imagen: "-imagenes/-destacadas-/1.jpeg" },
  { id: 33, imagen: "-imagenes/-destacadas-/2.jpeg" },
  { id: 12, imagen: "-imagenes/-destacadas-/3.jpeg" },
  { id: 37, imagen: "-imagenes/-destacadas-/4.jpeg" },
  { id: 6, imagen: "-imagenes/-destacadas-/5.jpeg" }
];





// ----------------------------------------- ⬆️ CARGA DE PRENDAS POR SECCIÓN (CON ID DE PRENDA) ⬆️ ---------------------------------------------------------





//  ----------------------------------------- ⬇️ DESARROLLO ⬇️ --------------------------------------------------------------------------------------------





window.CAMI_IDS_ANTERIORES = {
  "buzo-soft-14": 1,
  "buzo-soft-14-2": 2,
  "buzo-soft-15": 5,
  "buzo-soft-17": 4,
  "buzo-soft-12": 36,
  "buzo-soft-14-3": 6,
  "buzo-soft-15-2": 35,
  "buzo-soft-17-2": 11,
  "buzo-soft-12-2": 19,
  "buzo-soft-15-3": 32,
  "buzo-soft-17-3": 17,
  "buzo-soft-12-3": 9,
  "buzo-soft-14-4": 21,
  "buzo-soft-14-5": 33,
  "buzo-soft-14-6": 13,
  "buzo-soft-14-7": 22,
  "buzo-soft-14-8": 23,
  "buzo-soft-14-9": 24,
  "buzo-soft-14-10": 25,
  "buzo-soft-14-11": 26,
  "buzo-soft-14-12": 27,
  "buzo-soft-14-13": 34,
  "buzo-soft-14-14": 37,
  "normal-1": 1,
  "normal-2": 2,
  "normal-4": 4,
  "normal-5": 5,
  "normal-6": 6,
  "normal-9": 9,
  "normal-11": 11,
  "normal-13": 13,
  "normal-17": 17,
  "normal-19": 19,
  "normal-21": 21,
  "normal-22": 22,
  "normal-23": 23,
  "normal-24": 24,
  "normal-25": 25,
  "normal-26": 26,
  "normal-27": 27,
  "normal-32": 32,
  "normal-33": 33,
  "normal-34": 34,
  "normal-35": 35,
  "normal-36": 36,
  "normal-37": 37,
  "compartida-12": 12,
  "compartida-18": 18,
  "compartida-28": 28,
  "compartida-29": 29,
  "compartida-30": 30
};

(() => {
  "use strict";

  const cortes = {
    clasica: "Clásica",
    oversize: "Oversize",
    entallada: "Entallada"
  };

  const reconocerCorte = corte => {
    const clave = String(corte || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
    return Object.hasOwn(cortes, clave) ? clave : null;
  };

  const claveCorte = corte => reconocerCorte(corte) || "clasica";
  const normalizarCortes = valor => {
    if (typeof valor !== "string") return null;
    const partes = valor.split("/").map(corte => corte.trim());
    if (!partes.length || partes.some(corte => !corte)) return null;
    const normalizados = partes.map(reconocerCorte);
    if (normalizados.some(corte => !corte) || new Set(normalizados).size !== normalizados.length) return null;
    return normalizados;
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

  const normalizarProducto = (producto, cortesProducto) => {
    const piezas = (producto.piezas || []).map(pieza => {
      const normalizada = {
        ...pieza,
        corte: claveCorte(pieza.corte || cortesProducto[0]),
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
      corte: cortesProducto.join("/"),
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
      if (!Number.isSafeInteger(producto?.id) || producto.id <= 0) {
        console.error("[Catálogo] Se omitió una ficha: el id debe ser un entero positivo.");
        return [];
      }
      if (idsProductos.has(producto.id)) {
        console.error("[Catálogo] Se omitió el id duplicado: " + producto.id);
        return [];
      }
      const cortesProducto = normalizarCortes(producto.corte);
      const maximoCortes = producto.grupo === "compartida" ? 2 : 1;
      if (!cortesProducto || cortesProducto.length > maximoCortes) {
        console.error("[Catálogo] Se omitió " + producto.id + ": el corte no es válido para su grupo.");
        return [];
      }
      if (!producto.nombre || !["normal", "compartida"].includes(producto.grupo) ||
          !producto.material || !producto.imagen || !Array.isArray(producto.piezas) || !producto.piezas.length) {
        console.error("[Catálogo] Se omitió " + producto.id + ": la ficha está incompleta.");
        return [];
      }
      if (producto.precio !== null && !Number.isFinite(producto.precio)) {
        console.error("[Catálogo] Se omitió " + producto.id + ": el precio debe ser numérico o null.");
        return [];
      }
      idsProductos.add(producto.id);
      return [normalizarProducto(producto, cortesProducto)];
    });
  };

  const productos = normalizarProductos(window.CAMI_CATALOGO);
  window.CAMI_CATALOGO = productos;

  const idActual = id => {
    const idResuelto = window.CAMI_IDS_ANTERIORES?.[id] ?? id;
    if (typeof idResuelto === "number") return idResuelto;
    return /^\d+$/.test(String(idResuelto)) ? Number(idResuelto) : idResuelto;
  };
  const porId = id => productos.find(producto => producto.id === idActual(id));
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

