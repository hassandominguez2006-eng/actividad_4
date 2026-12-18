// Carrito simple: acumula cantidad y total al pulsar "Comprar"
let cantidad = 0;
let total = 0;

document.querySelectorAll(".juego .btn-comprar").forEach(function (boton) {
  boton.addEventListener("click", function () {
    const tarjeta = boton.closest(".juego");
    const nombre = tarjeta.dataset.nombre;
    const precio = parseFloat(tarjeta.dataset.precio);

    cantidad++;
    total += precio;

    boton.textContent = "Agregado";
    boton.classList.add("btn-success");
    setTimeout(function () {
      boton.textContent = "Comprar";
      boton.classList.remove("btn-success");
    }, 1500);

    document.getElementById("cantidad-carrito").textContent = cantidad;
    document.getElementById("total-carrito").textContent = "Bs " + total.toFixed(2);

    alert(nombre + " agregado\nPrecio: Bs " + precio.toFixed(2) +
          "\nProductos en el carrito: " + cantidad +
          "\nTotal acumulado: Bs " + total.toFixed(2));
  });
});
