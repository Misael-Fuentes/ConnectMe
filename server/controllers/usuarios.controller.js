import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import database from "../config/database.js";

// Variaveis de ambiente & senha
dotenv.config();

// Cadastrar usuario
const cadastroUsuario = (req, res) => {
    const { nome, email, password } = req.body;

    const senhaHasheada = bcrypt.hashSync(password, 10);
    const query = "INSERT INTO usuarios (nome, email, password_hash) VALUES (?, ?, ?)";
    
    database.query(query, [nome, email, senhaHasheada], (err, result) => {
        if(err) {
            console.error("Erro ao cadastrar usuario:", err);
            return res.status(500).json({erros: [{msg: "Erro no banco de dados"}] 
            });
        }

        res.status(201).json({mensagem: "Usuario cadastrado com sucesso"});
    });
};

// Login de usuario
const loginUsuario = (req, res) => {
    const { email, password } = req.body;

    const senha_privada = process.env.SENHA;
    const query = "SELECT * FROM usuarios WHERE email = ?";

    database.query(query, [email], (err, result) => {
        if(err) {
            console.error("Erro ao fazer login:", err);
            return res.status(500).json({erros: [{msg: "Erro no banco de dados"}]
            });
        }

        if(result.length === 0) {
            return res.status(401).json({erros: [{msg: "Credenciais inválidas"}]
            });
        }

        const usuario = result[0];
        const senhaValidada = bcrypt.compareSync(password, usuario.password_hash);

        if(!senhaValidada) {
            return res.status(401).json({erros: [{msg: "Credenciais inválidas"}]
            });
        }
        
        const token = jwt.sign({id: usuario.id, email: usuario.email}, senha_privada, {expiresIn: "1h"});

        res.status(200).json({mensagem: "Login com sucesso", token});
    });
};

// Exportar funções
export {
    cadastroUsuario,
    loginUsuario
};

