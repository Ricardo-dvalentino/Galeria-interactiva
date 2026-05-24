// Imagen inicial

const imagenInicial = "https://cuscoperu.b-cdn.net/wp-content/uploads/2025/03/Mirador-de-San-Cristobal-768x432.webp";

// Imagen cuando pasa el mouse

const imagenMouse = "https://i0.wp.com/peruadventuretrek.com/blog/wp-content/uploads/2023/03/vista-panoramica-qenqo-peruadventuretrek.jpg?fit=780%2C400&ssl=1";

function cambiarImagen() {
    const imagen = document.getElementById("imagen-1");

    imagen.src = imagenMouse;
    imagen.alt = "Sacsayhuamán";
}

function volverimagen() {
    const imagen = document.getElementById("imagen-1");

    imagen.src = imagenInicial;
    imagen.alt = "Mirador de San Cristobal";
}