// Dependências
import { body, param } from "express-validator";

// Função de validação dos dados do contato
function validateReplaceContact() {
    return [
        // Validação de campo "id"
        param("id")
            .isInt({ gt: 0 }).withMessage("O ID deve ser um número inteiro positivo maior que 0")
            .toInt(),

        // Validação do campo "nome" (nome do contato)
        body('nome')
            .notEmpty().withMessage('O nome é obrigatório')
            .trim()
            .isLength({ min: 2 }).withMessage('O nome deve ter pelo menos 2 caracteres')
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

// Exportar função
export default validateReplaceContact;