/**
 * @file Script principal para la aplicación web Tecnológicos.
 * Gestiona la carga de datos, renderizado de vistas (tarjetas, detalle, sobre nosotros),
 * enrutamiento basado en hash y la funcionalidad de búsqueda.
 */
// --- DATOS GLOBALES ---
/**
 * Array que contiene la información de los móviles.
 * @type {Array<object>}
 *
 * @typedef {object} Movil
 * @property {string} marca - La marca del móvil.
 * @property {string} modelo - El modelo del móvil.
 * @property {number} precio - El precio del móvil.
 * @property {string} texto - Descripción detallada del móvil.
 * @property {boolean} novedad - Indica si el móvil es una novedad.
 * @property {string} img - URL de la imagen del móvil.
 */
let arrayMoviles = [
  {
    marca: "Xiaomi",
    modelo: "Redmi Note 14",
    precio: 349.99,
    texto: "El Xiaomi Redmi Note 14 es la última incorporación de Xiaomi a su serie de smartphones de gama media, ofreciendo un equilibrio perfecto entre rendimiento y características avanzadas a un precio asequible. Equipado con una pantalla AMOLED de 6.67 pulgadas con resolución Full HD+, ofrece colores vibrantes y una excelente visibilidad bajo la luz directa del sol. Su procesador MediaTek Dimensity 8200 5G asegura un rendimiento fluido tanto en tareas diarias como en juegos exigentes. El sistema de cámaras incluye una lente principal de 50 MP con IA para fotos nítidas y detalladas, mientras que su batería de 5000 mAh con carga rápida de 67W asegura que puedas usar el dispositivo durante todo el día sin preocupaciones. Además, el Redmi Note 14 corre MIUI 14 basado en Android 13, proporcionando una experiencia de usuario optimizada y características adicionales como la personalización avanzada.",
    novedad: true,
    img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR12yIZcdUfVzzOjnogOmm_oUm6FyB-d-kUuF2NRcdxQFQayIL-xmEzB2MU0ySaaCFwyJARh6UtMzH0cOoPRIvfBJYjbtJZ",
  },
  {
    marca: "Xiaomi",
    modelo: "Redmi Note 14 pro",
    precio: 349.99,
    texto:
      "El Xiaomi Redmi Note 14 Pro es un smartphone de gama media que destaca por su pantalla AMOLED de 6.67 pulgadas con resolución Full HD+ y una tasa de refresco de 120 Hz, su rendimiento potente gracias al procesador MediaTek Dimensity de última generación y hasta 12 GB de RAM, así como una cámara principal de 200 MP diseñada para ofrecer excelentes fotos y vídeos en 4K en distintas condiciones de luz. Además, cuenta con una batería de 5000 mAh que soporta carga rápida de 67 W, una interfaz fluida y personalizada gracias a MIUI basado en Android, y varias opciones de conectividad como 5G, NFC y una toma de auriculares de 3.5 mm. Todo esto con un diseño moderno y elegante de materiales de buena calidad que proporcionan una experiencia de usuario eficiente y avanzada.",
    novedad: true,
    img: "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MMS_147826772?x=536&y=402&format=jpg&quality=80&sp=yes&strip=yes&trim&ex=536&ey=402&align=center&resizesource&unsharp=1.5x1+0.7+0.02&cox=0&coy=0&cdx=536&cdy=402",
  },
  {
    marca: "Xiaomi",
    modelo: "13T Pro",
    precio: 749.99,
    texto:
      "El Xiaomi 13T Pro es un smartphone de gama alta diseñado para ofrecer una experiencia premium con características sobresalientes. Con una pantalla AMOLED de 6.67 pulgadas y resolución 3200 x 1440, garantiza una visualización nítida y vibrante, ideal para contenido multimedia. Además, cuenta con un potente procesador MediaTek Dimensity 9200 Ultra, lo que asegura un rendimiento fluido en aplicaciones exigentes y juegos. Su sistema de cámaras Leica de 50 MP + 50 MP + 50 MP ofrece fotografías de calidad profesional, con un enfoque en colores precisos y detalles finos, además de grabación en 8K. La batería de 5000 mAh soporta carga rápida de 120W, alcanzando el 100% de carga en aproximadamente 19 minutos. El Xiaomi 13T Pro también está equipado con 12 GB de RAM y 256 GB de almacenamiento interno, proporcionando una gran capacidad para multitarea y almacenamiento de archivos. Con conectividad 5G, Wi-Fi 6 y un diseño elegante en vidrio y aluminio, el Xiaomi 13T Pro es una opción excelente para aquellos que buscan un dispositivo de alto rendimiento y calidad fotográfica.",
    novedad: false,
    img: "https://i02.appmifile.com/428_operator_sg/31/12/2024/0303cb5b1e57dd62ba287162983a288f.png?f=webp",
  },
  {
    marca: "Xiaomi",
    modelo: "MIX Flip",
    precio: 1299.99,
    texto: "El Xiaomi Mix Flip es un smartphone plegable de gama alta que combina un diseño innovador con un rendimiento impresionante. Con una pantalla AMOLED de 6.52 pulgadas que se despliega en un tamaño más grande cuando se abre, ofrece una experiencia visual inmersiva y fluida. Su procesador Qualcomm Snapdragon 8+ Gen 1 garantiza un rendimiento sobresaliente en multitarea y juegos exigentes. El dispositivo cuenta con un sistema de cámaras de alta calidad, que incluye un sensor principal de 108 MP, permitiendo capturar fotos nítidas y detalladas en diversas condiciones de luz. La batería de 4500 mAh soporta carga rápida de 67W, logrando una carga completa en menos de una hora. Además, cuenta con 8 GB de RAM y 256 GB de almacenamiento interno, proporcionando suficiente espacio para aplicaciones y archivos. El diseño plegable del Mix Flip es elegante y práctico, ofreciendo la comodidad de un smartphone compacto cuando está cerrado y una pantalla grande cuando está abierto. Con conectividad 5G, Wi-Fi 6 y una experiencia de usuario optimizada, el Xiaomi Mix Flip es ideal para quienes buscan lo último en innovación y tecnología.",
    novedad: false,
    img: "https://i05.appmifile.com/559_item_es/18/09/2024/09d894513db39e0394673f14b47ff461!400x400!85.png"
  },
  {
    marca: "Apple",
    modelo: "iPhone 16 Pro",
    precio: 1499.99,
    texto: "El iPhone 16 Pro es la última joya de Apple en su línea de smartphones premium, ofreciendo un diseño elegante, un rendimiento impresionante y una cámara de nivel profesional. Equipado con el chip A17 Pro, el iPhone 16 Pro asegura un rendimiento fluido y eficiente en multitarea, juegos y aplicaciones exigentes. Su pantalla Super Retina XDR OLED de 6.1 pulgadas ofrece colores vibrantes y negros profundos, con una tasa de refresco adaptativa de hasta 120Hz. La cámara triple de 48 MP, con sensores mejorados y un nuevo modo de fotografía, permite capturar imágenes de calidad profesional en todas las condiciones. Además, el iPhone 16 Pro incluye un sensor LiDAR para mejorar el enfoque y las capacidades de realidad aumentada. La batería dura todo el día y es compatible con carga rápida y carga inalámbrica. Con una nueva opción de almacenamiento de hasta 1TB, ofrece un amplio espacio para aplicaciones, fotos y videos. Con conectividad 5G, iOS 17 y mejoras en la privacidad, el iPhone 16 Pro es la elección perfecta para quienes buscan lo mejor en tecnología móvil.",
    novedad: true,
    img: "https://www.yaphone.com/6357-thickbox_default/apple-iphone-16-pro-max.jpg"
  },
  {
    marca: "Apple",
    modelo: "iPhone 16",
    precio: 959.99,
    texto: "El iPhone 16 es el nuevo modelo de Apple en la línea de smartphones premium, con un diseño refinado, rendimiento potente y mejoras en su sistema de cámaras. Equipado con el chip A16 Bionic, el iPhone 16 ofrece un rendimiento rápido y eficiente para juegos, multitarea y aplicaciones exigentes. La pantalla OLED de 6.1 pulgadas con resolución Full HD+ ofrece una experiencia visual impresionante, con colores vibrantes y negros profundos. La cámara principal de 48 MP, junto con el nuevo sistema de estabilización óptica de imagen, permite capturar fotos nítidas y detalladas en cualquier condición de luz. Además, la batería del iPhone 16 proporciona una duración de todo el día y es compatible con carga rápida y carga inalámbrica. El dispositivo también soporta conectividad 5G, lo que permite velocidades de descarga ultra rápidas. Con el sistema operativo iOS 17 y funciones avanzadas de privacidad, el iPhone 16 sigue siendo una excelente opción para quienes buscan un teléfono de alta gama con lo último en tecnología.",
    novedad: true,
    img: "https://www.yaphone.com/6343-thickbox_default/apple-iphone-16.jpg"
  },
  {
    marca: "Apple",
    modelo: "iPhone 15",
    precio: 999.99,
    texto: "El iPhone 15 de Apple presenta un diseño elegante y robusto con una pantalla OLED de 6.1 pulgadas que ofrece colores vibrantes y una experiencia visual nítida. Equipado con el chip A16 Bionic, el iPhone 15 proporciona un rendimiento fluido y eficiente para aplicaciones y juegos exigentes. La cámara principal de 48 MP permite capturar fotos de alta calidad en una variedad de condiciones de luz, mientras que la cámara frontal de 12 MP mejora las selfies y las videollamadas. Además, el dispositivo cuenta con una batería de larga duración que soporta carga rápida y carga inalámbrica, así como la conectividad 5G para descargas y streaming rápidos. El iPhone 15 viene con iOS 17, que ofrece nuevas características de privacidad y optimización del sistema para una experiencia más segura y personalizada.",
    novedad: false,
    img: "https://m.media-amazon.com/images/I/71vKy5OHuPL.jpg"
  },
  {
    marca: "Samsung",
    modelo: "Galaxy S24 Ultra",
    precio: 1399.99,
    texto: "El Samsung Galaxy S24 Ultra es un smartphone de gama alta que destaca por su rendimiento excepcional y sus características avanzadas. Con una pantalla Dynamic AMOLED 2X de 6.8 pulgadas y una tasa de refresco de 120 Hz, ofrece una experiencia visual impresionante, perfecta para el consumo de contenido multimedia y juegos. Equipado con el procesador Exynos 2400 (en algunas regiones) o Snapdragon 8 Gen 3, garantiza un rendimiento fluido incluso con las tareas más exigentes. La cámara principal de 200 MP y el sistema de cámaras con zoom óptico 10x permite capturar imágenes con una calidad sobresaliente, ya sea en condiciones de baja luz o en escenas de alta resolución. Además, cuenta con una batería de 5000 mAh que soporta carga rápida de 45W y carga inalámbrica, y la conectividad 5G asegura una navegación y descargas ultrarrápidas. El Galaxy S24 Ultra viene con One UI 6.0, basado en Android 14, brindando nuevas herramientas de personalización y privacidad.",
    novedad: true,
    img: "https://i.blogs.es/5fbfb5/s24-2/500_333.jpeg"
  }  ,
  {
      marca: "Samsung",
      modelo: "Galaxy Z Fold 6",
      precio: 2129.00,
      texto: "El Samsung Galaxy Z Fold 6 es el último modelo plegable de la serie Galaxy Z, que ofrece una experiencia premium tanto en su diseño como en su rendimiento. Con una pantalla principal Dynamic AMOLED 2X de 7.6 pulgadas y una tasa de refresco de 120 Hz, se despliega para ofrecer una experiencia visual envolvente y fluida. La pantalla externa Super AMOLED de 6.2 pulgadas permite usar el dispositivo de manera compacta cuando está cerrado. Equipado con el procesador Snapdragon 8 Gen 3, el Galaxy Z Fold 6 garantiza un rendimiento rápido y eficiente, adecuado para multitareas y juegos de alta demanda. Su sistema de cámaras, con una principal de 50 MP y lentes ultra gran angular y telefoto, ofrece una gran versatilidad para capturar fotos y videos en cualquier situación. La batería de 4400 mAh soporta carga rápida de 25W y carga inalámbrica, asegurando que el dispositivo dure todo el día. Con el sistema operativo One UI 6.0 basado en Android 14, el Z Fold 6 proporciona una interfaz optimizada para su diseño plegable, mejorando la productividad y la experiencia general del usuario.",
      novedad: true,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIq0Ow8PZ7kexdK2uE63P3G4hpUT_fSnCV9Q&s"
    },
    {
      marca: "Samsung",
      modelo: "Galaxy A16",
      precio: 249.99,
      texto: "El Samsung Galaxy A16 es un smartphone de gama media con un diseño elegante y funcionalidades esenciales para quienes buscan un dispositivo accesible sin comprometer el rendimiento básico. Cuenta con una pantalla PLS LCD de 6.5 pulgadas y resolución HD+ para ofrecer una visualización cómoda y clara. En cuanto a rendimiento, el A16 está equipado con un procesador Exynos 850, adecuado para tareas cotidianas como navegación por Internet, redes sociales y visualización de contenido multimedia. Su sistema de cámaras incluye una lente principal de 50 MP, acompañada de un sensor de profundidad y macro para fotos versátiles. La batería de 5000 mAh garantiza una duración prolongada, y soporta carga rápida de 15W. El dispositivo corre One UI 5.1 basado en Android 13, ofreciendo una experiencia de usuario fluida y características útiles como el Modo de una sola mano.",
      novedad: false,
      img: "https://cdn.sotel.de/images/1001253656/samsung-a166b-galaxy-a16-5g-128-gb-light-gray-ohne-simlock-o-001.jpg"
    }
];
// --- ELEMENTOS DEL DOM ---
const mainContentArea = document.getElementById("salidaCards");
const mainElement = document.getElementById("main-content");
const searchInput = document.getElementById("searchInput");
const searchResultsAnnouncer = document.getElementById("search-results-announcer"); // ARIA Live Region
const defaultTitle = "Tecnológicos"; // Título base para la página

