const productos = [
    {
        nombre: 'Chaqueta',
        descripcion:'Mezcla de fibras y lentejuelas Blanco y negro',
        precio: 43300.0,
        imagen:'img1.png',

    },
    {
        nombre: 'Pantalones cortos',
        descripcion:'Tweed de lana y cachemire Azul marino',
        precio: 74500.0,
        imagen:'img2.png',  
    },
    {
        nombre: 'Chaqueta',
        descripcion:'Lana Crudo y negro',
        precio: 89400.01,
        imagen:'img3.png',
    },
    {
        nombre: 'Chaqueta',
        descripcion:'Crêpe de lana Negro',
        precio: 146740.0,
        imagen:'img4.png',
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}
window.onload = renderizarCatalogo;