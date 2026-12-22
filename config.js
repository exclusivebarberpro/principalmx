/* ============================================================
   LO ÚNICO QUE NECESITAS EDITAR ESTÁ AQUÍ
   ============================================================ */
window.CONFIG = {
  // Fecha y hora del lanzamiento (hora del centro de México = -06:00).
  // Al llegar esta fecha, la página cambia sola de la cuenta regresiva al menú.
  lanzamiento: "2027-01-03T08:00:00-06:00",

  // Sucursales. whatsapp = 52 + 10 dígitos, sin espacios.
  sucursales: [
    { nombre: "Tuxtepec", whatsapp: "522878750755" },
    { nombre: "Veracruz", whatsapp: "522299066725" }
  ],

  // Dirección de Google Sheets donde se guardan los registros (ver LEEME.md)
  hoja: "",

  // Menú. Para agregar otra rosca copia un bloque { ... } completo.
  // "fotos: []" muestra un espacio con la corona hasta que tengas la foto.
  // En "puntos", x / y son el porcentaje de la foto donde aparece el punto.
  roscas: [
    {
      linea: "Gourmet", nombre: "Rellena de Nutella", corto: "Nutella",
      texto: "Costra blanca y costra de cacao, hilos de chocolate, almendra fileteada y azúcar glass.",
      tamanos: [{ nombre: "Chica", precio: 100 }, { nombre: "Mediana", precio: 600 }],
      fotos: [
        { vista: "Completa", src: "img/chocolate.webp", puntos: [
          { x: 42, y: 73, titulo: "Hilos de chocolate", texto: "Bañan la rosca de lado a lado." },
          { x: 66, y: 61, titulo: "Costra blanca", texto: "Se cuartea al hornearse, como debe ser." },
          { x: 17, y: 66, titulo: "Costra de cacao", texto: "Espolvoreada con azúcar glass." },
          { x: 85, y: 49, titulo: "Almendra fileteada", texto: "Crujiente, sobre el chocolate." } ] },
        { vista: "Por dentro", src: "img/chocolate-dentro.webp", puntos: [
          { x: 11, y: 24, titulo: "Rellena de Nutella", texto: "Miga suave con relleno al centro." },
          { x: 41, y: 66, titulo: "Chocolate brillante", texto: "Cae en hilos gruesos por toda la rosca." },
          { x: 81, y: 72, titulo: "Almendra fileteada", texto: "Láminas sobre el chocolate." } ] }
      ]
    },
    {
      linea: "Gourmet", nombre: "Rellena de Philadelphia", corto: "Philadelphia",
      texto: "Rosca de reyes con queso crema Philadelphia por dentro.",
      tamanos: [{ nombre: "Chica", precio: 100 }, { nombre: "Mediana", precio: 600 }],
      fotos: [
        { vista: "Completa", src: "img/philadelphia.webp", puntos: [
          { x: 66, y: 63, titulo: "Rellena de Philadelphia", texto: "Queso crema en el centro del pan." },
          { x: 81, y: 47, titulo: "Tiras de colores", texto: "El toque clásico de Reyes." },
          { x: 22, y: 52, titulo: "Pasta de azúcar", texto: "La parte que todos se pelean." } ] }
      ]
    },
    {
      linea: "Tradicional", nombre: "Rosca de reyes", corto: "De reyes",
      texto: "La de siempre: pasta de azúcar y tiras de colores.",
      tamanos: [{ nombre: "Chica", precio: 100 }, { nombre: "Mediana", precio: 200 }, { nombre: "Grande", precio: 300 }],
      fotos: [
        { vista: "Completa", src: "img/tradicional.webp", puntos: [
          { x: 78, y: 52, titulo: "Pasta de azúcar", texto: "La parte que todos se pelean." },
          { x: 36, y: 61, titulo: "Tiras de colores", texto: "El toque clásico de Reyes." } ] }
      ]
    },
    {
      linea: "Tradicional", nombre: "Solo con pasta", corto: "Solo con pasta",
      texto: "Rosca de reyes cubierta únicamente con pasta.",
      tamanos: [{ nombre: "Mediana", precio: 300 }],
      fotos: []
    },
    {
      linea: "Tradicional", nombre: "Rosca de panqué", corto: "De panqué",
      texto: "Forma de rosca, pan de panqué.",
      tamanos: [{ nombre: "Tamaño único", precio: 300 }],
      fotos: []
    }
  ]
};
