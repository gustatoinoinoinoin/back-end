const Task = require('../models/taskModel');
const Pet = require('../models/petModel');


const criarTask = async (req, res) => {
    const { titulo, descricao, usuario } = req.body;

    if (!titulo || !usuario) {
        return res.status(400).json({ msg: "Preencha os campos obrigatórios." });
    }

    try {
        const petExiste = await Pet.findById(usuario);

        if (!petExiste) {
            return res.status(404).json({ msg: 'Pet não encontrado!' });
        }

        const novaTask = await Task.create({
            titulo,
            descricao,
            usuario
        });

        return res.status(201).json({
            msg: 'Task criada com sucesso!',
            task: novaTask
        });

    } catch (error) {
        return res.status(500).json({
            msg: 'Erro ao criar task',
            error: error.message
        });
    }
};


const listarTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate('usuario', 'nome raca email');

        return res.json(tasks);

    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao listar tarefas.",
            error: error.message
        });
    }
};


const editarTask = async (req, res) => {
    const { id } = req.params;
    const { titulo, descricao, concluida, usuario } = req.body;

    try {
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({ msg: 'Tarefa não encontrada.' });
        }

        if (titulo) task.titulo = titulo;
        if (descricao) task.descricao = descricao;
        if (typeof concluida === 'boolean') task.concluida = concluida;

        if (usuario) {
            const petExiste = await Pet.findById(usuario);
            if (!petExiste) {
                return res.status(404).json({ msg: 'Pet não encontrado!' });
            }
            task.usuario = usuario;
        }

        await task.save();

        return res.json({ msg: "Tarefa atualizada com sucesso!" });

    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao atualizar task",
            error: error.message
        });
    }
};

const deletarTask = async (req, res) => {
    const { id } = req.params;

    try {
        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({ msg: 'Tarefa não encontrada' });
        }

        return res.json({ msg: 'Tarefa deletada com sucesso' });

    } catch (error) {
        return res.status(500).json({
            msg: 'Erro ao deletar tarefa',
            error: error.message
        });
    }
};

module.exports = {
    criarTask,
    listarTasks,
    editarTask,
    deletarTask
};