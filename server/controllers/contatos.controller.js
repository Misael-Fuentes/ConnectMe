// Banco de dados
import dataBase from "../config/dataBase.js";

// Cadastrar contato (POST)
const contactRegistration = (req, res) => {
    const { nome, email, telefone, observacao } = req.body;

    const usuario_id = req.usuario.id;
    const query = "INSERT INTO contatos (nome, email, telefone, observacao, usuario_id) VALUES (?, ?, ?, ?, ?)";

    dataBase.query(query, [nome, email, telefone, observacao, usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao cadastrar contato:", err);
            return res.status(500).json({errors: [{msg: "Erro no banco de dados"}] 
            });
        }

        res.status(201).json({
            mensagem: "Contato cadastrado com sucesso",
            id: result.insertId,
            nome,
            email,
            telefone,
            observacao
        });
    });
};

// Mostrar todos os contatos (GET)
const showContacts = (req, res) => {

    const usuario_id = req.usuario.id;
    const query = "SELECT * FROM contatos WHERE usuario_id = ?";

    dataBase.query(query, [usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao mostrar contatos:", err);
            return res.status(500).json({errors: [{msg: "Erro no banco de dados"}]
            });
        }

        res.status(200).json(result);
    });
};

// Editar contato (PATCH)
const editContact = (req, res) => {
    const { id } = req.params;
    const { nome, email, telefone, observacao } = req.body;

    const fields = [];
    const values = [];

    if(nome) {
        fields.push("nome = ?");
        values.push(nome);
    }

    if(email) {
        fields.push("email = ?");
        values.push(email);
    }

    if(telefone) {
        fields.push("telefone = ?");
        values.push(telefone);
    }

    if(observacao) {
        fields.push("observacao = ?");
        values.push(observacao);
    }

    if(values.length === 0) {
        return res.status(400).json({mensagem: "É necessário alterar ao menos um campo para editar o contato"});
    }

    const usuario_id = req.usuario.id;
    const query = `UPDATE contatos SET ${campos.join(", ")} WHERE id = ? AND usuario_id = ?`;
    values.push(id, usuario_id);
    
    dataBase.query(query, values, (err, result) => {
        if(err) {
            console.error("Erro ao editar contato:", err);
            return res.status(500).json({errors: [{msg: "Erro no banco de dados"}]
            });
        }

        if(result.affectedRows === 0) {
            return res.status(404).json({mensagem: "Contato não encontrado ou não pertence ao usuário."});
        }

        res.status(200).json({mensagem: "Contato editado com sucesso"});
    });
};

// Substituir contato (PUT)
const replaceContact = (req, res) => {
    const { id } = req.params;
    const { nome, email, telefone, observacao } = req.body;

    const usuario_id = req.usuario.id;
    const query = "UPDATE contatos SET nome = ?, email = ?, telefone = ?, observacao = ? WHERE id = ? AND usuario_id = ?";

    dataBase.query(query, [nome, email, telefone, observacao, id, usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao substituir contato:", err);
            return res.status(500).json({errors: [{msg: "Erro no banco de dados"}]
            });
        }

        if(result.affectedRows === 0) {
            return res.status(404).json({mensagem: "Contato não encontrado ou não pertence ao usuário."});
        }

        res.status(200).json({mensagem: "Contato substituido com sucesso"});
    });
};

// Deletar contato (DELETE)
const deleteContact = (req, res) => {
    const { id } = req.params;
    
    const usuario_id = req.usuario.id;
    const query = "DELETE FROM contatos WHERE id = ? AND usuario_id = ?";

    dataBase.query(query, [id, usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao deletar contato:", err);
            return res.status(500).json({errors: [{msg: "Erro no banco de dados"}] 
            });
        }

        if(result.affectedRows === 0) {
            return res.status(404).json({mensagem: "Contato não encontrado ou não pertence ao usuário."});
        }

        res.status(200).json({mensagem: "Contato deletado com sucesso"});
    });
};

// Exportar funções
export {
    contactRegistration,
    showContacts,
    editContact,
    replaceContact,
    deleteContact
};