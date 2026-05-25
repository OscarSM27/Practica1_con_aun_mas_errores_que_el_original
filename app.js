import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testNISSAN } from './NISSAN/controllers/empleados.controllers.js';
import { testMetro } from './METROPOLITANA/controllers/alumnos.controllers.js';
import { testGANDHI } from './PAPELERIA_GANDHI/controllers/productos.controllers.js';

dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log('Funciono la base de datos'))
.catch((error) => console.log('No jalo esta madre'));

// Crear el servidor
const app = express();
app.use(cors());

app.listen(4000, () => console.log('Funciona el servidor'));

testNISSAN();
testMetro();
testGANDHI();