// ========================================================================
//  RENDERIZADO DE TARJETAS (VISTA PRINCIPAL / NOVEDADES)
// ========================================================================
/**
 * Renderiza las tarjetas de móviles en el área de contenido principal.
 * Filtra los datos basados en el término de búsqueda actual y si se está en la vista de "Novedades".
 * Anuncia los resultados de la búsqueda a través de la región ARIA Live.
 *
 * @param {Array<Movil>} dataToRender - El array completo de datos de móviles.
 * @param {boolean} [isNovedades=false] - Indica si solo se deben mostrar las novedades.
 */
function renderCards(dataToRender, isNovedades = false) {
    if (!mainContentArea || !searchResultsAnnouncer || !mainElement) {
        console.error("Error crítico: Elementos del DOM requeridos no encontrados (salidaCards, search-results-announcer o main-content).");
        if (mainContentArea) mainContentArea.innerHTML = "<p class='text-center text-danger mt-5'>Error al cargar el contenido.</p>";
        return;
    }
    let filteredData = [...dataToRender];
    const currentQuery = searchInput ? searchInput.value.toLowerCase().trim() : "";
    if (currentQuery) {
         filteredData = filteredData.filter(movil => {
             const brandAndModel = `${movil.marca} ${movil.modelo}`.toLowerCase();
             return brandAndModel.includes(currentQuery);
         });
    }
    if (isNovedades) {
        filteredData = filteredData.filter(item => item.novedad);
    }
    if (searchInput) searchInput.style.visibility = "visible";
    let htmlContent = "";
    const resultsCount = filteredData.length;
    let announcement = "";
    if (currentQuery) {
        const type = isNovedades ? (resultsCount === 1 ? 'novedad' : 'novedades') : (resultsCount === 1 ? 'móvil' : 'móviles');
        if (resultsCount === 0) {
            announcement = `No se encontraron ${type} para su búsqueda "${currentQuery}".`;
        } else {
            announcement = `Se ${resultsCount === 1 ? 'encontró' : 'encontraron'} ${resultsCount} ${type} para "${currentQuery}".`;
        }
        searchResultsAnnouncer.textContent = announcement;
    } else {
        searchResultsAnnouncer.textContent = '';
    }
    htmlContent += "<div class='container-fluid text-center cardsMovil mt-4'><div class='row g-4 align-items-stretch'>";
    if (resultsCount === 0) {
        const message = currentQuery ? announcement : (isNovedades ? 'No hay novedades para mostrar.' : 'No hay móviles para mostrar.');
        htmlContent += `<div class='col-12'><p class='mt-5 fs-5'>${message}</p></div>`;
    } else {
        filteredData.forEach((item) => {
            const originalIndex = arrayMoviles.findIndex(originalItem =>
                originalItem.modelo === item.modelo && originalItem.marca === item.marca && originalItem.precio === item.precio
            );
            if (originalIndex !== -1) {
                htmlContent += `
                <div class='col-12 col-md-6 col-lg-4 d-flex'>
                    <!-- El enlace envuelve toda la tarjeta para hacerla clickeable -->
                    <a href="#card/${originalIndex}" class="card-link" aria-label="Ver detalles de ${item.marca} ${item.modelo}">
                        <div class='card w-100'>
                            <!-- loading="lazy" mejora el rendimiento al diferir la carga de imágenes fuera de pantalla -->
                            <img class='card-img-top' src="${item.img}" alt="Imagen de ${item.marca} ${item.modelo}" loading="lazy">
                            <div class='card-body'>
                                <!-- Contenedor extra para asegurar que el precio/badge se alinee abajo -->
                                <div style="flex-grow: 1; display: flex; flex-direction: column;">
                                    <h2 class='card-title h5'>${item.marca} ${item.modelo}</h2>
                                    <p class="card-text-description">${item.texto}</p>
                                </div>
                                <div>
                                    <p class="card-price"><strong>Precio:</strong> ${item.precio.toFixed(2)}€</p>
                                    ${item.novedad ? "<span class='badge bg-success' aria-hidden='true'>Novedad</span>" : ""}
                                </div>
                            </div>
                        </div>
                    </a>
                </div>`;
            } else {
                console.warn("No se pudo encontrar el índice original para el item:", item);
            }
        });
    }
    htmlContent += "</div></div>";
    mainContentArea.innerHTML = htmlContent;
}

