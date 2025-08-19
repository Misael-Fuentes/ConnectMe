// Bibliotecas & base de dados
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import database from "./config/database.js";

// Variaveis de ambiente & instância do app
dotenv.config();
const app = express();

// Rotas
import contatosRoutes from "./routes/contatos.routes.js"
import usuariosRoutes from "./routes/usuarios.routes.js";

// Validar token
import autenticarToken from "./middlewares/autenticarToken.js";

// Porta
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Usar as rotas
app.use("/contatos", autenticarToken, contatosRoutes);
app.use("/usuarios", usuariosRoutes);

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


