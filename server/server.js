// Dependências
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dataBase from "./config/dataBase.js";

// Variaveis de ambiente & instância do app
dotenv.config();
const app = express();

// Rotas
import contactRoutes from "./routes/contatos.routes.js"
import usersRoutes from "./routes/usuarios.routes.js";

// Validar token
import authenticateToken from "./middlewares/autenticarToken.js";

// Porta
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Usar as rotas
app.use("/contatos", authenticateToken, contactRoutes);
app.use("/usuarios", usersRoutes);

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