// ========================================================================
//  RENDERIZADO DE VISTA DE DETALLE
// ========================================================================
/**
 * Carga y muestra la vista de detalle para un móvil específico basado en su ID (índice).
 * Actualiza el título de la página y gestiona el foco.
 *
 * @param {string|number} id - El índice (como string o número) del móvil en `arrayMoviles`.
 */
function loadCardDetails(id) {
    if (!mainContentArea || !mainElement) {
        console.error("Error crítico: Elementos del DOM requeridos no encontrados (salidaCards o main-content).");
        return;
    }
    const numericId = parseInt(id, 10);
    if (isNaN(numericId) || numericId < 0 || numericId >= arrayMoviles.length) {
        console.error("ID inválido para loadCardDetails:", id);
        mainContentArea.innerHTML = "<p class='text-center mt-5 text-danger'>Error: Móvil no válido.</p>";
        document.title = `Error - ${defaultTitle}`;
        setTimeout(() => { mainElement.focus(); }, 50);
        return;
    }
    const cardData = arrayMoviles[numericId];
    if (!cardData) {
        console.error("Datos de tarjeta no encontrados para ID:", numericId);
        mainContentArea.innerHTML = "<p class='text-center mt-5 text-danger'>Error: No se encontraron datos para este móvil.</p>";
        document.title = `Error - ${defaultTitle}`;
        setTimeout(() => { mainElement.focus(); }, 50);
        return;
    }
    document.title = `${cardData.marca} ${cardData.modelo} - ${defaultTitle}`;
    if (searchInput) searchInput.style.visibility = "hidden";
    const detailHTML = `
      <div class="container mt-4 detail-view">
           <!-- Breadcrumb para navegación -->
           <nav aria-label="breadcrumb">
               <ol class="breadcrumb">
                   <li class="breadcrumb-item"><a href="#/">Inicio</a></li>
                   <li class="breadcrumb-item active" aria-current="page">${cardData.marca} ${cardData.modelo}</li>
               </ol>
           </nav>
          <h1 class="text-center mb-4 h2" tabindex="-1">
            ${cardData.marca} ${cardData.modelo}
            ${cardData.novedad
                ? '<span class="badge bg-success fs-6 align-middle ms-2" aria-hidden="true">NOVEDAD</span><span class="visually-hidden"> (Novedad)</span>'
                : ""
            }
          </h1>
          <div class="row justify-content-center align-items-start">
              <div class="col-lg-5 col-md-6 text-center">
                    <div class="image-container mb-3 mb-md-0">
                       <img src="${cardData.img}" class="imagenApar img-fluid" alt="Imagen detallada de ${cardData.marca} ${cardData.modelo}">
                   </div>
              </div>
              <div class="col-lg-7 col-md-6">
                  <div class="fondoTexto">
                      <div class="card-body p-0">
                           <h2 class="h5 visually-hidden">Descripción</h2>
                          <p class="card-text">${cardData.texto}</p>
                          <p class="card-price text-center fs-4 mt-4"><strong>Precio:</strong> ${cardData.precio.toFixed(2)}€</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      <div style="height:50px;"></div>
    `;
   mainContentArea.innerHTML = detailHTML;
   setTimeout(() => {
       const heading = mainContentArea.querySelector("h1");
       if (heading) {
           heading.focus();
       } else {
            mainElement.focus();
       }
   }, 50);
   const breadcrumbLink = mainContentArea.querySelector('.breadcrumb-item a');
   if (breadcrumbLink) {
        breadcrumbLink.addEventListener('click', (e) => {
            e.preventDefault();
            goBack();
        });
   }
}

