let agendamentos = [];

const criarAgendamento = (req, res) => {
    const { pet, service, data, status, observacao } = req.body;

    if (!pet || !service || !data) {
        return res.status(400).json({
            msg: "Pet, serviço e data são obrigatórios"
        });
    }

    const novoAgendamento = {
        id: Date.now(),
        pet,
        service,
        data,
        status: status || "pendente",
        observacao: observacao || ""
    };

    agendamentos.push(novoAgendamento);

    return res.status(201).json({
        msg: "Agendamento criado com sucesso",
        agendamento: novoAgendamento
    });
};


const listarAgendamentos = (req, res) => {
    return res.json(agendamentos);
};


const editarAgendamento = (req, res) => {
    const { id } = req.params;

    const agendamento = agendamentos.find(a => a.id == id);

    if (!agendamento) {
        return res.status(404).json({
            msg: "Agendamento não encontrado"
        });
    }

    const { pet, service, data, status, observacao } = req.body;

    if (pet) agendamento.pet = pet;
    if (service) agendamento.service = service;
    if (data) agendamento.data = data;
    if (status) agendamento.status = status;
    if (observacao) agendamento.observacao = observacao;

    return res.json({
        msg: "Agendamento atualizado com sucesso",
        agendamento
    });
};


const deletarAgendamento = (req, res) => {
    const { id } = req.params;

    const index = agendamentos.findIndex(a => a.id == id);

    if (index === -1) {
        return res.status(404).json({
            msg: "Agendamento não encontrado"
        });
    }

    agendamentos.splice(index, 1);

    return res.json({
        msg: "Agendamento deletado com sucesso"
    });
};

module.exports = {
    criarAgendamento,
    listarAgendamentos,
    editarAgendamento,
    deletarAgendamento
};