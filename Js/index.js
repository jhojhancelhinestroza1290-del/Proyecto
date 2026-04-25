
document.addEventListener("DOMContentLoaded", () => {
    // Elementos del DOM
    const carritoCount = document.getElementById('carrito-count');
    const tablaCarrito = document.querySelector('#lista-carrito tbody');
    const totalSpan = document.getElementById('total-carrito');
    const dropdownCarrito = document.getElementById('carrito-dropdown');
    const carritoIcono = document.getElementById('carrito-icono');

    let carrito = [];
    let totalItems = 0;

    // Mostrar/ocultar dropdown del carrito
    carritoIcono.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownCarrito.classList.toggle('show');
    });

    // Renderizar tabla del carrito
    function renderizarCarrito() {
        tablaCarrito.innerHTML = '';
        let total = 0;

        carrito.forEach((item, index) => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;

            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td><img src="${item.img}" width="50" height="50" style="object-fit: cover;" alt="${item.titulo}"></td>
                <td>${item.titulo}</td>
                <td>$${item.precio.toLocaleString()}</td>
                <td>${item.cantidad}</td>
                <td>$${subtotal.toLocaleString()}</td>
                <td><button class="btn-eliminar" data-index="${index}" title="Eliminar">🗑️</button></td>
            `;
            tablaCarrito.appendChild(fila);
        });

        totalSpan.textContent = total.toLocaleString();

        // Asignar eventos a botones de eliminar
        document.querySelectorAll('.btn-eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.closest('button').getAttribute('data-index'));
                eliminarDelCarrito(index);
            });
        });
    }

    // Eliminar producto del carrito
    function eliminarDelCarrito(index) {
        totalItems -= carrito[index].cantidad;
        if (totalItems < 0) totalItems = 0;
        carrito.splice(index, 1);
        carritoCount.textContent = totalItems;
        renderizarCarrito();
    }

    // Agregar producto al carrito
    function agregarAlCarrito(producto) {
        const existente = carrito.find(item => item.id === producto.id);
        if (existente) {
            existente.cantidad += 1;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }
        totalItems++;
        carritoCount.textContent = totalItems;
        renderizarCarrito();
    }

    // Evento para botones "Agregar al carrito"
    const botonesAgregar = document.querySelectorAll('.btn-add-cart');
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', (e) => {
            e.preventDefault();

            const tarjeta = e.target.closest('.producto');
            if (!tarjeta) return;

            const id = tarjeta.getAttribute('data-id');
            const img = tarjeta.querySelector('img').src;
            const titulo = tarjeta.querySelector('.card-title').textContent.trim();
            const precioTexto = tarjeta.querySelector('.card-price').textContent;
            const precio = parseFloat(precioTexto.replace(/[^0-9]/g, ''));

            const producto = { id, img, titulo, precio };

            // Feedback visual
            boton.textContent = "¡Agregado!";
            setTimeout(() => {
                boton.textContent = "Agregar al carrito";
            }, 1000);

            agregarAlCarrito(producto);
        });
    });

    // Cerrar dropdown si se hace clic fuera
    document.addEventListener('click', (e) => {
        if (!dropdownCarrito.contains(e.target) && !carritoIcono.contains(e.target)) {
            dropdownCarrito.classList.remove('show');
        }
    });
});