// ========================================================================
//  RENDERIZADO DE PÁGINA "SOBRE NOSOTROS"
// ========================================================================
/**
 * Renderiza el contenido de la página "Sobre Nosotros".
 * Actualiza el título y gestiona el foco.
 */
function sobrenosotros() {
    if (!mainContentArea || !mainElement) {
         console.error("Error crítico: Elementos del DOM requeridos no encontrados (salidaCards o main-content).");
        return;
    }
    document.title = `Sobre Nosotros - ${defaultTitle}`;
    if (searchInput) searchInput.style.visibility="hidden";
    const aboutHTML = `
    <div class="container mt-4 sobre-nosotros-section" style="max-width:1000px;">
      <h1 class="mb-4 text-center fw-bold" tabindex="-1">Sobre Nosotros</h1>
      <section aria-labelledby="mision">
        <div class="row mb-5 align-items-center">
          <div class="col-md-7 order-2 order-md-1">
            <h2 class="h3 mb-3" id="mision">Nuestra Misión</h2>
            <p class="txtSobreNosotros">En Tecnológicos, nos especializamos en ofrecerte la información más completa y detallada sobre los teléfonos móviles disponibles en el mercado. Nuestra misión es ser tu fuente de confianza para explorar, conocer y comparar los últimos avances tecnológicos en el mundo de los smartphones. Nos enfocamos en analizar cada modelo y destacar las características que lo hacen único, para que puedas tomar decisiones informadas y encontrar el dispositivo que mejor se adapte a tus necesidades. En un sector en constante evolución, trabajamos incansablemente para mantenerte al día con las tendencias y novedades que están marcando la diferencia en el mundo de los móviles.</p>
          </div>
          <div class="col-md-5 order-1 order-md-2">
            <img class="img-fluid rounded shadow-sm mx-auto d-block" src="https://ekosnegocios.com/image/posts/March2021/pmXQWRDgU3yHt6ki9Me3.jpg" alt="Equipo discutiendo estrategias en una reunión de empresa." loading="lazy">
          </div>
        </div>
      </section>
      <section aria-labelledby="pasion">
        <div class="row mb-5 align-items-center">
           <div class="col-md-5 order-1 order-md-1">
            <img class="img-fluid rounded shadow-sm mx-auto d-block" src="https://www.revistaeyn.com/binrepository/1200x703/0c0/0d0/none/26086/HMJP/reunion-virtual-trabajo_9296480_20241206162244.jpg" alt="Personas colaborando a través de una videollamada en una reunión online." loading="lazy">
          </div>
           <div class="col-md-7 order-2 order-md-2">
             <h2 class="h3 mb-3" id="pasion">Pasión por la Tecnología</h2>
             <p class="txtSobreNosotros">Como apasionados por la tecnología, en Tecnológicos no solo te mostramos los dispositivos más recientes, sino que también te acercamos a las innovaciones que transforman la forma en que nos comunicamos y vivimos. Desde teléfonos con cámaras de última generación y pantallas impresionantes hasta aquellos que ofrecen baterías de larga duración y un rendimiento incomparable, nuestra página web es un espacio donde la tecnología se convierte en una experiencia accesible y clara. Además, contamos con un equipo de expertos que analiza cada lanzamiento para asegurarse de que tengas acceso a información veraz y útil, siempre con un enfoque en la calidad y el detalle.</p>
           </div>
        </div>
      </section>
      <section aria-labelledby="plataforma">
        <div class="row mb-5 align-items-center">
           <div class="col-md-7 order-2 order-md-1">
             <h2 class="h3 mb-3" id="plataforma">Nuestra Plataforma</h2>
             <p class="txtSobreNosotros">Nuestra plataforma está diseñada para ser intuitiva y fácil de navegar. Queremos que encuentres rápidamente la información que buscas, ya sean especificaciones técnicas, comparativas entre modelos o las últimas noticias del sector. Creemos en la transparencia y en proporcionar análisis objetivos que te ayuden a entender las ventajas y desventajas de cada dispositivo. Únete a nuestra comunidad y mantente informado sobre el fascinante universo de los teléfonos móviles con Tecnológicos.</p>
           </div>
           <div class="col-md-5 order-1 order-md-2">
            <img class="img-fluid rounded shadow-sm mx-auto d-block" src="https://zen-marketing-assets.s3-us-west-2.amazonaws.com/images/emea/blog/Software-tech.jpg" alt="Un desarrollador de software trabajando concentrado en su código." loading="lazy">
          </div>
        </div>
       </section>
    </div>
    <div style="height:50px;"></div>
  `;
   mainContentArea.innerHTML = aboutHTML;
   setTimeout(() => {
       const heading = mainContentArea.querySelector("h1");
       if (heading) {
            heading.focus();
       } else {
            mainElement.focus();
       }
   }, 50);
}

