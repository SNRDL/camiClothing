/*
  CATÁLOGO DE CAMI CLOTHING
  Copiá una ficha y cambiá su id por uno único, nombre, grupo, precio e imagen.
  Las rutas parten de index.html. grupo admite "normal" o "compartida".
  Un precio null muestra "Consultar precio". destacado: true suma la ficha al carrusel.
  corte admite "clasica", "oversize" o "entallada" y elige una guía de referencia.
  Podés agregar guia: "-imagenes/mi-guia.svg" a una pieza para usar tu propia imagen.
  Cada pieza tiene su foto principal y puede incluir variantes de color.
  Si falta una foto, guardala en -imagenes/-colores/{id}-{número de pieza}-negro.png
  o -imagenes/-colores/{id}-{número de pieza}-blanco.png. La numeración empieza en 1.
  También podés cambiar directamente la ruta de imagen en la variante correspondiente.
  pendiente: true indica una ruta sugerida; al agregar la foto se mostrará automáticamente.
  Ejemplo: -imagenes/-colores/normal-1-1-blanco.png para la primera pieza de normal-1.
  En normales se elige una pieza. En compartidas se agregan todas al pedido.
*/
window.CAMI_CATALOGO = [
  {
    id: "normal-1", nombre: "Shadow Cap - Billie Eilish", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-1.jpeg",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-1.jpeg", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-1-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-2", nombre: "Silver Icon - Marilyn Monroe", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-2.jpeg",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-2.jpeg", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-2-1-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-5", nombre: "Michi Glitch", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-5.jpeg",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-5.jpeg", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-5-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-4", nombre: "Fur Riot - Olivia Rodrigo", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-4.jpeg",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-4.jpeg", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-4-1-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-6", nombre: "That’s What She Said - Michael Scott", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-6.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-6.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-6-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-9", nombre: "Standard", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-9.jpeg",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-9.jpeg", variantes: [{"color":"Blanco","imagen":"-imagenes/-vistas-individuales/normal-20-2.png"}] }
    ]
  },

  {
    id: "normal-11", nombre: "Pixel Cat", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-11.jpeg",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-11.jpeg", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-11-1-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-13", nombre: "I Love Hot Nerds", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-13.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-13.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-13-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-17", nombre: "Lip Split", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-17.jpeg",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-17.jpeg", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-17-1-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-19", nombre: "Alas", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-19.png",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-19.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-19-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-20", nombre: "Treat Your Girl Right", grupo: "normal",
    precio: null, imagen: "-imagenes/-prendas-normales/img-20.png",
    destacado: false,
    piezas: [
      { nombre: "Primera prenda", corte: "oversize", color: "Negro", imagen: "-imagenes/-vistas-individuales/normal-20-1.png", variantes: [{"color":"Blanco","imagen":"-imagenes/-vistas-individuales/normal-20-2.png"}] },
      { nombre: "Segunda prenda", corte: "oversize", color: "Blanco", imagen: "-imagenes/-vistas-individuales/normal-20-2.png", variantes: [{"color":"Negro","imagen":"-imagenes/-vistas-individuales/normal-20-1.png"}] }
    ]
  },

  {
    id: "normal-21", nombre: "Retrato 21", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-21.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-21.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-21-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-22", nombre: "Retrato 22", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-22.png",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-22.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-22-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-23", nombre: "Retrato 23", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-23.png",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-23.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-23-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-24", nombre: "Retrato 24", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-24.png",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-24.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-24-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-25", nombre: "Marilyn clásica", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-25.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-25.png", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-25-1-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-26", nombre: "Seduce My Mind", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-26.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Blanco", imagen: "-imagenes/-prendas-normales/img-26.png", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-26-1-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-27", nombre: "Does This Shirt Make My Boobs Look Big?", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-27.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "entallada", color: "Negro", imagen: "-imagenes/-prendas-normales/img-27.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-27-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-31", nombre: "I Love My Girlfriend / Boyfriend", grupo: "normal",
    precio: null, imagen: "-imagenes/-prendas-normales/img-31.png",
    destacado: false,
    piezas: [
      { nombre: "Primera prenda", corte: "clasica", color: "Blanco", imagen: "-imagenes/-vistas-individuales/normal-31-1.png", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-31-1-negro.png", pendiente: true }] },
      { nombre: "Segunda prenda", corte: "entallada", color: "Blanco", imagen: "-imagenes/-vistas-individuales/normal-31-2.png", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/normal-31-2-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-32", nombre: "Lord Kennedy", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-32.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-32.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-32-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-33", nombre: "Lion Kennedy - Resident Evil", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-33.png",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-33.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-33-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-34", nombre: "Leon S. Kennedy Do It Better", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-34.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "clasica", color: "Negro", imagen: "-imagenes/-prendas-normales/img-34.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-34-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-35", nombre: "Guido Sardelli - Airbag", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-35.png",
    destacado: true,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-35.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-35-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-36", nombre: "Roch Star - Guido Sardelli", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-36.png",
    destacado: false,
    piezas: [
      { nombre: "Remera", corte: "oversize", color: "Negro", imagen: "-imagenes/-prendas-normales/img-36.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/normal-36-1-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "normal-37", nombre: "The Baddest Argentina", grupo: "normal",
    precio: 15000, imagen: "-imagenes/-prendas-normales/img-37.png",
    destacado: false,
    piezas: [
      { nombre: "Primera prenda", corte: "entallada", color: "Negro", imagen: "-imagenes/-vistas-individuales/normal-37-1.png", variantes: [{"color":"Blanco","imagen":"-imagenes/-vistas-individuales/normal-37-2.png"}] },
      { nombre: "Segunda prenda", corte: "entallada", color: "Blanco", imagen: "-imagenes/-vistas-individuales/normal-37-2.png", variantes: [{"color":"Negro","imagen":"-imagenes/-vistas-individuales/normal-37-1.png"}] }
    ]
  },

  {
    id: "compartida-12", nombre: "Jaguar", grupo: "compartida",
    precio: null, imagen: "-imagenes/-prendas-compartidas/img-12.png",
    destacado: false,
    piezas: [
      { nombre: "Jaguar de espaldas", corte: "oversize", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-12-1.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-12-1-blanco.png", pendiente: true }] },
      { nombre: "Jaguar de frente", corte: "oversize", color: "Blanco", imagen: "-imagenes/-vistas-individuales/compartida-12-2.png", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/compartida-12-2-negro.png", pendiente: true }] }
    ]
  },

  {
    id: "compartida-18", nombre: "Creeper / Enderman", grupo: "compartida",
    precio: null, imagen: "-imagenes/-prendas-compartidas/img-18.jpeg",
    destacado: false,
    piezas: [
      { nombre: "Creeper", corte: "clasica", color: "Verde", imagen: "-imagenes/-vistas-individuales/compartida-18-1.png", variantes: [{ color: "Negro", imagen: "-imagenes/-colores/compartida-18-1-negro.png", pendiente: true }, { color: "Blanco", imagen: "-imagenes/-colores/compartida-18-1-blanco.png", pendiente: true }] },
      { nombre: "Enderman", corte: "clasica", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-18-2.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-18-2-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "compartida-28", nombre: "I’m So Sexy / I’m Life", grupo: "compartida",
    precio: null, imagen: "-imagenes/-prendas-compartidas/img-28.png",
    destacado: false,
    piezas: [
      { nombre: "I’m So Sexy", corte: "oversize", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-28-1.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-28-1-blanco.png", pendiente: true }] },
      { nombre: "I’m Life", corte: "oversize", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-28-2.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-28-2-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "compartida-29", nombre: "You Are the / To My 3", grupo: "compartida",
    precio: null, imagen: "-imagenes/-prendas-compartidas/img-29.png",
    destacado: false,
    piezas: [
      { nombre: "You Are the", corte: "oversize", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-29-1.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-29-1-blanco.png", pendiente: true }] },
      { nombre: "To My 3", corte: "oversize", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-29-2.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-29-2-blanco.png", pendiente: true }] }
    ]
  },

  {
    id: "compartida-30", nombre: "I Love My Girlfriend / Boyfriend", grupo: "compartida",
    precio: null, imagen: "-imagenes/-prendas-compartidas/img-30.png",
    destacado: false,
    piezas: [
      { nombre: "Girlfriend", corte: "clasica", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-30-1.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-30-1-blanco.png", pendiente: true }] },
      { nombre: "Boyfriend", corte: "entallada", color: "Negro", imagen: "-imagenes/-vistas-individuales/compartida-30-2.png", variantes: [{ color: "Blanco", imagen: "-imagenes/-colores/compartida-30-2-blanco.png", pendiente: true }] }
    ]
  }
];

// Identificadores anteriores para recuperar carritos guardados.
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

