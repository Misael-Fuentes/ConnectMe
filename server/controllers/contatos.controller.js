// Banco de dados
import database from "../config/database.js";

// Cadastrar contato (POST)
const cadastroContato = (req, res) => {
    const { nome, email, telefone, observacao } = req.body;

    const usuario_id = req.usuario.id;
    const query = "INSERT INTO contatos (nome, email, telefone, observacao, usuario_id) VALUES (?, ?, ?, ?, ?)";

    database.query(query, [nome, email, telefone, observacao, usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao cadastrar contato:", err);
            return res.status(500).json({erros: [{msg: "Erro no banco de dados"}] 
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
const mostrarContatos = (req, res) => {

    const usuario_id = req.usuario.id;
    const query = "SELECT * FROM contatos WHERE usuario_id = ?";

    database.query(query, [usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao mostrar contatos:", err);
            return res.status(500).json({erros: [{msg: "Erro no banco de dados"}]
            });
        }

        res.status(200).json(result);
    });
};

// Editar contacto (PATCH)
const editarContato = (req, res) => {
    const { id } = req.params;
    const { nome, email, telefone, observacao } = req.body;

    const campos = [];
    const valores = [];

    if(nome) {
        campos.push("nome = ?");
        valores.push(nome);
    }

    if(email) {
        campos.push("email = ?");
        valores.push(email);
    }

    if(telefone) {
        campos.push("telefone = ?");
        valores.push(telefone);
    }

    if(observacao) {
        campos.push("observacao = ?");
        valores.push(observacao);
    }

    if(valores.length === 0) {
        return res.status(400).json({mensagem: "É necessário alterar ao menos um campo para editar o contato"});
    }

    const usuario_id = req.usuario.id;
    const query = `UPDATE contatos SET ${campos.join(", ")} WHERE id = ? AND usuario_id = ?`;
    valores.push(id, usuario_id);
    
    database.query(query, valores, (err, result) => {
        if(err) {
            console.error("Erro ao editar contato:", err);
            return res.status(500).json({erros: [{msg: "Erro no banco de dados"}]
            });
        }

        if(result.affectedRows === 0) {
            return res.status(404).json({mensagem: "Contato não encontrado ou não pertence ao usuário."});
        }

        res.status(200).json({mensagem: "Contato editado com sucesso"});
    });
};

// Reemplazar contato (PUT)
const reemplazarContato = (req, res) => {
    const { id } = req.params;
    const { nome, email, telefone, observacao } = req.body;

    const usuario_id = req.usuario.id;
    const query = "UPDATE contatos SET nome = ?, email = ?, telefone = ?, observacao = ? WHERE id = ? AND usuario_id = ?";

    database.query(query, [nome, email, telefone, observacao, id, usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao substituir contato:", err);
            return res.status(500).json({erros: [{msg: "Erro no banco de dados"}]
            });
        }

        if(result.affectedRows === 0) {
            return res.status(404).json({mensagem: "Contato não encontrado ou não pertence ao usuário."});
        }

        res.status(200).json({mensagem: "Contato reemplazado com sucesso"});
    });
};

// Deletar contato (DELETE)
const deletarContato = (req, res) => {
    const { id } = req.params;
    
    const usuario_id = req.usuario.id;
    const query = "DELETE FROM contatos WHERE id = ? AND usuario_id = ?";

    database.query(query, [id, usuario_id], (err, result) => {
        if(err) {
            console.error("Erro ao deletar contato:", err);
            return res.status(500).json({erros: [{msg: "Erro no banco de dados"}] 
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
    cadastroContato,
    mostrarContatos,
    editarContato,
    reemplazarContato,
    deletarContato
};