// Banco de datos
import database from "./PRACTICA.database.js";

// Registrar contactos
const registrarContacto = async (req, res) => {
    try {
        const { nombre, email, telefono, observacion } = req.body;
        const usuario_id = req.usuario.id;

        const query = "INSERT INTO contactos (nombre, email, telefono, observacion, usuario_id) VALUES (?, ?, ?, ?, ?)";
        const [result] = await database.query(query, [nombre, email, telefono, observacion, usuario_id]);

        console.log("Contacto registrado con el ID:", result.insertId);
        res.status(201).json({
            mensaje: "Contacto registrado con exito",
            id: result.insertId,
            nombre, 
            email,
            telefono,
            observacion
        })
    } catch (error) {
        console.error("Error al registrar contacto:", error);
        res.status(500).json({error: [{msg: "Error interno del servidor"}] });
    }
}

// Mostrar contactos
const mostrarContactos = async (req, res) => {
    try {
        const usuario_id = req.usuario.id;
        const query = "SELECT * FROM contactos WHERE usuario_id = ?";
        const [result] = await database.query(query, [usuario_id]);
        if(result.length === 0) {
            console.log("No hay contactos registrados");
            return res.status(404).json({error: [{msg: "No hay contactos registrados"}] });
        }

        console.log("Contactos obtenidos con exito");
        res.status(200).json({
            mensaje: "Contactos obtenidos con exito",
            data: result
        });

    } catch (error) {
        console.error("Error al mostrar contactos:", error);
        res.status(500).json({error: [{msg: "Error interno del servidor"}] });
    }
};

// Editar contactos parcialmente
const actualizarContacto = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, telefono, observacion } = req.body;

        const campos = [];
        const valores = [];

        if(nombre) {
            campos.push("nombre = ?");
            valores.push(nombre);
        }

        if(email) {
            campos.push("email = ?");
            valores.push(email);
        }

        if(telefono) {
            campos.push("telefono = ?");
            valores.push(telefono);
        }

        if(observacion) {
            campos.push("observacion = ?");
            valores.push(observacion);
        }

        if(campos.length === 0) {
            console.log("Es obligatorio editar al menos un campo para actualizar contacto");
            return res.status(400).json({error: [{msg: "Es obligatorio editar al menos un campo para actualizar contacto"}] });
        }

        const usuario_id = req.usuario.id;
        const query = `UPDATE contactos SET ${campos.join(", ")} WHERE id = ? AND usuario_id =?`;
        valores.push(id, usuario_id);
        const [result] = await database.query(query, valores);

        if(result.affectedRows === 0) {
            console.log("Contacto no encontrado o no pertenece al usuario");
            return res.status(404).json({error: [{msg: "Contacto no encontrado o no pertenece al usuario"}] });
        }

        console.log("Contacto actualizado con exito");
        res.status(200).json({mensaje: "Contacto actualizado con exito" });
    } catch (error) {
        console.log("Error al actualizar contacto:", error);
        res.status(500).json({error: [{msg: "Error interno del servidor"}] });
    }
};

// Reemplazar contacto
const reemplazarContacto = async (req, res) => {
    try {
    const {id} = req.params;
    const {nombre, email, telefono, observacion} = req.body;
    
    if(!nombre || !email || !telefono || !observacion) {
        console.log("Todos los campos son necesarios");
        return res.status(400).json({error: [{msg: "Todos los campos son necesarios para reemplazar un contacto"}] })
    }

    const usuario_id = req.usuario.id;
    const query = "UPDATE contactos SET nombre = ?, email = ?, telefono = ?, observacion = ? WHERE id = ? AND usuario_id = ?";

    const [result] = await database.query(query, [nombre, email, telefono, observacion, id, usuario_id]);
    if(result.affectedRows === 0) {
        console.log("El contacto no exite o no pertenece al usuario");
        return res.status(404).json({error: [{msg: "El contacto no existe o no pertenece al usuario"}] });
    }

    console.log("Contacto reemplazado con exito");
    res.status(200).json({mensaje: "Contacto reemplazado con exito"});
    } catch (error) {
        console.error("Error al reemplazar contacto:", error);
        res.status(500).json({error: [{msg: "Error interno del servidor"}] });
    }
};

// Eliminar contacto
const eliminarContacto = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario_id = req.usuario.id;

        const query = "DELETE FROM contactos WHERE id = ? AND usuario_id = ?";
        const [result] = await database.query(query, [id, usuario_id]);
        if(result.affectedRows === 0) {
            console.log("Contacto no encontrado o no pertenece al usuario");
            return res.status(404).json({error: [{msg: "Contacto no encontrado o no pertenece al usuario"}] });
        }

        console.log("Contacto eliminado con exito");
        res.status(200).json({mensaje: "Contacto eliminado con éxito"});
    } catch (error) {
        console.error("Error al eliminar contacto:", error);
        res.status(500).json({error: [{msg: "Error interno del servidor"}] });
    }
};