


// // Bibliotecas
// import { createPool } from "mysql2/promise";
// import dotenv from "dotenv";

// // Variables de ambiente
// dotenv.config();

// // Crear Pool de conexiones
// const database = createPool({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASS,
//     database: process.env.DB_NAME,
//     waitForConnections: true,
//     connectionLimit: 10,
//     queueLimit: 0
// });

// // Verificar conexión
// (async () => {
//     try {
//         const conexion = await database.getConnection();
//         console.log("Conectado a base de datos MySQL");
//         conexion.release();
//     } catch (error) {
//         console.error("Error al conectar con base de datos MySQL", error);
//     }
// })();

// // Cerrar Pool de conexiones
// const cerrarConexion = async () => {
//     try {
//         console.log("Cerrando conexion con base de datos MySQL");
//         await database.end();
//         console.log("Conexion con base de datos MySQL cerrada exitosamente");
//     } catch (error) {
//         console.error("Error al cerrar conexion con base de datos MySQL:", error);
//     }
// };

// process.on("SIGINT", cerrarConexion);
// process.on("SIGTERM", cerrarConexion);

// export default database;


