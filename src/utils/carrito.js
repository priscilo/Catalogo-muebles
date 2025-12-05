// src/utils/carrito.js

const carrito = {
    items: [],

    agregar(producto) {
        const existente = this.items.find(item => item.id === producto.id);
        if (existente) {
            existente.cantidad += 1;
        } else {
            this.items.push({ ...producto, cantidad: 1 });
        }
        this.guardar();
    },

    eliminar(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.guardar();
    },

    vaciar() {
        this.items = [];
        this.guardar();
    },

    obtenerTotal() {
        return this.items.reduce((total, item) => total + item.precio * item.cantidad, 0);
    },

    guardar() {
        localStorage.setItem("carrito", JSON.stringify(this.items));
    },

    cargar() {
        const datos = localStorage.getItem("carrito");
        this.items = datos ? JSON.parse(datos) : [];
    },

    renderizar(contenedor) {
        contenedor.innerHTML = "";
        if (this.items.length === 0) {
            contenedor.innerHTML = "<p>El carrito está vacío.</p>";
            return;
        }

        this.items.forEach(item => {
            const div = document.createElement("div");
            div.className = "item-carrito";
            div.innerHTML = `
        <span>${item.nombre} x${item.cantidad}</span>
        <span>S/ ${item.precio * item.cantidad}</span>
        <button data-id="${item.id}" class="eliminar">🗑️</button>
      `;
            contenedor.appendChild(div);
        });

        const total = document.createElement("p");
        total.className = "total";
        total.textContent = `Total: S/ ${this.obtenerTotal()}`;
        contenedor.appendChild(total);
    }
};

export default carrito;