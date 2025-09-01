// Dependências
import express from "express";
import { validationResult } from "express-validator";

// Validadores
import validateContactRegistration from "../validators/cadastrarContato.validator.js";
import validateEditContact from "../validators/editarContato.validator.js";
import validateReplaceContact from "../validators/reemplazarContato.validator.js";
import validateDeleteContact from "../validators/deletarContato.validator.js";

// Controladores
import {
    contactRegistration,
    showContacts,
    editContact,
    replaceContact,
    deleteContact
} from "../controllers/contatos.controller.js";

// Instancia
const contactRoutes = express.Router();

// Middleware 
const validateFields = (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()});
    }

    next();
};

// Cadastrar contato
contactRoutes.post("/", validateContactRegistration(), validateFields, contactRegistration);

// Mostrar contato
contactRoutes.get("/", showContacts);

// Editar contato
contactRoutes.patch("/:id", validateEditContact(), validateFields, editContact);

// Reemplazar contato
contactRoutes.put("/:id", validateReplaceContact(), validateFields, replaceContact);

// Deletar contato
contactRoutes.delete("/:id", validateDeleteContact(), validateFields, deleteContact);

// Exportar rotas
export default contactRoutes;