
document.addEventListener("DOMContentLoaded", function () {

    // CONTENEDOR DEL CARRUSEL

    const carrusel = document.querySelector(".coop-carrusel");

    if (!carrusel) return;


    // ELEMENTOS DEL CARRUSEL

    const track = carrusel.querySelector(".coop-carrusel-track");

    const slides = carrusel.querySelectorAll(".coop-carrusel-slide");

    const botonAnterior = carrusel.querySelector(".coop-carrusel-anterior");

    const botonSiguiente = carrusel.querySelector(".coop-carrusel-siguiente");

    const indicadores = carrusel.querySelectorAll(".coop-carrusel-dot");


    // POSICION ACTUAL

    let posicionActual = 0;

    const totalSlides = slides.length;


    // FUNCION PARA CAMBIAR DE TARJETA

    function mostrarSlide(posicion) {

        // Evitar salir de los límites del carrusel

        if (posicion < 0) {

            posicionActual = totalSlides - 1;

        } else if (posicion >= totalSlides) {

            posicionActual = 0;

        } else {

            posicionActual = posicion;

        }


        // MOVER EL CARRUSEL

        track.style.transform = `translateX(-${posicionActual * 100}%)`;


        // ACTUALIZAR LOS INDICADORES

        indicadores.forEach(function (indicador, index) {

            if (index === posicionActual) {

                indicador.classList.add("activo");

                indicador.setAttribute("aria-pressed", "true");

            } else {

                indicador.classList.remove("activo");

                indicador.setAttribute("aria-pressed", "false");

            }

        });


        // ACTUALIZAR LAS TARJETAS VISIBLES PARA ACCESIBILIDAD

        slides.forEach(function (slide, index) {

            const esActivo = index === posicionActual;

            slide.setAttribute("aria-hidden", String(!esActivo));

            slide.inert = !esActivo;

        });

    }


    // BOTON ANTERIOR

    botonAnterior.addEventListener("click", function () {

        mostrarSlide(posicionActual - 1);

    });


    // BOTON SIGUIENTE

    botonSiguiente.addEventListener("click", function () {

        mostrarSlide(posicionActual + 1);

    });


    // CIRCULITOS INDICADORES

    indicadores.forEach(function (indicador, index) {

        indicador.addEventListener("click", function () {

            mostrarSlide(index);

        });

    });


    // INICIAR CARRUSEL

    mostrarSlide(0);

});
