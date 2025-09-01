// Dependências
import { body } from "express-validator";

// Função de validação dos dados do contato
function validateContactRegistration() {
    return [
        // Validação do campo "nome" (nome do contato)
        body('nome')
            .notEmpty().withMessage('O nome é obrigatório')
            .trim()
            .isLength({ min: 2 }).withMessage('O nome deve ter pelo menos 2 caracteres')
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

// Exportar função
export default validateContactRegistration;