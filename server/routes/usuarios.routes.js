// Dependências
import express from "express";
import { validationResult } from "express-validator";

// Validadores
import validateUserLogin from "../validators/loginUsuario.validator.js";
import validateRegisterUser from "../validators/cadastrarUsuario.validator.js";

// Controladores
import {
    userRegistration,
    userLogin
} from "../controllers/usuarios.controller.js";

// Instancia
const usersRoutes = express.Router();

// Middleware 
const validateFields = (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()});
    }

    next();
};

// Login usuario
usersRoutes.post("/login", validateUserLogin(), validateFields, userLogin);

// Cadastrar usuario
usersRoutes.post("/register", validateRegisterUser(), validateFields, userRegistration);

// Exportar rotas
export default usersRoutes;