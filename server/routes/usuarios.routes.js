// Bibliotecas
import express from "express";
import { validationResult } from "express-validator";

// Validadores
import validarLoginUsuario from "../validators/loginUsuario.validator.js";
import validarCadastrarUsuario from "../validators/cadastrarUsuario.validator.js";

// Controladores
import {
    cadastroUsuario,
    loginUsuario
} from "../controllers/usuarios.controller.js";

// Instancia
const usuariosRoutes = express.Router();

// Middleware 
const validarCampos = (req, res, next) => {
    const errores = validationResult(req);
    if(!errores.isEmpty()) {
        return res.status(400).json({erros: errores.array()});
    }

    next();
};

// Login usuario
usuariosRoutes.post("/login", validarLoginUsuario(), validarCampos, loginUsuario);

// Cadastrar usuario
usuariosRoutes.post("/register", validarCadastrarUsuario(), validarCampos, cadastroUsuario);

// Exportar rotas
export default usuariosRoutes;