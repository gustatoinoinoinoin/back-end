const express = require("express");
const router = express.Router();

const {
    criarAgendamento,
    listarAgendamentos,
    editarAgendamento,
    deletarAgendamento
} = require("../controllers/agendamentoController");

router.post("/", criarAgendamento);
router.get("/", listarAgendamentos);
router.put("/:id", editarAgendamento);
router.delete("/:id", deletarAgendamento);

module.exports = router;