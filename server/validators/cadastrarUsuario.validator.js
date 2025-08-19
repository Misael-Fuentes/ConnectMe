// Bibliotecas
import { body } from "express-validator";

// Função de validação dos dados do usuário
function validarCadastrarUsuario() {
    return [
        // Validação do campo "nome" (nome do usuário)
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

        // Validação do campo "password_hash" (senha)
        body('password')
            .notEmpty().withMessage('A senha é obrigatória')
            .isLength({ min: 6 }).withMessage('A senha deve ter pelo menos 6 caracteres')
            .matches(/[A-Z]/).withMessage('A senha deve conter pelo menos uma letra maiúscula')
            .matches(/[a-z]/).withMessage('A senha deve conter pelo menos uma letra minúscula')
            .matches(/[0-9]/).withMessage('A senha deve conter pelo menos um número')
            .matches(/[@$!%*?&#]/).withMessage('A senha deve conter pelo menos um símbolo especial')
    ]
}

// Exporta a função para ser usada como middleware
export default validarCadastrarUsuario;