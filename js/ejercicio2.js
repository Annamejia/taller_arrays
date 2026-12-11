const listaNumeros = [];
const formulario = document.getElementById("formulario");
const campo = document.getElementById("numero");
const lista = document.getElementById("lista");
const suma = document.getElementById("suma");
const promedio = document.getElementById("promedio");
const mayor = document.getElementById("mayor");
const menor = document.getElementById("menor");

function mostrarResultados() {
    lista.innerHTML = "";

    // No se calcula nada si el arreglo está vacío
    if (listaNumeros.length === 0) {
        suma.textContent = "";
        promedio.textContent = "";
        mayor.textContent = "";
        menor.textContent = "";
        return;
    }

    let total = 0;
    let numMayor = listaNumeros[0];
    let numMenor = listaNumeros[0];

    for (let i = 0; i < listaNumeros.length; i++) {
        lista.innerHTML += `<li>${listaNumeros[i]}</li>`;
        total += listaNumeros[i];

        if (listaNumeros[i] > numMayor) {
            numMayor = listaNumeros[i];
        }

        if (listaNumeros[i] < numMenor) {
            numMenor = listaNumeros[i];
        }
    }

    let media = total / listaNumeros.length;

    suma.textContent = `Suma: ${total}`;
    promedio.textContent = `Promedio: ${media.toFixed(2)}`;
    mayor.textContent = `Número mayor: ${numMayor}`;
    menor.textContent = `Número menor: ${numMenor}`;
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    // Valida que se ingrese un valor antes de agregarlo
    if (campo.value.trim() === "") {
        alert("Debe ingresar un número.");
        return;
    }

    listaNumeros.push(Number(campo.value));
    mostrarResultados();
    campo.value = "";
    campo.focus();
});
