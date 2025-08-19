// Bibliotecas
import { body, param } from "express-validator";

// Função de validação dos dados do contato
function validarReemplazarContato() {
    return [
        // Validação de campo "id"
        param("id")
            .isInt({ gt: 0 }).withMessage("El ID debe ser un número entero positivo mayor a 0")
            .toInt(),

        // Validação do campo "nome" (nome do contato)
        body('nome')
            .notEmpty().withMessage('O nome é obrigatório')
            .trim()
            .isLength({ min: 2 }).withMessage('O nome deve ter pelo menos 2 caracteres')
            .matches(/^[A-Za-zÀ-ÿ\s]+$/).withMessage('O nome deve conter apenas letras e espaços')
            .escape(),

        // Validação do campo "email"
        body('email')
            .notEmpty().withMessage('O email é obrigatório')
            .trim()
            .isEmail().withMessage('Email inválido')
            .normalizeEmail(),
        
        // Validação do campo "telefone"
        body('telefone')
            .notEmpty().withMessage('O telefone é obrigatório')
            .trim()
            .isLength({ min: 8, max: 20 }).withMessage('Telefone deve ter entre 8 e 20 caracteres')
            .matches(/^\+?[\d\s()-]+$/).withMessage('Formato de telefone inválido'),

        // Validação do campo "observaçao"
        body('observacao')
            .notEmpty().withMessage('O observação é obrigatório')
            .trim()
            .escape()
    ]
};

// Exporta a função para ser usada como middleware
export default validarReemplazarContato;