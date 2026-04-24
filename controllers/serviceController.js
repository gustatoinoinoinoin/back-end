let services = [];


const criarService = (req, res) => {
    const { nome, preco, duracao, descricao } = req.body;

    if (!nome || !preco || !duracao) {
        return res.status(400).json({ msg: "Preencha os campos obrigatórios" });
    }

    const newService = {
        id: Date.now().toString(),
        nome,
        preco,
        duracao,
        descricao,
        favorito: false //
    };

    services.push(newService);

    return res.status(201).json({
        msg: "Serviço criado com sucesso",
        service: newService
    });
};


const listarServices = (req, res) => {
    return res.json(services);
};


const editarService = (req, res) => {
    const { id } = req.params;

    const index = services.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ msg: "Serviço não encontrado" });
    }

    services[index] = {
        ...services[index],
        ...req.body
    };

    return res.json({
        msg: "Serviço atualizado com sucesso",
        service: services[index]
    });
};


const deletarService = (req, res) => {
    const { id } = req.params;

    const index = services.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ msg: "Serviço não encontrado" });
    }

    services.splice(index, 1);

    return res.json({ msg: "Serviço deletado com sucesso" });
};


const toggleFavorito = (req, res) => {
    const { id } = req.params;

    const service = services.find(s => s.id === id);

    if (!service) {
        return res.status(404).json({ msg: "Serviço não encontrado" });
    }

    service.favorito = !service.favorito;

    return res.json({
        msg: "Favorito atualizado",
        service
    });
};

module.exports = {
    criarService,
    listarServices,
    editarService,
    deletarService,
    toggleFavorito
};