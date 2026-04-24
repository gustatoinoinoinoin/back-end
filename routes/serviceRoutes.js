const express = require("express");
const router = express.Router();

const {
    criarService,
    listarServices,
    editarService,
    deletarService,
    toggleFavorito
} = require("../controllers/serviceController");

router.post("/", criarService);

router.get("/", listarServices);

router.put("/:id", editarService);

router.delete("/:id", deletarService);

router.put("/:id/favorito", toggleFavorito);

module.exports = router;