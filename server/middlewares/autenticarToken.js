// Dependências
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// Variaveis de ambiente
dotenv.config();

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if(!token) {
        return res.status(401).json({errors: [{msg: "Token não fornecido"}] });
    }

    jwt.verify(token, process.env.PASSWORD, (err, user) => {
        if(err) {
            return res.status(403).json({errors: [{msg: "Token inválido"}] });
        }

        req.usuario = user;
        next();
    });
};

// Exportar middleware
export default authenticateToken;
