import { Alumnos } from "../models/alumnos.models.js";

Alumnos.create({
    Alumno: 'Cesar',
    Calificacion: 3.5,
    Materia: 'Proyecto Integrador'
});

Alumnos.create({
    Alumno: 'Omar',
    Calificacion: 6.5,
    Materia: 'Liderazgo'
});

Alumnos.create({
    Alumno: 'Luis',
    Calificacion: 7,
    Materia: 'Inglés'
});

Alumnos.create({
    Alumno: 'Sofía',
    Calificacion: 5,
    Materia: 'Aplicaiones Web'
});

export const testMetro =() => {
    console.log('Si se esta llamando al controlador Metropolitana');
}