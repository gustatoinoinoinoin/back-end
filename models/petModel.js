const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true,
    },
    raca: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    senha: {
        type: String,
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model("Pet", petSchema);