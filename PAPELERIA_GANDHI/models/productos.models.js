import { Schema, model } from "mongoose";

const EsquemaProductos = new Schema({
    Producto: String,
    Stock: Number,
    Precio: Number
});

export const Productos = model('Productos', EsquemaProductos);