import { Schema, model } from "mongoose";

const EsquemaAlumnos = new Schema({
    Alumno: String,
    Calificacion: Number,
    Materia: String
});

const Alumnos = model('Alumnos', EsquemaAlumnos);