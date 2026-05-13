"use strict";

const formulario = document.getElementById("formulario");

const inputNombre = document.getElementById("nombre");

const botonBorrar = document.getElementById("borrar");

const mensaje = document.getElementById("mensaje");

const visitas = document.getElementById("visitas");


// CONTADOR DE VISITAS

let contadorVisitas = localStorage.getItem("visitas");

if (contadorVisitas === null) {

    contadorVisitas = 1;

} else {

    contadorVisitas = Number(contadorVisitas) + 1;

}

localStorage.setItem("visitas", contadorVisitas);

visitas.textContent =
    "Has visitado esta página " +
    contadorVisitas +
    " veces.";


// MOSTRAR MENSAJE AL CARGAR

mostrarMensaje();


// GUARDAR NOMBRE

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const nombre = inputNombre.value;

    if (nombre.trim() === "") {

        mensaje.textContent =
            "No hay ningún nombre guardado";

        mensaje.style.color = "#ef4444";

        mensaje.style.fontStyle = "italic";

        mensaje.style.fontWeight = "normal";

        return;
    }

    localStorage.setItem("nombre", nombre);

    mostrarMensaje();

    inputNombre.value = "";

});


// BORRAR NOMBRE

botonBorrar.addEventListener("click", function () {

    localStorage.removeItem("nombre");

    mostrarMensaje();

});


// FUNCIÓN PARA MOSTRAR MENSAJE

function mostrarMensaje() {

    const nombreGuardado =
        localStorage.getItem("nombre");

    if (nombreGuardado) {

        mensaje.textContent =
            "Bienvenido/a, " + nombreGuardado;

        mensaje.style.color = "#22c55e";

        mensaje.style.fontWeight = "bold";

        mensaje.style.fontStyle = "normal";

    } else {

        mensaje.textContent =
            "No hay ningún nombre guardado";

        mensaje.style.color = "#ef4444";

        mensaje.style.fontStyle = "italic";

        mensaje.style.fontWeight = "normal";

    }

}