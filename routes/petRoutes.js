const express = require("express");
const router = express.Router();

const {
    criarPet,
    listarPets,
    editarPet,
    deletarPet
} = require("../controllers/petController");

router.post("/", criarPet);
router.get("/", listarPets);
router.put("/:id", editarPet);
router.delete("/:id", deletarPet);

module.exports = router;