const express = require("express");
const path = require("path");
const app = express();

// -------------------------------
// CONFIGURAÇÃO DE ARQUIVOS ESTÁTICOS
// -------------------------------
app.use(express.static(path.join(__dirname, "..")));

// -------------------------------
// ROTAS DAS PÁGINAS HTML
// -------------------------------

// Rota da página inicial
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "html", "index.html"));
});

// Rota da página de login
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "html", "login.html"));
});

// Rota da página de cadastro
app.get("/cadastro", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "html", "cadastro.html"));
});

// Rota da página quem somos
app.get("/quemsomos", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "html", "quemsomos.html"));
});

// -------------------------------
// INICIAR SERVIDOR
// -------------------------------
app.listen(3000, () => {
  console.log("🚀 Servidor rodando em: http://localhost:3000");
});
