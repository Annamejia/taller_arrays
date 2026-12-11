const productos = [];
const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tabla");
const totalGeneral = document.getElementById("totalGeneral");

function mostrarProductos() {
    tabla.innerHTML = "";
    let total = 0;

    for (let i = 0; i < productos.length; i++) {
        const p = productos[i];
        const subtotal = p.precio * p.cantidad;
        total += subtotal;

        tabla.innerHTML += `<tr>
            <td>${p.nombre}</td>
            <td>${p.precio.toFixed(2)}</td>
            <td>${p.cantidad}</td>
            <td>${subtotal.toFixed(2)}</td>
        </tr>`;
    }

    totalGeneral.textContent = productos.length > 0 ? `Total general: ${total.toFixed(2)}` : "";
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("producto").value.trim();
    const precio = Number(document.getElementById("precio").value);
    const cantidad = Number(document.getElementById("cantidad").value);

    if (nombre === "" || precio < 0 || cantidad < 1) {
        alert("Revise los datos del producto.");
        return;
    }

    // Cada producto es un objeto guardado dentro del arreglo
    productos.push({ nombre: nombre, precio: precio, cantidad: cantidad });
    mostrarProductos();
    formulario.reset();
    document.getElementById("producto").focus();
});
