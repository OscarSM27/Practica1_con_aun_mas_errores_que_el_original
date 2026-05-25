import {Schema, model} from 'mongoose';

const EsquemaEmpleados = new Schema({
    No_de_empleado: Number,
    Nombre: String,
    Sueldo: Number
});

export const Empleados = model('Empleados', EsquemaEmpleados);