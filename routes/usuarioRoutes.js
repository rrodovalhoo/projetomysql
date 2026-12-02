import express from 'express';

import {
    adicionar,
    listar,
    buscarPorId
} from '../controllers/usuarioController.js';

const rotas = express.Router();

rotas.post('/add', adicionar);
rotas.get('/listar', listar);
rotas.get('/:id', buscarPorId);

export default rotas;