// Precios en soles. Cambia los números o los textos aquí y la web se actualiza sola.
(() => {
  const uno = (fotos) => ['Cobertura y grabación de los momentos importantes', '2 videos de 40 a 60 segundos: un resumen y otro corto', `Entre ${fotos} fotografías`, 'Entrega digital'];
  const dos = (cobertura = 'Cobertura completa del evento') => [cobertura, 'Video completo y video resumen de 40 a 60 segundos', 'Audio grabado por separado', 'Todas las fotografías que se tomen', 'Entrega digital'];
  const par = (a, b) => [{ nombre: 'Paquete 1', elige: { paquete: 'Paquete 1' }, ...a }, { nombre: 'Paquete 2', elige: { paquete: 'Paquete 2' }, ...b }];

  window.E29.precios = {
    eventos: {
      que: 'evento',
      tipos: {
        'Boda': par({ precio: 750, nota: 'Cobertura de 4 a 5 horas', incluye: uno('60 y 80') }, { precio: 950, nota: 'Por lo que dure el evento', incluye: dos() }),
        'XV años': par({ precio: 600, incluye: uno('60 y 80') }, { precio: 750, incluye: dos() }),
        'Cumpleaños': par({ precio: 450, incluye: uno('40 y 60') }, { precio: 600, incluye: dos() }),
        'Aniversario': par({ precio: 450, incluye: uno('40 y 60') }, { precio: 600, incluye: dos() }),
        'Bautizo': par({ precio: 400, nota: 'Solo salón de eventos', incluye: uno('60 y 80') }, { precio: 600, nota: 'Iglesia y evento', incluye: dos('Cobertura completa de la iglesia y el evento') }),
        'Evento corporativo': par({ precio: 400, nota: '3 horas de cobertura', incluye: uno('60 y 80') }, { precio: 600, nota: '5 horas de cobertura', incluye: dos() }),
      },
      notas: [
        { titulo: 'Adicionales', lista: [['Transmisión en vivo con una cámara', '+ S/ 250'], ['Grabación con dron', '+ S/ 200'], ['Entrega en USB de 16 GB', '+ S/ 35'], ['Entrega en USB de 32 GB', '+ S/ 50']] },
        { titulo: 'Reserva y entrega', lista: ['Separas tu fecha con el 50 %.', 'El saldo se paga al completar la entrega, en un plazo de 15 días.', 'Si el evento es fuera de la ciudad, se suman los viáticos.'], enlace: ['Ver el catálogo en PDF', 'catalogo-eventos.pdf'] },
      ],
    },
    mensual: {
      que: 'mensual',
      ofertas: [
        { nombre: 'Essential', precio: 700, nota: 'Al mes, sin IGV. Con factura, S/\u00a0826.', elige: { paquete: 'Essential', videos: '4 videos' }, incluye: ['1 sesión de grabación al mes', '4 reels en formato vertical', 'Ideas y guiones', 'Edición, música y corrección de color', '2 piezas gráficas publicitarias', 'Planificación, textos y publicación en tus redes'] },
        { nombre: 'Premium', precio: 1200, nota: 'Al mes, sin IGV. Con factura, S/\u00a01,416.', elige: { paquete: 'Premium', videos: '8 videos' }, incluye: ['2 sesiones de grabación al mes', '8 reels en formato vertical', 'Conceptos creativos y guiones', 'Dirección y producción audiovisual', 'Edición avanzada, música y corrección de color', '2 piezas gráficas publicitarias', 'Planificación, textos y publicación en tus redes'] },
      ],
      notas: [
        { titulo: 'Adicionales', lista: [['Tomas con dron', '+ S/ 50']] },
        { titulo: 'Condiciones', lista: ['Pagas el 50 % para empezar y el saldo al terminar el trabajo.', 'Cada sesión de grabación dura hasta 2 horas y no se acumula para otro mes.', 'Revisas y apruebas el contenido antes de publicarlo.', 'No incluye la inversión en publicidad ni responder mensajes.'] },
      ],
    },
    sesiones: {
      que: 'video',
      ofertas: [
        { nombre: 'Sesión de fotos básica', precio: 150, nota: 'Por sesión', que: 'fotos', elige: { cantidad: '10 fotos (sesión básica)' }, incluye: ['Sesión de fotos', '10 fotos editadas'] },
        { nombre: 'Reel básico', precio: 150, nota: 'Por video', elige: { paquete: 'Reel básico' }, incluye: ['Un reel para tus redes', 'Edición con transiciones'] },
        { nombre: 'Video publicitario', precio: 250, nota: 'Por video, sin IGV. Con factura, S/\u00a0295.', elige: { paquete: 'Video publicitario' }, incluye: ['Idea y guion', 'Grabación y edición profesional', 'Música y corrección de color', 'Formato vertical para redes'] },
      ],
      notas: [{ titulo: 'Adicionales', lista: [['Tomas con dron', '+ S/ 50']] }],
    },
    aire: {
      que: 'dron',
      ofertas: [
        { nombre: 'Dron en eventos', precio: 200, suma: true, nota: 'Adicional a tu paquete', que: 'evento', elige: { extras: 'Dron' }, incluye: ['Grabación con dron en cualquier evento'] },
        { nombre: 'Dron en fotos y videos', precio: 50, suma: true, nota: 'Adicional a tu paquete', que: 'video', elige: { dron: 'Sí' }, incluye: ['Para sesiones, reels, videos publicitarios y planes mensuales'] },
        { nombre: 'Renders 3D', precio: null, nota: 'Cotizamos según tu proyecto', elige: { tipo: 'Render 3D' }, incluye: ['Visualización 3D', 'Proyectos inmobiliarios'] },
      ],
      notas: [],
    },
    papel: {
      que: 'papel',
      ofertas: [
        { nombre: 'Tarjetas de presentación', precio: 75, nota: 'Por millar. Antes, S/\u00a0110.', elige: { producto: 'Tarjetas de presentación', cantidad: '1 millar' }, incluye: ['Diseño incluido', 'Papel de 400 gramos'] },
        { nombre: 'Volantes', precio: 75, nota: 'Por millar. Antes, S/\u00a0110.', elige: { producto: 'Volantes', cantidad: '1 millar' }, incluye: ['Diseño incluido'] },
      ],
      notas: [
        { titulo: 'Entrega', lista: ['Está listo en 4 días, desde que apruebas el diseño.'] },
        { titulo: 'Papelería en general', lista: ['¿Necesitas imprimir otra cosa? Cuéntanos en el formulario y te damos el precio.'] },
      ],
    },
  };
})();
