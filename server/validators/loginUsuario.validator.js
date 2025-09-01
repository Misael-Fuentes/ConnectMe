// Dependências
import { body } from "express-validator";

// Função de validação dos dados do usuário
function validateUserLogin() {
    return [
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

// Exporta função
export default validateUserLogin;