import Produto from '../models/Produto.js';

export const adicionar = async (req, res) =>{
    try{
        const {nome, descricao, preco, quantidade} = req.body;

        const produto = await Produto.create({
            nome,
            descricao, 
            preco,
            quantidade
        });
        res.status(201).json(produto);
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao cadastrar produto',
            erro: erro.message
        });
    }
};

export const listar = async (req, res) =>{
    try{
        const produtos = await Produto.findAll();
        res.json(produtos);

    }catch(erro){
        res.status(500).json({
            mensagem: 'Erro ao listar produto'
        });
    }
};


export const buscarPorId = async(req, res) => {
    try{
        const produto = await Produto.findByPk(req.params.id);
        if(!produto){
            return res.status(404).json({
                message: 'produto não encontrado'
            });
        }
        res.json(produto);
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao buscar produto'
        });

    }
};