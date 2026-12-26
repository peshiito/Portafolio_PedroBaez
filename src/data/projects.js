/**
 * Los proyectos del portafolio.
 *
 * Todos son reales y las capturas salen de correrlos. Los textos de cada caso
 * sí están para reescribir con tus palabras.
 *
 * - `datos` son hechos verificables del proyecto (medidos o contados), no
 *   métricas de negocio: estos son desarrollos propios, no encargos de
 *   clientes, así que no hay resultados comerciales que mostrar.
 * - `testimonio` queda en null a propósito. Cuando tengas uno real, se
 *   completa y aparece solo.
 * - Para sumar un video, poné el MP4 en `public/proyectos/` y apuntá `video`.
 * - `tarjeta` es opcional: la imagen de la grilla de trabajos, si tiene que
 *   ser otra que la portada del caso.
 * - `bloques` es opcional: cada uno abre una sección propia con su título, su
 *   texto y su galería. Sirve para contar por separado partes de un proyecto
 *   que no se explican con las mismas capturas (por ejemplo, un panel interno).
 * - `tecnico` es opcional: decisiones de arquitectura, para quien programa.
 *   Cada una tiene que poder señalarse en el código del proyecto.
 * - Lo que se sume a `stack` necesita su explicación en `data/tecnologia.js`.
 */

