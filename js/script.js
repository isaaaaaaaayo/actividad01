const { createApp } = Vue;

createApp({
    data() {
        return {
            inventario: [
                { nombre: 'Kimetsu no yaiba', cantidad: 1, precio: 90 },
                { nombre: 'One piece', cantidad: 1, precio: 100 },
                { nombre: 'Dr.Stone', cantidad: 1, precio: 75}
            ],
            nuevoComic: {
                nombre: '',
                cantidad: 0,
                precio: 0
            }
        }
    },
    methods: {
        agregarProducto() {
            this.inventario.push({ ...this.nuevoComic });
            this.nuevoComic.nombre = '';
            this.nuevoComic.cantidad = 0;
            this.nuevoComic.precio = 0;
        },
        eliminar(index) {
            this.inventario.splice(index, 1);
        }
    },
    computed: {
        formularioValido() {
            return this.nuevoComic.nombre.length > 0 && this.nuevoComic.cantidad > 0;
        },
        subtotal() {
            return this.inventario.reduce((acc, item) => {
                return acc + (item.cantidad * item.precio);
            }, 0);
        },
        iva() {
            return this.subtotal * 0.16;
        },
        total() {
            return this.subtotal + this.iva;
        }
    }
}).mount('#app');