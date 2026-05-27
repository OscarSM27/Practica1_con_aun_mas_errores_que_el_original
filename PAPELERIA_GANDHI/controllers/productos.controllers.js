import { Empleados } from "../models/productos.models.js";

Productos.create({
    Producto: 'Cuaderno',
    Stock: 100,
    Precio: 20
});

Productos.create({
    Producto: 'Lápiz',
    Stock: 200,
    Precio: 5
});

Productos.create({
    Producto: 'Borrador',
    Stock: 150,
    Precio: 3
});

const testGANDHI = () => {
    console.log('Si se esta llamando al controlador Gandhi');
}