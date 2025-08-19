// Bibliotecas
import { body, param } from "express-validator";

// Função de validação dos dados do contato
function validarEditarContato() {
    return [
        // Validação de campo "id"
        param("id")
            .isInt({ gt: 0 }).withMessage("El ID debe ser un número entero positivo mayor a 0")
            .toInt(),

        // Validação do campo "nome" (nome do contato)
        body('nome')
            .optional({ checkFalsy: true })
            .trim()
            .isLength({ min: 2 }).withMessage('O nome deve ter pelo menos 2 caracteres')
            .matches(/^[A-Za-zÀ-ÿ\s]+$/).withMessage('O nome deve conter apenas letras e espaços')
            .escape(),

        // Validação do campo "email"
        body('email')
            .optional({ checkFalsy: true }) 
            .trim()
            .isEmail().withMessage('Email inválido')
            .normalizeEmail(),
        
        // Validação do campo "telefone"
        body('telefone')
            .optional({ checkFalsy: true })
            .trim()
            .isLength({ min: 8, max: 20 }).withMessage('Telefone deve ter entre 8 e 20 caracteres')
            .matches(/^\+?[\d\s()-]+$/).withMessage('Formato de telefone inválido'),

        // Validação do campo "observaçao"
        body('observacao')
            .optional({ checkFalsy: true })
            .trim()
            .escape()
    ]
};

// Exporta a função para ser usada como middleware
export default validarEditarContato;