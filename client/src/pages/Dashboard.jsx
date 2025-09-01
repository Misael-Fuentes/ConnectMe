// Dependências
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthPages";
import "../styles/Dashboard.css";
import imageNotFound from "../assets/image-nao-encontrado.png";
import Header from "../components/header/Header";

function ManageContacts() {
    // Estado para fechar sesão
    const [exit, setExit] = useState(false);

    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

     const handleSesao = () => {
        setExit(!exit);
    };


    // Campo formateado
    const formattedField = {
        nome: "",
        email: "",
        telefone: "",
        observacao: ""
    };

    // Estados paragestão de CRUD e janelas modal
    const [active, setActive] = useState(false);
    const [activateDelete, setActivateDelete] = useState(false);
    const [deleteContact, setDeleteContact] = useState(null);
    const [contact, setContact] = useState(formattedField);
    const [contactList, setContactList] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [errors, setErrors] = useState("");

    const toggleActive = () => {
        setActive(!active);
    };

    const enableDelete = (id) => {
        setDeleteContact(id)
        setActivateDelete(!activateDelete);
    };

    // Callback => mostrar contatos
    useEffect(() => {
        showContacts();
    }, []);

    // URL api
    const url_key = "http://localhost:3001/contatos/";

    // Requisição HTTP (MÉTODO GET)
    const showContacts = async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(url_key, {
                method: "GET",
                headers: {
                    "Content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });

            if(!response.ok) {
                return console.error("Erro ao mostrar contatos");
            }

            const data = await response.json();
            setContactList(data);
        } catch (e) {
            console.error("Erro desconhecido:", e);
        }
    }

    // Função de mudança no formulário
    const handleChange = (e) => {
        setContact({...contact, [e.target.name]: e.target.value});
    };

    // Função editar contato
    const handleEdit = (contact) => {
        setEditIndex(contact.id);
        setContact({
            nome: contact.nome,
            email: contact.email,
            telefone: contact.telefone,
            observacao: contact.observacao
        });
        toggleActive();
    };

    // Função de envio do formulário & método PUT/POST
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const token = localStorage.getItem("token");
        const method = editIndex ? "PUT" : "POST";
        const url_key2 = editIndex ? `${url_key}${editIndex}` : url_key;

            try {
                const response = await fetch(url_key2, {
                    method,
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(contact)
                });

                if(!response.ok) {
                    const data = await response.json();
                    return setErrors(data.errors ? data.errors.map(err => err.msg) : "Erro desconhecido");
                }

                setErrors(""); 
                toggleActive();
                setContact(formattedField);
                setEditIndex(null);
                showContacts();
            } catch (e) {
                console.error("Erro no banco de dados:", e);
            }
        }

    // Função para deletar contato (método DELETE)
    const handleDeletar = async () => {
        setActivateDelete(false);
        const token = localStorage.getItem("token");
        
        try {
            const response = await fetch(`${url_key}${deleteContact}`, {
                method: "DELETE",
                headers: {
                    "Content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });

            showContacts();
        } catch (e) {
            console.error("Erro no banco de dados:", e);
        }
    };
    return (
        <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="dashboard">
            {/* COMPONENTE FUNCIONAL: CABEÇALHO */}
            <Header isDashboard={true} handleSesao={handleSesao}/>

            {/* MODAL DE FECHAR SESÃO */}
            {exit &&
                <section className="dashboard__container-logout">
                    <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="dashboard__modal-logout">
                        <span className="dashboard__logout-title">¿Tem certeza que deseja sair?</span>
                        <div className="dashboard__logout-buttons">
                            <button className="dashboard__logout-button logout-secondary" onClick={handleSesao}>Voltar</button>
                            <button className="dashboard__logout-button logout-primary" onClick={handleLogout}>Sair</button>
                        </div>
                    </motion.div>
                </section>
            }
            {/* TEXTOS CENTRAIS */}
            <section className="dashboard__add-contact">
                <h2 className="dashboard__title">Adicione e administre <br /> seus contatos</h2>
                <button onClick={toggleActive} className="dashboard__button">Criar contato</button>
            </section>

            {/* SEÇÃO PARA EXIBIR OS CONTATOS CRIADOS */}
            <section className="dashboard__contact-result">
                <div className="dashboard__contact-content">
                {/* JANELA MODAL PARA ADICIONAR OU EDITAR CONTATO */}
                {active ? (
                    <div className="dashboard__modal">
                        <motion.section 
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="dashboard__modal-contact">
                            <span className="dashboard__modal-title">{editIndex ? "Atualize o contato" : "Cadastre um novo contato" }</span>
                            <form onSubmit={handleSubmit} 
                                className="dashboard__form">
                                {/* INPUT PARA O CAMPO NOME */}
                                <div className="dashboard__content-form">
                                    <label htmlFor="nome" className="dashboard__label">Nome</label>
                                    <input type="text" id="nome" 
                                    name="nome" 
                                    value={contact.nome}
                                    onChange={handleChange}
                                    className="dashboard__input" 
                                    required/>
                                </div>

                                {/* INPUT PARA O CAMPO EMAIL */}
                                <div className="dashboard__content-form">
                                    <label htmlFor="email" className="dashboard__label">Email</label>
                                    <input type="email" id="email" 
                                    name="email" 
                                    value={contact.email}
                                    onChange={handleChange}
                                    className="dashboard__input"
                                    required/>
                                </div>

                                {/* INPUT PARA O CAMPO TELEFONE */}
                                <div className="dashboard__content-form">
                                    <label htmlFor="telefone" className="dashboard__label">Telefone</label>
                                    <input type="number" id="telefone" 
                                    name="telefone" 
                                    value={contact.telefone}
                                    onChange={handleChange}
                                    className="dashboard__input"
                                    required/>
                                </div>

                                {/* INPUT PARA O CAMPO OBSERVAÇÃO */}
                                <div className="dashboard__content-form">
                                    <label htmlFor="observacao" className="dashboard__label">Observação</label>
                                    <input type="text" id="observacao" 
                                    name="observacao" 
                                    value={contact.observacao}
                                    onChange={handleChange}
                                    className="dashboard__input"
                                    required/>
                                </div>

                                {/* BOTÕES PARA ADICIONAR OU EDITAR CONTATO */}
                                <div className="dashboard__content-buttons">
                                    {editIndex ? <button className="dashboard__buttons dashboard-secondary" type="button" onClick={() => {
                                        setEditIndex(null);
                                        setContact(formattedField);
                                        toggleActive();
                                    }}>Cancelar</button> : <button className="dashboard__buttons dashboard-secondary" type="button" onClick={() => {
                                        toggleActive();
                                        setEditIndex(null);
                                        setContact(formattedField);
                                    }}>Voltar</button>} 
                                    <button className="dashboard__buttons dashboard-primary" type="submit">Salvar</button>
                                </div>
                                {errors && <p className="dashboard__error">{errors}</p>}
                            </form>
                        </motion.section>
                    </div>
                ) : contactList.length === 0 ? (
                    <section className="dashboard__null">
                        <img src={imageNotFound} alt="imagem não encontrado" className="dashboard__null-image" />
                        <span className="dashboard__null-text">Você ainda não adicionou nenhum contato</span>
                    </section>
                ) : (
                    <section className="dashboard__list-contact">
                        <div className="dashboard__contact-item">
                                <div className="dashboard__contact-line">
                                    <div className="dashboard__contact-column">Nome</div>
                                    <div className="dashboard__contact-column">Email</div>
                                    <div className="dashboard__contact-column">Observacão</div>
                                    <div className="dashboard__contact-column">Telefone</div>
                                    <div className="dashboard__contact-column">Opçoes</div>
                                </div>
                        
                                {contactList.map((contact) => (
                                    <div className="dashboard__body-line" key={contact.id}>
                                        <div className="dashboard__body-column">{contact.nome}</div>
                                        <div className="dashboard__body-column">{contact.email}</div>
                                        <div className="dashboard__body-column">{contact.telefone}</div>
                                        <div className="dashboard__body-column">{contact.observacao}</div>
                                        <div className="dashboard__column-buttons">
                                            <button className="dashboard__body-buttons buttons-editar" 
                                                onClick={() => {
                                                    setErrors("");
                                                    handleEdit(contact);
                                                }}>Editar</button>
                                            <button className="dashboard__body-buttons buttons-deletar" 
                                                onClick={() => enableDelete(contact.id)}>Deletar</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                    </section>
                    )}  
                </div>
                {activateDelete && 
                    <section className="dashboard__delete"> 
                        <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="dashboard__delete-content">
                            <span className="dashboard__delete-title">
                                Você tem certeza de que deseja excluir o contato?
                            </span>
                            <div className="dashboard__delete-buttons">
                                <button className="dashboard__delete-btn btn-secondary"
                                    onClick={enableDelete}>Cancelar</button>
                                    <button onClick={handleDeletar} 
                                    className="dashboard__delete-btn btn-primary">Deletar</button>
                            </div>
                        </motion.div>
                    </section>
                }
            </section>
        </motion.main>
    )
}
     
export default ManageContacts;