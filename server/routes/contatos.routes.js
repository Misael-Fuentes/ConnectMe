// Bibliotecas
import express from "express";
import { validationResult } from "express-validator";

// Validadores
import validarCadastrarContato from "../validators/cadastrarContato.validator.js";
import validarEditarContato from "../validators/editarContato.validator.js";
import validarReemplazarContato from "../validators/reemplazarContato.validator.js";
import validarDeletarContato from "../validators/deletarContato.validator.js";

// Controladores
import {
    cadastroContato,
    mostrarContatos,
    editarContato,
    reemplazarContato,
    deletarContato
} from "../controllers/contatos.controller.js";

// Instancia
const contatosRoutes = express.Router();

// Middleware 
const validarCampos = (req, res, next) => {
    const errores = validationResult(req);
    if(!errores.isEmpty()) {
        return res.status(400).json({erros: errores.array()});
    }

    next();
};

// Cadastrar contato
contatosRoutes.post("/", validarCadastrarContato(), validarCampos, cadastroContato);

// Mostrar contato
contatosRoutes.get("/", mostrarContatos);

// Editar contato
contatosRoutes.patch("/:id", validarEditarContato(), validarCampos, editarContato);

// Reemplazar contato
contatosRoutes.put("/:id", validarReemplazarContato(), validarCampos, reemplazarContato);

// Deletar contato
contatosRoutes.delete("/:id", validarDeletarContato(), validarCampos, deletarContato);

// Exportar rotas
export default contatosRoutes;