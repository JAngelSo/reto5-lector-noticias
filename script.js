const contenedorNoticias = document.getElementById("noticias");
const botonActualizar = document.getElementById("btnActualizar");

const urlAPI = "https://api.spaceflightnewsapi.net/v4/articles/?limit=5";

async function cargarNoticias() {
    contenedorNoticias.innerHTML = "<p>Cargando noticias...</p>";

    try {
        const respuesta = await fetch(urlAPI);

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener la información de la API.");
        }

        const datos = await respuesta.json();
        const noticias = datos.results;

        if (!noticias || noticias.length === 0) {
            contenedorNoticias.innerHTML = "<p>No hay noticias disponibles en este momento :(.</p>";
            return;
        }

        contenedorNoticias.innerHTML = "";

        noticias.forEach(function(noticia) {
            const articulo = document.createElement("article");
            articulo.classList.add("noticia");

            articulo.innerHTML = `
                <h2>
                    <a href="${noticia.url}" target="_blank">
                        ${noticia.title}
                    </a>
                </h2>
                <p>${noticia.summary}</p>
                <p><strong>Fuente:</strong> ${noticia.news_site}</p>
                <a href="${noticia.url}" target="_blank">Leer noticia completa</a>
            `;

            contenedorNoticias.appendChild(articulo);
        });

    } catch (error) {
        contenedorNoticias.innerHTML = `
            <div class="error">
                Ocurrió un error al cargar las noticias. Intenta nuevamente más tarde.
            </div>
        `;
    }
}

botonActualizar.addEventListener("click", cargarNoticias);

cargarNoticias();