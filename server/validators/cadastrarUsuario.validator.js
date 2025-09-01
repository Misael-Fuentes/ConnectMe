// Dependências
import { body } from "express-validator";

// Função de validação dos dados do usuário
function validateRegisterUser() {
    return [
        // Validação do campo "nome" (nome do usuário)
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

        // Validação do campo "password_hash" (senha)
        body('password')
            .notEmpty().withMessage('A senha é obrigatória')
            .isLength({ min: 6 }).withMessage('A senha deve ter pelo menos 6 caracteres')
    ]
}

// Exportar função
export default validateRegisterUser;