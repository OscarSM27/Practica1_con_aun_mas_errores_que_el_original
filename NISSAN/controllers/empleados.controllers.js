import { Empleados } from '../models/empleados.models.js';

Empleados.create({
    No_de_empleado: 12345,
    Nombre: 'Juan Pérez',
    Sueldo: 50000
});

Empleados.create({
    No_de_empleado: 67890,
    Nombre: 'María Gómez',
    Sueldo: 60000
});

export const testNISSAN = () => {
    console.log('Si se esta llamando al controlador Nissan'); 
}