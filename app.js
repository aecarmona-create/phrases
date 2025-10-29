// ===========================================
// LÓGICA PRINCIPAL DEL CARRITO DE COMPRAS
// ===========================================

let carrito = []; // Array que almacena los productos en el carrito.

// Obtener referencias a los elementos clave del DOM
const contenedorItemsCarrito = document.getElementById('items-carrito'); // Contenedor dentro del modal
const totalCarritoModal = document.getElementById('total-carrito-modal'); // Total a pagar en el modal
const contadorCarrito = document.getElementById('contador-carrito'); // Contador en la barra de navegación
const btnFinalizarCompra = document.getElementById('btn-finalizar-compra'); // Botón de "Finalizar Compra"
const mensajeVacioModal = document.getElementById('mensaje-carrito-vacio'); // Mensaje de "Carrito vacío"


// Función para inicializar y configurar los eventos al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializar el carrito desde LocalStorage
    if (localStorage.getItem('carrito')) {
        carrito = JSON.parse(localStorage.getItem('carrito'));
    }
    
    // 2. Asignar evento a todos los botones de "Agregar al Carrito"
    // Usamos el selector ".agregar-carrito" que tienen tus botones en el HTML
    document.querySelectorAll('.agregar-carrito').forEach(boton => {
        boton.addEventListener('click', agregarAlCarrito);
    });

    // 3. Renderizar el carrito al inicio
    actualizarHTMLCarrito();
    
    // 4. Integrar tu lógica de WhatsApp
    configurarBotonWhatsapp();
});


// ===========================================
// FUNCIONES DE MANEJO DEL CARRITO
// ===========================================

/**
 * Agrega un producto al array 'carrito' basado en los data-attributes del botón.
 * @param {Event} e - Evento de click.
 */
const agregarAlCarrito = (e) => {
    // Obtener datos del producto del botón clickeado
    const idProducto = e.currentTarget.getAttribute('data-id');
    const nombreProducto = e.currentTarget.getAttribute('data-nombre');
    const precioProducto = parseFloat(e.currentTarget.getAttribute('data-precio'));

    // 1. Verificar si el producto ya está en el carrito
    const productoExistente = carrito.find(prod => prod.id === idProducto);

    if (productoExistente) {
        // Si existe, solo incrementamos la cantidad
        productoExistente.cantidad++;
    } else {
        // Si no existe, lo agregamos como nuevo ítem
        const nuevoItem = {
            id: idProducto,
            nombre: nombreProducto,
            precio: precioProducto,
            cantidad: 1
        };
        carrito.push(nuevoItem);
    }
    
    // 2. Guardar y actualizar la interfaz
    guardarCarritoEnLocalStorage();
    actualizarHTMLCarrito();
};


/**
 * Elimina un producto completamente del carrito por su ID.
 * Esta función se llama desde el HTML que genera actualizarHTMLCarrito().
 * @param {string} id - ID del producto a eliminar.
 */
const eliminarDelCarrito = (id) => {
    carrito = carrito.filter(item => item.id !== id);
    
    guardarCarritoEnLocalStorage();
    actualizarHTMLCarrito();
};


/**
 * Recalcula el total, actualiza el contador del navbar y renderiza la lista de ítems en el modal.
 */
const actualizarHTMLCarrito = () => {
    contenedorItemsCarrito.innerHTML = '';
    let total = 0;
    let cantidadTotal = 0;

    // Controlar el estado de Carrito Vacío
    if (carrito.length === 0) {
        mensajeVacioModal.style.display = 'block';
        btnFinalizarCompra.disabled = true;
    } else {
        mensajeVacioModal.style.display = 'none';
        btnFinalizarCompra.disabled = false;

        // Recorrer el carrito y generar el HTML
        carrito.forEach((item) => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            cantidadTotal += item.cantidad;

            const div = document.createElement('div');
            // Usamos las clases de Bootstrap y las del CSS que te envié (.item-carrito)
            div.classList.add('item-carrito', 'p-2', 'd-flex', 'align-items-center', 'mb-2', 'border-bottom');
            
            div.innerHTML = `
                <div class="item-info me-auto">
                    <p class="mb-0 fw-bold">${item.nombre}</p>
                    <p class="mb-0 small text-muted">Precio unitario: $${item.precio.toFixed(2)}</p>
                    <p class="mb-0 small">Cantidad: ${item.cantidad}</p>
                </div>
                <div class="item-precio me-3">
                    $${subtotal.toFixed(2)}
                </div>
                <button onclick="eliminarDelCarrito('${item.id}')" class="btn btn-danger btn-sm" aria-label="Eliminar producto">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;
            contenedorItemsCarrito.appendChild(div);
        });
    }

    // Actualizar el contador de la Navbar y el total en el modal
    contadorCarrito.innerText = cantidadTotal;
    totalCarritoModal.innerText = `$${total.toFixed(2)}`;
};


/**
 * Guarda el array 'carrito' en el almacenamiento local del navegador.
 */
const guardarCarritoEnLocalStorage = () => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
};


// ===========================================
// LÓGICA DE WHATSAPP (INTEGRADA DE TU CÓDIGO)
// ===========================================

/**
 * Configura la visibilidad del botón flotante de WhatsApp.
 */
const configurarBotonWhatsapp = () => {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    
    if (whatsappBtn) {
        const toggleWhatsappButton = () => {
            // Muestra el botón cuando el usuario ha hecho scroll más allá de 200px
            if (window.scrollY > 200) {
                whatsappBtn.classList.add('show');
            } else {
                whatsappBtn.classList.remove('show');
            }
        };

        window.addEventListener('scroll', toggleWhatsappButton);
        toggleWhatsappButton(); // Ejecutar al cargar
    }
};

// Se expone la función eliminarDelCarrito para que sea accesible desde el onclick en el HTML.
// Es una buena práctica usar addEventListener en lugar de onclick, pero para simplificar
// el código generado dinámicamente, se deja la función global.
window.eliminarDelCarrito = eliminarDelCarrito;
