//Esperar a que el HTML esté cargado
document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formCuenta"); //Buscar el formulario por su id

    formulario.addEventListener("submit", function (evento) {  //Escuchar cuando el usuario intenta enviar el formulario
        evento.preventDefault(); //Evitar que se recargue la página
        limpiarErrores(); //Limpiar mensajes anteriores
        limpiarMensajeExito();
        let todoBien = true; //Hacer las comprobaciones y si alguna falla, cambiar a false//

        //Obtener valores de los campos
        const nombre = document.getElementById("nombre").value.trim();
        const apellido1 = document.getElementById("apellido1").value.trim();
        const apellido2 = document.getElementById("apellido2").value.trim();
        const fechaNac = document.getElementById("fechaNac").value;
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const password2 = document.getElementById("password2").value;

        //Campos obligatorios (menos apellido2)
        if (nombre === "") {
            mostrarError("errorNombre", "El nombre es obligatorio");
            todoBien = false;
        }

        if (apellido1 === "") {
            mostrarError("errorApellido1", "El primer apellido es obligatorio");
            todoBien = false;
        }

        if (fechaNac === "") {
            mostrarError("errorFechaNac", "La fecha de nacimiento es obligatoria");
            todoBien = false;
        }

        if (email === "") {
            mostrarError("errorEmail", "El email es obligatorio");
            todoBien = false;
        }

        if (password === "") {
            mostrarError("errorPassword", "La contraseña es obligatoria");
            todoBien = false;
        }

        if (password2 === "") {
            mostrarError("errorPassword2", "Debes repetir la contraseña");
            todoBien = false;
        }

        //Formato email: texto@texto.texto
        if (email !== "" && !emailValido(email)) {
            mostrarError("errorEmail", "Formato de email incorrecto");
            todoBien = false;
        }

        //Fecha no futura y mayor de edad
        if (fechaNac !== "") {
            if (esFechaFutura(fechaNac)) {
                mostrarError("errorFechaNac", "La fecha no puede ser futura");
                todoBien = false;
            } else if (!esMayorDeEdad(fechaNac)) {
                mostrarError("errorFechaNac", "Debes ser mayor de edad");
                todoBien = false;
            }
        }

        //Contraseñas iguales
        if (password !== "" && password2 !== "" && password !== password2) {
            mostrarError("errorPassword2", "Las contraseñas no coinciden");
            todoBien = false;
        }

        //Contraseña mínimo 8 caracteres
        if (password !== "" && password.length < 8) {
            mostrarError("errorPassword", "La contraseña debe tener al menos 8 caracteres");
            todoBien = false;
        }

        //Si todo está bien, mostramos mensaje y cambiamos fondo
        if (todoBien) {
            mostrarMensajeExito(nombre, apellido1);
            cambiarColorFondo();
        }
    });
});

function mostrarError(idSpan, mensaje) {
    const span = document.getElementById(idSpan);
    span.textContent = mensaje;
}

function limpiarErrores() {
    const spans = document.querySelectorAll(".error");
    spans.forEach(span => span.textContent = "");
}

function limpiarMensajeExito() {
    document.getElementById("mensajeExito").textContent = "";
}

function emailValido(email) {
    //patrón simple: algo@algo.algo
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(email);
}

function esFechaFutura(fechaStr) {
    const hoy = new Date();
    const fecha = new Date(fechaStr);
    return fecha > hoy;
}

function esMayorDeEdad(fechaStr) {
    const hoy = new Date();
    const fechaNac = new Date(fechaStr);
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }

    return edad >= 18;
}

function mostrarMensajeExito(nombre, apellido1) {
    const p = document.getElementById("mensajeExito");
    p.textContent = `Se ha creado correctamente la cuenta de ${nombre} ${apellido1}`;
}

function cambiarColorFondo() {
    document.body.style.backgroundColor = "#d4edda";
}
