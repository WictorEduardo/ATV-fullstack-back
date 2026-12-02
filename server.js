require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

const Task = mongoose.model(
  "Task",
  new mongoose.Schema({
    title: { type: String, required: true, trim: true },
  }),
);

app.get("/api/tasks", async (req, res) => {
  try {
    res.json(await Task.find());
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Erro ao buscar tarefas." });
  }
});

app.post("/api/tasks", async (req, res) => {
  try {
    const task = await Task.create({ title: req.body.title });
    res.status(201).json(task);
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ message: "Informe o nome da tarefa." });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title },
      { new: true, runValidators: true },
    );
    if (!task) return res.status(404).json({ message: "Tarefa não encontrada." });
    res.json(task);
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ message: "Não foi possível editar a tarefa." });
  }
});

app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Tarefa não encontrada." });
    res.json(task);
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ message: "Não foi possível excluir a tarefa." });
  }
});

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/tarefas")
  .then(() =>
    app.listen(port, "0.0.0.0", () => {
      console.log(`API rodando na porta ${port}`);
    }),
  )
  .catch((error) => {
    console.error("Erro ao conectar ao MongoDB:", error.message);
    process.exit(1);
  });
