// Bibliotecas
import { param } from "express-validator";

// Função de validação dos dados do contato
function validarDeletarContato() {
    return [
        // Validação de campo "id"
        param("id")
            .isInt({ gt: 0 }).withMessage("El ID debe ser un número entero positivo mayor a 0")
            .toInt(),
    ]
};

// Exporta a função para ser usada como middleware
export default validarDeletarContato;