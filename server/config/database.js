// Dependências
import mysql from "mysql2";
import dotenv from "dotenv";

// Variaveis de ambiente
dotenv.config();

// Conexão com o banco de dados
const dataBase = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

// Verificar conexão com o banco de dados
dataBase.connect((error) => {
    if(error) {
        console.error("Erro ao conectar ao banco de dados:", error);
        return;
    }

    console.log("Conectado ao banco de dados MySQL");
});

// Fechar conexão ao encerrar o processo
process.on("SIGINT", () => {
    dataBase.end((err) => {
        if(err) {
            console.error("Erro ao encerrar a conexão com o banco de dados:", err);
        } else {
            console.log("Conexão com o banco de dados encerrada.");
        }

        process.exit(0);
    });
});

// Exporta conexão com o banco de dados
export default dataBase;