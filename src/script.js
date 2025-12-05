// src/script.js

/**
 * Determina la ruta base para los componentes HTML según la ubicación del archivo actual.
 * Si el archivo está en una subcarpeta como /secciones/, ajusta la ruta con "../".
 */
function obtenerRutaBase() {
    const path = window.location.pathname;
    if (path.includes("/secciones/")) return "../components/";
    return "./components/";
}

/**
 * Carga un componente HTML en un contenedor con ID específico.
 * @param {string} id - ID del contenedor donde se insertará el HTML.
 * @param {string} ruta - Ruta relativa al archivo HTML del componente.
 */
async function cargarComponente(id, ruta) {
    try {
        const respuesta = await fetch(ruta);
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        const html = await respuesta.text();
        document.getElementById(id).innerHTML = html;
    } catch (error) {
        console.error(`❌ Error al cargar ${ruta}:`, error);
    }
}

// Inicializa la carga de componentes al cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
    const base = obtenerRutaBase();
    cargarComponente("header-container", `${base}Header.html`);
    cargarComponente("footer-container", `${base}Footer.html`);
    cargarComponente("carrito-container", `${base}Carrito.html`);

    // Puedes agregar aquí más lógica de inicialización si es necesario
});