// ========================================================================
//  HELPERS DE NAVEGACIÓN Y ENRUTAMIENTO
// ========================================================================
/**
 * Marca un enlace de navegación como activo y elimina la marca de los demás.
 * Actualiza el atributo aria-current para accesibilidad.
 *
 * @param {string|null} targetId - El ID del enlace a marcar como activo, o null para no marcar ninguno.
 */
function setActiveLink(targetId) {
    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
        link.classList.remove("active");
        link.removeAttribute('aria-current');
    });
    if (targetId) {
        const activeElement = document.getElementById(targetId);
        if (activeElement) {
            activeElement.classList.add("active");
            activeElement.setAttribute('aria-current', 'page');
        }
    }
}

/**
 * Navega a la vista principal (Inicio) limpiando el hash y el campo de búsqueda.
 */
function goBack() {
    if (searchInput) searchInput.value = "";
    window.location.hash = "#/";
}

/**
 * Manejador central para el evento 'hashchange'.
 * Determina qué vista mostrar (Inicio, Novedades, Sobre Nosotros, Detalle) basado en el hash de la URL.
 * Llama a la función de renderizado apropiada y gestiona el estado activo de los enlaces y el foco.
 */
function handleHashChange() {
    const hash = window.location.hash;
    if (searchResultsAnnouncer) searchResultsAnnouncer.textContent = "";
    // Limpiar búsqueda solo si no estamos navegando a un detalle (que mantiene el estado visual)
    if (!hash.startsWith("#card/")) {
        if (searchInput) searchInput.value = "";
    }

    // Gestionar visibilidad del input de búsqueda
    if (hash.startsWith("#card/") || hash === "#sobre-nosotros") {
        if (searchInput) searchInput.style.visibility = "hidden";
    } else {
        // Mostrar input en Inicio y Novedades
        if (searchInput) searchInput.style.visibility = "visible";
    }

    // Enrutamiento
    if (hash.startsWith("#card/")) {
        const id = hash.split("/")[1];
        // document.title se establece dentro de loadCardDetails
        loadCardDetails(id);
        setActiveLink(null); // Ningún enlace de nav principal activo en vista detalle
    } else if (hash === "#novedades") {
        document.title = `${defaultTitle} - Novedades`;
        renderCards(arrayMoviles, true);
        setActiveLink("novedades");
        setTimeout(() => { mainElement?.focus(); }, 50);
    } else if (hash === "#sobre-nosotros") {
        // document.title se establece dentro de sobrenosotros
        sobrenosotros();
        setActiveLink("sobreNosotros");
        // El foco se gestiona dentro de sobrenosotros
    } else { // Incluye #/ y hash vacío o inválido -> va a Inicio
        document.title = `${defaultTitle} - Inicio`;
        renderCards(arrayMoviles, false);
        setActiveLink("inicio");
        setTimeout(() => { mainElement?.focus(); }, 50);
    }
    window.scrollTo(0, 0); // Siempre scroll al top al cambiar de "página"
}

// ========================================================================
//  CONFIGURACIÓN INICIAL Y EVENT LISTENERS
// ========================================================================
document.addEventListener("DOMContentLoaded", () => {
    handleHashChange(); // Carga la vista inicial basada en el hash actual (si existe)
    window.addEventListener("hashchange", handleHashChange); // Escucha cambios de hash futuros

    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener("input", () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                // Comprueba qué vista de tarjetas está activa (Inicio o Novedades) para filtrar correctamente
                const isNovedadesActive = window.location.hash === "#novedades";
                renderCards(arrayMoviles, isNovedadesActive);
            }, 300); // Debounce: espera 300ms después de dejar de escribir
        });
    } else {
        console.warn("Elemento searchInput no encontrado.");
    }
});