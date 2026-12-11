const estudiantes = ["Ana Torres", "Luis Pérez", "María Gómez", "Carlos Ruiz", "Laura Díaz", "Juan Ortiz", "Sofía Castro", "Andrés Mejía"];
const lista = document.getElementById("lista");
const busqueda = document.getElementById("busqueda");
const resultado = document.getElementById("resultado");

// Mostrar todos los nombres en una lista HTML
for (let i = 0; i < estudiantes.length; i++) {
    lista.innerHTML += `<li>${estudiantes[i]}</li>`;
}

function buscarEstudiante() {
    const texto = busqueda.value.trim().toLowerCase();

    // Validar que el campo de búsqueda no esté vacío
    if (texto === "") {
        resultado.textContent = "Escriba un nombre para buscar.";
        resultado.style.color = "red";
        return;
    }

    // find() con includes() y toLowerCase(): no importan mayúsculas ni minúsculas
    const encontrado = estudiantes.find(function (nombre) {
        return nombre.toLowerCase().includes(texto);
    });

    if (encontrado) {
        resultado.textContent = `El estudiante ${encontrado} está registrado.`;
        resultado.style.color = "green";
    } else {
        resultado.textContent = "El estudiante no se encuentra registrado.";
        resultado.style.color = "red";
    }
}

document.getElementById("btnBuscar").addEventListener("click", buscarEstudiante);
