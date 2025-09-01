// Dependências
import { param } from "express-validator";

// Função de validação dos dados do contato
function validateDeleteContact() {
    return [
        // Validação de campo "id"
        param("id")
            .isInt({ gt: 0 }).withMessage("O ID deve ser um número inteiro positivo maior que 0")
            .toInt(),
    ]
};

// Exportar função
export default validateDeleteContact;