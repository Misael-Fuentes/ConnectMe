// Dependências
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import dataBase from "../config/dataBase.js";

// Variaveis de ambiente
dotenv.config();

// Cadastrar usuário
const userRegistration = (req, res) => {
    const { nome, email, password } = req.body;

    const hashedPassword = bcrypt.hashSync(password, 10);
    const query = "INSERT INTO usuarios (nome, email, password_hash) VALUES (?, ?, ?)";
    
    dataBase.query(query, [nome, email, hashedPassword], (err, result) => {
        if(err) {
            console.error("Erro ao cadastrar usuario:", err);
            return res.status(500).json({errors: [{msg: "Erro no banco de dados"}] 
            });
        }

        res.status(201).json({mensagem: "Usuario cadastrado com sucesso"});
    });
};

// Login de usuário
const userLogin = (req, res) => {
    const { email, password } = req.body;

    const private_password = process.env.PASSWORD;
    const query = "SELECT * FROM usuarios WHERE email = ?";

    dataBase.query(query, [email], (err, result) => {
        if(err) {
            console.error("Erro ao fazer login:", err);
            return res.status(500).json({errors: [{msg: "Erro no banco de dados"}]
            });
        }

        if(result.length === 0) {
            return res.status(401).json({errors: [{msg: "Credenciais inválidas"}]
            });
        }

        const user = result[0];
        const validatedPassword = bcrypt.compareSync(password, user.password_hash);

        if(!validatedPassword) {
            return res.status(401).json({errors: [{msg: "Credenciais inválidas"}]
            });
        }
        
        const token = jwt.sign({id: user.id, email: user.email}, private_password, {expiresIn: "1h"});

        res.status(200).json({mensagem: "Login com sucesso", token});
    });
};

// Exportar funções
export {
    userRegistration,
    userLogin
};

