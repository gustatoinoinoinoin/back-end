const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    preco: {
        type: Number,
        required: true
    },
    duracao: {
        type: String,
        required: true
    },
    descricao: {
        type: String
    },
    favorito: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Service", serviceSchema);