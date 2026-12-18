// ===== MODO CLARO =====

const botonModo = document.getElementById("modo-claro");

botonModo.addEventListener("click", function () {
    document.body.classList.toggle("modo-claro");
});


// ===== PLEGAR MENU =====

const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", function () {
    menu.classList.toggle("oculto");

});

// ===== BUSCADOR =====

const buscador = document.getElementById("buscador");
const productos = document.querySelectorAll(".producto");
const categorias = document.querySelectorAll("#carta details");

buscador.addEventListener("input", function () {
    const texto = buscador.value.toLowerCase();

    for (const categoria of categorias) {
        categoria.open = true;
    }

    for (const producto of productos) {
        const contenido = producto.textContent.toLowerCase();

        if (contenido.includes(texto)) {
            producto.classList.remove("oculto");

        } else {

            producto.classList.add("oculto");
        }


    }

});

// ===== TIEMPO TERRAZA =====

const tiempo = document.getElementById("tiempo");
const url = "https://api.open-meteo.com/v1/forecast?latitude=40.48&longitude=-3.36&current=temperature_2m,precipitation&daily=temperature_2m_max,temperature_2m_min&forecast_days=4&timezone=Europe/Madrid";

async function cargarTiempo() {
    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Ha fallado el Servidor");

        }

        const datos = await respuesta.json();
        const grados = datos.current.temperature_2m;
        const lluvia = datos.current.precipitation;

        if (grados >= 10 && lluvia === 0) {
            tiempo.textContent = "Ahora hay " + grados + "ºC \nAhora mismo no llueve ¡Te puedes sentar en la terraza!"

        } else {
            tiempo.textContent = "Ahora hay " + grados + "ºC y " + lluvia + " mm de precipitación\n" + " Hoy mejor dentro, seguramete nuestra terraza no esté montada."
        }


    } catch (error) {
        tiempo.textContent = "Ha habido un problema, sentimos las molestias."
    }
}

cargarTiempo();