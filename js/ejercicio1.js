const nombres = [];
const formulario = document.getElementById("formulario");
const campo = document.getElementById("nombre");
const lista = document.getElementById("lista");
const cantidad = document.getElementById("cantidad");

function mostrarNombres() {
    lista.innerHTML = "";
    for (let i = 0; i < nombres.length; i++) {
        lista.innerHTML += `<li>${nombres[i]}</li>`;
    }
    cantidad.textContent = `Cantidad de nombres registrados: ${nombres.length}`;
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    const nombre = campo.value.trim();

    // Evita registrar campos vacíos
    if (nombre === "") {
        alert("Debe ingresar un nombre.");
        return;
    }

    nombres.push(nombre);
    mostrarNombres();
    campo.value = "";
    campo.focus();
});

mostrarNombres();
