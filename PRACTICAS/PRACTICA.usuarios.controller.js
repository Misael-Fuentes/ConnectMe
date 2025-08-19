// Dependencias
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import database from "./PRACTICA.database.js";

// Variables de ambiente 
dotenv.config();

// Registro de usuarios
const registroUsuarios = async (req, res) => {
    try {
        const { nombre, email, contrasena } = req.body;

        const emailNormalizado = email.toLowerCase().trim();
        const [rows] = await database.query("SELECT id FROM usuarios WHERE email =?", [emailNormalizado]);
        if(rows.length > 0) {
            console.log("Email existente en la base de datos");
            return res.status(400).json({error: [{msg: "Email existente en la base de datos"}] });
        }

        const contrasenaEncriptada = await bcrypt.hash(contrasena, 10);
        const query = "INSERT INTO usuarios (nombre, email, contrasena) VALUES (?, ?, ?)";
        const [result] = await database.query(query, [nombre, emailNormalizado, contrasenaEncriptada]);

        console.log("Usuario registrado con el ID:", result.insertId);
        res.status(201).json({mensaje: "Usuario registrado con exito", id: result.insertId});
    } catch (error) {
        console.error("Error al registrar usuario");
        res.status(500).json({error: [{msg: "Error interno del servidor"}] });
    }
};

// Login de usuarios 
const loginUsuarios = async (req, res) => {
    try {
        const { email, contrasena } = req.body;

        const senhaPrivada = process.env.SENHA;
        const [rows] = await database.query("SELECT id FROM usuarios WHERE email = ?", [email]);
        if(rows.length === 0) {
            console.log("Credenciales inválidas");
            return res.status(401).json({error: [{msg: "Credenciales inválidas"}] });
        }

        const usuario = rows[0];

        const contrasenaValidada = await bcrypt.compare(contrasena, usuario.contrasena);
        if(!contrasenaValidada) {
            console.log("Credenciales inválidas");
            return res.status(401).json({error: [{msg: "Credenciales inválidas"}] });
        }

        const token = jwt.sign({id: usuario.id, email: usuario.email}, senhaPrivada, {expiresIn: "1h"});

        console.log("Usuario logeado con exito");
        res.status(200).json({mensaje: "Usuario logeado con exito", token});
    } catch (error) {
        console.log("Error al hacer login");
        res.status(500).json({error: [{msg: "Error interno del servidor"}] });
    }
};





















// // CADASTRO DE USUARIOS

// // Dependencias y base de datos
// import bcrypt from "bcryptjs";
// import database from "./PRACTICA.database.js";

// // Funcion para registrar usuarios (metodo post)
// const registroUsuarios = async (req, res) => {
//     try {
//         const { nombre, email, contrasena } = req.body;
//         const emailNormalizado = email.toLowerCase().trim();

//         const [rows] = await database.query("SELECT id FROM usuarios WHERE email = ?", [emailNormalizado]);
//         if(rows.length > 0) {
//             console.log("El email ya existe en la base de datos");
//             return res.status(400).json({error: [{msg: "El email ya existe en la base de datos"}]})
//         }

//         const contrasenaEncriptada = await bcrypt.hash(contrasena, 10);

//         const query = "INSERT INTO usuarios (nombre, email, contrasena) VALUES (?, ?, ?)";
//         const [result] = await database.query(query, [nombre, emailNormalizado, contrasenaEncriptada]);

//         console.log("Usuario registrado con el ID:", result.insertId);
//         res.status(201).json({mensaje: "Usuario registrado.", id: result.insertId});
//     } catch (error) {
//         console.log("Error al registrar usuario:", error);
//         res.status(500).json({error: [{msg: "Error interno del servidor"}] });
//     }
// };

// export default registroUsuarios;


// // LOGIN DE USUARIOS

// const loginUsuario = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         // Clave privada para firmar el token
//         const senha_privada = process.env.SENHA;

//         // Buscar usuario por email
//         const [rows] = await database.query(
//             "SELECT * FROM usuarios WHERE email = ?",
//             [email]
//         );

//         if (rows.length === 0) {
//             return res.status(401).json({ erros: [{ msg: "Credenciales inválidas" }] });
//         }

//         const usuario = rows[0];

//         // Comparar contraseña ingresada con la almacenada
//         const senhaValidada = await bcrypt.compare(password, usuario.contrasena);
//         if (!senhaValidada) {
//             return res.status(401).json({ erros: [{ msg: "Credenciales inválidas" }] });
//         }

//         // Generar token JWT
//         const token = jwt.sign(
//             { id: usuario.id, email: usuario.email },
//             senha_privada,
//             { expiresIn: "1h" }
//         );

//         res.status(200).json({ mensagem: "Login com sucesso", token });

//     } catch (error) {
//         console.error("Erro ao fazer login:", error);
//         res.status(500).json({ erros: [{ msg: "Erro interno do servidor" }] });
//     }
// };

// export {
//     loginUsuario,
//     cadastroUsuarios
// }
