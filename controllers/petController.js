let pets = [];


const criarPet = async (req, res) => {
    const { nome, raca, email, senha } = req.body;

    if (!nome || !raca || !email || !senha) {
        return res.status(400).json({ msg: "Preencha todos os campos" });
    }

    try {
        const petExiste = pets.find(p => p.email === email);

        if (petExiste) {
            return res.status(400).json({ msg: "Email já cadastrado" });
        }

        const novoPet = {
            id: Date.now(),
            nome,
            raca,
            email,
            senha
        };

        pets.push(novoPet);

        return res.status(201).json({
            msg: "Pet criado com sucesso",
            pet: novoPet
        });

    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao criar pet",
            error: error.message
        });
    }
};


const listarPets = async (req, res) => {
    try {
        return res.json(pets);
    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao listar pets",
            error: error.message
        });
    }
};


const editarPet = async (req, res) => {
    const { id } = req.params;

    try {
        const pet = pets.find(p => p.id == id);

        if (!pet) {
            return res.status(404).json({ msg: "Pet não encontrado" });
        }

        const { nome, raca, email, senha } = req.body;

        if (nome) pet.nome = nome;
        if (raca) pet.raca = raca;
        if (email) pet.email = email;
        if (senha) pet.senha = senha;

        return res.json({
            msg: "Pet atualizado com sucesso",
            pet
        });

    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao atualizar pet",
            error: error.message
        });
    }
};


const deletarPet = async (req, res) => {
    const { id } = req.params;

    try {
        const index = pets.findIndex(p => p.id == id);

        if (index === -1) {
            return res.status(404).json({ msg: "Pet não encontrado" });
        }

        pets.splice(index, 1);

        return res.json({ msg: "Pet deletado com sucesso" });

    } catch (error) {
        return res.status(500).json({
            msg: "Erro ao deletar pet",
            error: error.message
        });
    }
};

module.exports = {
    criarPet,
    listarPets,
    editarPet,
    deletarPet
};