export const PROJECTS = [
  {
    slug: 'comanda',
    name: 'Comanda',
    year: '2026',
    kind: 'Restaurante',
    what: 'Sistema de salón, cocina y caja',
    sitio: null,
    lugar: 'Proyecto propio',
    rol: 'Diseño, frontend, backend, base de datos y pruebas de seguridad',
    duracion: 'Proyecto propio',
    stack: ['React', 'Vite', 'Node', 'Express', 'TypeScript', 'MySQL', 'Socket.IO', 'Docker'],

    resumen:
      'El sistema con el que un restaurante trabaja todos los días: el mozo toma el pedido en su celular, la comanda llega sola a la pantalla de cocina y la caja cobra, factura y cierra el turno con el arqueo cuadrado.',
    desafio:
      'En un restaurante el pedido pasa por demasiadas manos: el mozo lo anota en papel, alguien lo lleva a la cocina, la cocina no sabe qué mesa espera hace más tiempo y a la noche la caja no cierra con lo que dice el cajón. Y si el sistema depende de internet, un corte un viernes a las nueve deja al local sin poder cobrar.',
    solucion:
      'Cada puesto tiene su pantalla. El mozo ve el salón ordenado por urgencia y arma una libreta sin precios que pasa a caja. Caja la revisa y es la única que manda a cocina. La cocina recibe la comanda al instante, con reloj y semáforo de demora, y tiene un solo botón: Terminada. Todo corre en un servidor dentro del local, así que si se corta internet se sigue tomando pedidos y cobrando.',
    entregables: [
      'Salón con plano real de las mesas, unión de mesas y take away',
      'Libreta del mozo desde el celular, entrando con PIN',
      'Pantalla de cocina en tiempo real con semáforo de demora',
      'Caja con pago mixto, propina, descuentos y cobro a prueba de doble toque',
      'Ticket y factura, con la integración a ARCA preparada',
      'Arqueo por medio de pago y cierre de turno',
      'Reportes, auditoría y carta con variantes y modificadores',
      'Editor del plano del salón para el encargado',
    ],
    datos: [
      { n: '4', label: 'Puestos: mozo, cocina, caja y encargado' },
      { n: '24', label: 'Tablas en la base' },
      { n: '63/63', label: 'Pruebas de seguridad superadas' },
    ],
    tecnico: [
      {
        k: 'Cobros idempotentes',
        v: 'Cada pago lleva una clave única en la base. Si el pedido llega dos veces, por un doble toque o por un reintento de la red, el segundo no genera otro cobro.',
      },
      {
        k: 'Bloqueo de filas',
        v: 'Las operaciones sobre una cuenta la leen con SELECT … FOR UPDATE dentro de una transacción: dos cajas no pueden modificarla al mismo tiempo.',
      },
      {
        k: 'Plata sin decimales perdidos',
        v: 'Los importes son DECIMAL y viajan como texto desde MySQL, para no perder centavos en el punto flotante de JavaScript.',
      },
      {
        k: 'WebSockets con permisos vivos',
        v: 'Socket.IO separa cocina, caja y salón en salas por rol. Los permisos se revisan también después de conectar: si a alguien le sacan el acceso, deja de recibir datos sin esperar a que cierre la pestaña.',
      },
      {
        k: 'Validación en el servidor',
        v: 'Zod revisa cada entrada, Helmet agrega las cabeceras y hay límites de intentos separados para el login y para el PIN.',
      },
    ],
    testimonio: null,
    portada: '/proyectos/comanda-portada.webp',
    tarjeta: '/proyectos/comanda-tarjeta.webp',
    video: null,
    galeria: [
      {
        src: '/proyectos/comanda-1.webp',
        alt: 'Plano del salón con cada mesa en su lugar, su estado, lo que lleva consumido y las mesas unidas',
      },
      {
        src: '/proyectos/comanda-2.webp',
        alt: 'Cuenta abierta de una mesa en caja, con el detalle de lo pedido y el botón para cobrar',
      },
      {
        src: '/proyectos/comanda-3.webp',
        alt: 'Bandeja de caja con los pedidos por revisar, las mesas que piden la cuenta y las cuentas abiertas',
      },
      { src: '/proyectos/comanda-movil.webp', alt: 'El salón en el celular del mozo, ordenado por urgencia' },
    ],
    bloques: [
      {
        titulo: 'Un pedido, de la mesa a la caja',
        texto:
          'El pedido se escribe una sola vez, en la mesa y por quien lo escuchó. Después viaja: de la libreta del mozo a la caja, de la caja a la cocina, de la cocina de vuelta al salón cuando el plato está listo. Las bebidas no pasan por cocina: el mozo las saca de la heladera y entran a la cuenta ya entregadas.',
        galeria: [
          {
            src: '/proyectos/comanda-mesa.webp',
            alt: 'Una mesa en servicio, con su cuenta abierta y la libreta para anotar lo que se pide',
          },
          {
            src: '/proyectos/comanda-entrar.webp',
            alt: 'Pantalla de entrada: el salón y la cocina entran con PIN, la caja y el encargado con contraseña',
          },
          {
            src: '/proyectos/comanda-mesa-movil.webp',
            alt: 'La libreta del mozo en el celular, sin precios y con la forma de pago prevista',
          },
        ],
      },
      {
        titulo: 'Lo que ve el dueño',
        texto:
          'El encargado arma la carta, acomoda las mesas del plano arrastrándolas y da de alta al personal. A la noche ve cuánto se vendió, por qué medio entró la plata y cuánto tendría que haber en el cajón. Y cualquier cosa que se anuló, se devolvió o no se cobró queda registrada con motivo, autor y la firma del encargado.',
        galeria: [
          {
            src: '/proyectos/comanda-reportes.webp',
            alt: 'Reportes del día con venta, ticket promedio, gasto por comensal, propinas y medios de pago',
          },
          {
            src: '/proyectos/comanda-arqueo.webp',
            alt: 'Arqueo de caja con el efectivo esperado y la plata separada por medio de pago',
          },
          {
            src: '/proyectos/comanda-plano.webp',
            alt: 'Editor del plano del salón con una mesa elegida y sus medidas en vivo',
          },
          {
            src: '/proyectos/comanda-auditoria.webp',
            alt: 'Auditoría con las acciones sensibles del turno, quién las hizo y por qué',
          },
          {
            src: '/proyectos/comanda-carta.webp',
            alt: 'Carta del local con precios, modificadores y productos agotados',
          },
          {
            src: '/proyectos/comanda-empleados.webp',
            alt: 'Empleados del local con su puesto y su forma de entrar',
          },
        ],
      },
      {
        titulo: 'Las reglas que lo hacen confiable',
        texto:
          'Un sistema de caja de juguete y uno que un contador puede auditar se diferencian en estas decisiones. Ninguna se ve en pantalla, pero son las que hacen que la plata cierre.',
        galeria: [],
        lista: [
          {
            k: 'Nada se borra',
            v: 'Una venta que no se cobró se cierra como pérdida, con motivo, autor y PIN del encargado. El registro de lo que pasó no se puede editar.',
          },
          {
            k: 'Precio congelado',
            v: 'Cada plato guarda el precio del momento en que se pidió. Si mañana sube la milanesa, la cuenta de ayer no cambia.',
          },
          {
            k: 'Un cobro es un cobro',
            v: 'Dos toques seguidos al botón de cobrar no cobran dos veces, y una cuenta puede pagarse en partes y con varios medios.',
          },
          {
            k: 'Funciona sin internet',
            v: 'El servidor vive en el local. Si se corta la conexión, el salón, la cocina y la caja siguen andando; lo que necesita afuera, como la factura electrónica, queda en cola.',
          },
        ],
      },
    ],
  },

  {
    slug: 'oficio-barberia',
    name: 'Oficio Barbería',
    year: '2026',
    kind: 'Barbería',
    what: 'Sistema de turnos y gestión',
    sitio: null,
    lugar: 'Buenos Aires',
    rol: 'Diseño, frontend, backend y base de datos',
    duracion: 'Proyecto propio',
    stack: ['React', 'Vite', 'Node', 'Express', 'TypeScript', 'MySQL', 'Docker', 'Chart.js'],

    resumen:
      'Tres piezas que funcionan juntas: la web donde el cliente reserva, el panel donde los barberos manejan la agenda y la caja, y la API con roles que las conecta.',
    desafio:
      'Una barbería que toma turnos por WhatsApp pierde tiempo en cada reserva: hay que mirar la agenda, responder, anotar. Los turnos se superponen, los clientes no avisan que no vienen y a fin de mes nadie sabe bien cuánto entró ni cuánto le corresponde a cada barbero.',
    solucion:
      'El cliente elige barbero, día y hora en la web, y ve solo los huecos que están libres de verdad. Del otro lado, cada barbero abre su agenda del día, cobra, registra adelantos y ve su historial. El administrador suma la vista de finanzas, con el corte por barbero y por período.',
    entregables: [
      'Reserva de turno con disponibilidad real',
      'Agenda diaria por barbero',
      'Ficha de cliente con historial',
      'Caja, cobros y adelantos',
      'Liquidación por comisión de cada barbero',
      'Catálogo de servicios que alimenta la reserva',
      'Tres roles con permisos distintos',
    ],
    datos: [
      { n: '3', label: 'Aplicaciones conectadas' },
      { n: '12', label: 'Tablas en la base' },
      { n: '720 ms', label: 'Carga de la web pública' },
    ],
    tecnico: [
      {
        k: 'Turnos sin superposición',
        v: 'La regla vive en la base: una columna generada con barbero, fecha y hora más un índice único. Si dos personas reservan el mismo hueco a la vez, solo entra una.',
      },
      {
        k: 'Caja y stock en transacciones',
        v: 'Vender un producto descuenta stock y registra el movimiento en la misma transacción, con la fila bloqueada. O pasan las dos cosas o no pasa ninguna.',
      },
      {
        k: 'Roles en el servidor',
        v: 'El token JWT identifica a la persona y un middleware comprueba su rol en cada ruta. Ocultar un botón en la pantalla no alcanza.',
      },
      {
        k: 'Fotos verificadas por contenido',
        v: 'Al subir una imagen se revisa la firma del archivo, no la extensión: un script renombrado a .jpg se rechaza.',
      },
    ],
    testimonio: null,
    portada: '/proyectos/barberia-portada.webp',
    tarjeta: '/proyectos/barberia-tarjeta.webp',
    video: null,
    galeria: [
      { src: '/proyectos/barberia-1.webp', alt: 'Lista de precios y servicios de Oficio Barbería' },
      { src: '/proyectos/barberia-2.webp', alt: 'Sección de barberos del sitio' },
      { src: '/proyectos/barberia-3.webp', alt: 'Sucursales y datos de contacto' },
      { src: '/proyectos/barberia-movil.webp', alt: 'La web de la barbería en el celular' },
    ],
    bloques: [
      {
        titulo: 'El panel, por dentro',
        texto:
          'Lo que el cliente no ve es la mitad del proyecto. Cada barbero entra con su cuenta y ve su día: los turnos que tiene, cuánto lleva cobrado y qué le queda por hacer. El administrador ve lo mismo de todos, más la caja y las liquidaciones.',
        galeria: [
          {
            src: '/proyectos/barberia-panel-agenda.webp',
            alt: 'Panel de negocio con los ingresos y turnos del día, la semana y el mes',
          },
          {
            src: '/proyectos/barberia-panel-barberos.webp',
            alt: 'Equipo de barberos, con la comisión y los servicios que ofrece cada uno',
          },
          {
            src: '/proyectos/barberia-panel-servicios.webp',
            alt: 'Catálogo de servicios con precio, duración y barberos que lo realizan',
          },
          {
            src: '/proyectos/barberia-panel-finanzas.webp',
            alt: 'Caja del período, con ingresos y egresos separados por categoría',
          },
          {
            src: '/proyectos/barberia-panel-clientes.webp',
            alt: 'Directorio de clientes con su historial de turnos',
          },
          {
            src: '/proyectos/barberia-panel-horarios.webp',
            alt: 'Configuración de horarios de atención por barbero',
          },
          {
            src: '/proyectos/barberia-panel-movil.webp',
            alt: 'El panel de gestión funcionando en el celular',
          },
        ],
      },
      {
        titulo: 'Quién puede hacer qué',
        texto:
          'Tres roles, con permisos que se cruzan sin pisarse. El barbero maneja lo suyo y nada más. El administrador ve el negocio completo pero no atiende. Y el barbero administrador, que en una barbería chica suele ser el dueño, hace las dos cosas sin cambiar de cuenta.',
        galeria: [],
        lista: [
          {
            k: 'Barbero',
            v: 'Su agenda, sus turnos, sus clientes, sus cobros y sus adelantos. No ve la caja general ni lo que cobran los demás.',
          },
          {
            k: 'Administrador',
            v: 'El negocio completo: agenda de todos, altas de barberos, servicios y tarifas, caja y liquidaciones. Sin agenda propia.',
          },
          {
            k: 'Barbero administrador',
            v: 'Las dos cosas a la vez. Atiende y administra desde la misma cuenta, que es como funciona la mayoría de las barberías chicas.',
          },
        ],
      },
    ],
  },

  {
    // Encargo privado: sin nombre, enlace, proveedores ni medios de cobro. Las
    // capturas salen de correrla con datos inventados, nunca del sitio real.
    slug: 'tienda-recargas',
    name: 'Tienda de recargas',
    year: '2026',
    kind: 'Tienda para gamers',
    what: 'Recargas de diamantes automáticas',
    sitio: null,
    lugar: 'Encargo privado',
    rol: 'Diseño, frontend, backend e integraciones',
    duracion: 'Encargo privado',
    stack: ['React', 'Vite', 'Node', 'Express', 'TypeScript', 'MariaDB', 'Prisma'],

    resumen:
      'Una tienda donde el comprador elige un paquete, carga el ID de su cuenta, paga y recibe la recarga sin que nadie la cargue a mano. Es un encargo privado: las capturas usan nombre y precios de ejemplo.',
    desafio:
      'Cada venta se cargaba a mano, una por una. Si nadie podía atenderla, el comprador esperaba, y un error al escribir un ID significaba mandar la recarga a la cuenta equivocada.',
    solucion:
      'El comprador verifica su cuenta antes de pagar. Cuando el pago se confirma, el sistema hace la compra solo y la recarga llega directo a ese ID. Si un proveedor falla, pasa al siguiente, y desde un panel se sigue cada pedido.',
    entregables: [
      'Compra en tres pasos desde el celular',
      'Verificación de la cuenta antes de pagar',
      'Recarga automática al confirmarse el pago',
      'Un pedido no se puede cobrar ni cargar dos veces',
      'Panel para seguir pedidos y resolver excepciones',
    ],
    datos: [
      { n: '154', label: 'Archivos de pruebas automáticas' },
      { n: '2', label: 'Proveedores, con respaldo automático' },
      { n: '2', label: 'Medios de cobro a elegir' },
    ],
    tecnico: [
      {
        k: 'Avisos de pago repetidos',
        v: 'Los avisos de pago pueden llegar más de una vez. El pedido solo avanza si estaba esperando el pago, así un aviso repetido no genera otra recarga.',
      },
      {
        k: 'Monto exacto',
        v: 'El sistema compara lo que entró con el precio del pedido. Si no coincide, no lo aprueba solo: queda para que lo revise una persona.',
      },
      {
        k: 'Contraseñas y registros',
        v: 'Las contraseñas se guardan con Argon2id y los registros del servidor ocultan claves y credenciales.',
      },
      {
        k: 'Pruebas automáticas',
        v: 'Vitest y Supertest cubren la API, y la base se maneja con Prisma y migraciones versionadas.',
      },
    ],
    testimonio: null,
    portada: '/proyectos/tienda-portada.webp',
    tarjeta: '/proyectos/tienda-tarjeta.webp',
    video: null,
    galeria: [
      { src: '/proyectos/tienda-2.webp', alt: 'Paquete elegido y resumen de la recarga, con precios de ejemplo' },
      { src: '/proyectos/tienda-movil.webp', alt: 'La tienda en el celular' },
    ],
  },

  {
    slug: 'hardstore-asesor',
    name: 'HardStore',
    year: '2026',
    kind: 'Tienda de hardware',
    what: 'Asesor de ventas con IA',
    sitio: null,
    lugar: 'Proyecto propio',
    rol: 'Diseño, frontend, backend e integración con el modelo',
    duracion: 'Proyecto propio',
    stack: ['React', 'Vite', 'Node', 'Express', 'TypeScript', 'MySQL', 'Docker', 'Groq'],

    resumen:
      'Un asesor que se suma a la web que un comercio ya tiene. El visitante pregunta en su idioma, el modelo deduce las especificaciones que nunca escribió y busca en el catálogo real de la tienda.',
    desafio:
      'El que entra a comprar una pieza de computadora casi nunca sabe qué necesita. Un buscador con filtros no le sirve: para filtrar por socket o por TDP primero hay que saber qué son. Y un chatbot de preguntas frecuentes contesta cualquier cosa menos qué producto comprar.',
    solucion:
      'El modelo recibe la pregunta junto con una herramienta de búsqueda. En vez de contestar de memoria, pide las búsquedas con los criterios que dedujo, el backend las corre contra la base y recién ahí redacta, nombrando únicamente lo que existe en stock. Si no encuentra nada, relaja la búsqueda y lo aclara en vez de decir que no hay.',
    entregables: [
      'Asesor que consulta el stock real',
      'Catálogo con fichas de producto',
      'La clave del modelo nunca llega al navegador',
      'El modelo solo puede nombrar lo que devolvió la búsqueda',
      'Pruebas de seguridad, incluida inyección de instrucciones',
    ],
    datos: [
      { n: '41', label: 'Productos en el catálogo' },
      { n: '6', label: 'Categorías' },
      { n: '296 ms', label: 'Carga inicial' },
    ],
    tecnico: [
      {
        k: 'Tool use',
        v: 'El modelo no contesta de memoria: pide búsquedas con criterios estructurados, el backend las ejecuta en MySQL y redacta con lo que volvió.',
      },
      {
        k: 'Modelo de respaldo',
        v: 'Si el modelo principal llega a su límite de uso, el pedido pasa al siguiente sin que el visitante lo note.',
      },
      {
        k: 'Costos bajo control',
        v: 'Hay límites por visitante, para todo el sitio y un cupo diario de tokens.',
      },
      {
        k: 'Contenedor mínimo',
        v: 'La imagen de Docker se construye en dos etapas y corre sin usuario root, sin el compilador ni las dependencias de desarrollo.',
      },
      {
        k: 'Pruebas de punta a punta',
        v: 'Playwright recorre el catálogo y el chat en escritorio y celular, y hay pruebas propias de inyección SQL y de instrucciones.',
      },
    ],
    testimonio: null,
    portada: '/proyectos/chatbot-portada.webp',
    tarjeta: '/proyectos/hardstore-tarjeta.webp',
    video: null,
    galeria: [
      { src: '/proyectos/chatbot-1.webp', alt: 'El asesor respondiendo con tarjetas de producto reales' },
      { src: '/proyectos/chatbot-2.webp', alt: 'Catálogo de productos de HardStore' },
      { src: '/proyectos/chatbot-3.webp', alt: 'Ficha de un producto' },
      { src: '/proyectos/chatbot-movil.webp', alt: 'El asesor funcionando en el celular' },
    ],
  },

  {
    slug: 'gimnasio',
    name: 'gimnasio.',
    year: '2026',
    kind: 'Gimnasio',
    what: 'Sitio con disciplinas, sedes y planes',
    sitio: null,
    lugar: 'Buenos Aires',
    rol: 'Diseño y desarrollo',
    duracion: 'Proyecto propio',
    stack: ['React', 'Vite', 'React Router'],

    resumen:
      'Un sitio para un gimnasio con varias sedes, donde el que llega puede ver qué se entrena, dónde y cuánto sale, sin tener que escribir para averiguarlo.',
    desafio:
      'Un gimnasio con varias disciplinas y varias sedes tiene un problema de orden: el que entra quiere saber si hay CrossFit cerca de su casa, en qué horario y cuánto cuesta. Si eso no está a la vista, termina preguntando por Instagram y esperando respuesta.',
    solucion:
      'Cada disciplina y cada sede tienen su propia página, con horarios y fotos. Los planes se comparan en una sola pantalla y el botón de WhatsApp queda siempre a mano, con el mensaje ya escrito según de dónde salió.',
    entregables: [
      'Página por disciplina y por sede',
      'Comparación de planes',
      'Preguntas frecuentes en acordeón',
      'Blog para novedades',
      'WhatsApp flotante con mensaje según la sección',
    ],
    datos: [
      { n: '274 ms', label: 'Carga inicial' },
      { n: '37', label: 'Destinos enlazados' },
      { n: '100 %', label: 'Navegable desde el celular' },
    ],
    testimonio: null,
    portada: '/proyectos/gimnasio-portada.webp',
    tarjeta: '/proyectos/gimnasio-tarjeta.webp',
    video: null,
    galeria: [
      { src: '/proyectos/gimnasio-1.webp', alt: 'Sección de disciplinas del gimnasio' },
      { src: '/proyectos/gimnasio-2.webp', alt: 'Planes y precios' },
      { src: '/proyectos/gimnasio-3.webp', alt: 'Preguntas frecuentes y cierre' },
      { src: '/proyectos/gimnasio-movil.webp', alt: 'El sitio del gimnasio en el celular' },
    ],
  },

  {
    slug: 'itech-solutions',
    name: 'iTech Solutions',
    year: '2025',
    kind: 'Venta y reparación de iPhone',
    what: 'Landing de conversión',
    sitio: null,
    lugar: 'Buenos Aires',
    rol: 'Diseño y desarrollo',
    duracion: 'Proyecto propio',
    stack: ['React', 'Vite', 'CSS propio'],

    resumen:
      'Una landing de una sola página para un taller que vende y repara iPhone, armada para que la consulta termine en WhatsApp y no en una visita que se va sin escribir.',
    desafio:
      'El que rompió el teléfono quiere dos cosas: saber si se lo arreglan y cuánto tarda. Todo lo demás sobra. Y el que viene a comprar necesita confiar en que el equipo usado no le va a fallar en una semana.',
    solucion:
      'El sitio pregunta primero qué le pasó al equipo y desde ahí arma la consulta de WhatsApp. El catálogo de usados muestra estado y garantía por escrito, y el plan canje aparece antes del precio, que es lo que destraba la compra.',
    entregables: [
      'Diagnóstico guiado «¿qué le pasó?»',
      'Catálogo de equipos con estado y garantía',
      'Plan canje',
      'Cotización por WhatsApp con el mensaje precargado',
      'Términos y política de privacidad',
    ],
    datos: [
      { n: '7', label: 'Secciones en una sola página' },
      { n: '1', label: 'Objetivo: la consulta por WhatsApp' },
      { n: '0', label: 'Frameworks de CSS' },
    ],
    testimonio: null,
    portada: '/proyectos/iphone-portada.webp',
    tarjeta: '/proyectos/iphone-tarjeta.webp',
    video: null,
    galeria: [
      { src: '/proyectos/iphone-1.webp', alt: 'Catálogo de equipos y servicios de iTech Solutions' },
      { src: '/proyectos/iphone-2.webp', alt: 'Diagnóstico guiado según la falla del equipo' },
      { src: '/proyectos/iphone-3.webp', alt: 'Plan canje y sección de contacto' },
      { src: '/proyectos/iphone-movil.webp', alt: 'La landing en el celular' },
    ],
  },

  {
    slug: 'vetclinic',
    name: 'VetClinic',
    year: '2025',
    kind: 'Veterinaria',
    what: 'Sitio institucional con turnos',
    sitio: null,
    lugar: 'Buenos Aires',
    rol: 'Diseño y desarrollo',
    duracion: 'Proyecto propio',
    stack: ['React', 'Vite', 'Framer Motion', 'Wouter'],

    resumen:
      'Un sitio para una veterinaria que tenía que transmitir calma y resolver una sola cosa bien: que el dueño de la mascota pida el turno sin llamar por teléfono.',
    desafio:
      'La gente llega a la web de una veterinaria preocupada, muchas veces de noche y desde el celular. Un sitio cargado de texto o con la guardia escondida en el pie de página no sirve en ese momento.',
    solucion:
      'La guardia 24/7 y el botón de turno quedan arriba de todo. Cada servicio tiene su ficha, con lo que incluye y cuándo hace falta. El modo oscuro no es un adorno: la mitad de las consultas llegan de madrugada.',
    entregables: [
      'Agendado de cita desde cualquier sección',
      'Ficha por servicio',
      'Modo claro y oscuro',
      'Guardia 24/7 siempre visible',
      'Transiciones suaves entre páginas',
    ],
    datos: [
      { n: '252 ms', label: 'Carga inicial' },
      { n: '2', label: 'Temas: claro y oscuro' },
      { n: '6', label: 'Secciones' },
    ],
    testimonio: null,
    portada: '/proyectos/veterinaria-portada.webp',
    tarjeta: '/proyectos/veterinaria-tarjeta.webp',
    video: null,
    galeria: [
      { src: '/proyectos/veterinaria-1.webp', alt: 'Servicios de la veterinaria' },
      { src: '/proyectos/veterinaria-2.webp', alt: 'Sección sobre la clínica y su equipo' },
      { src: '/proyectos/veterinaria-3.webp', alt: 'Testimonios y cierre del sitio' },
      { src: '/proyectos/veterinaria-movil.webp', alt: 'El sitio de la veterinaria en el celular' },
    ],
  },
]

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug)

export const getNext = (slug) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug)
  return PROJECTS[(i + 1) % PROJECTS.length]
}
