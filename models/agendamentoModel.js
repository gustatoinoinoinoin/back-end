const mongoose = require("mongoose");

const agendamentoSchema = new mongoose.Schema({
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pet",
        required: true
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
        required: true
    },
    data: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "pendente"
    },
    observacao: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Agendamento", agendamentoSchema);