// Bibliotecas
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// Variaveis de ambiente
dotenv.config();

const autenticarToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if(!token) {
        return res.status(401).json({erro: "Token não fornecido"});
    }

    jwt.verify(token, process.env.SENHA, (err, usuario) => {
        if(err) {
            return res.status(403).json({erro: "Token inválido"});
        }

        req.usuario = usuario;
        next();
    });
};

// Exportar middleware
export default autenticarToken;
