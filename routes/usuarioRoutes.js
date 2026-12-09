import express from 'express';

import {
    adicionar,
    listar,
    buscarPorId,
    Atualizar
} from '../controllers/usuarioController.js';

const rotas = express.Router();

rotas.post('/add', adicionar);
rotas.get('/listar', listar);
rotas.get('/:id', buscarPorId);
rotas.put('/:id', atualizar);

export default rotas;