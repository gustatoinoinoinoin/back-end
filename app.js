const express = require("express");
const app = express();
const cors = require("cors");

const petRoutes = require("./routes/petRoutes");
const taskRoutes = require("./routes/taskRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const agendamentoRoutes = require("./routes/agendamentoRoutes");

app.use(cors());
app.use(express.json());


app.use("/api/pets", petRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/agendamentos", agendamentoRoutes);


app.get("/", (req, res) => {
    res.send("API rodando 🚀");
});


const PORT = 8080;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});