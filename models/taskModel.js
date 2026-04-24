const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, "Título é obrigatório."]
    },

    descricao: {
        type: String
    },

    concluida: {
        type: Boolean,
        default: false
    },

    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pet',
        required: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);