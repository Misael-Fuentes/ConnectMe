import "../styles/Dashboard.css";
import logoCoracao from "../assets/logo-coracao.png";
import imageNaoEncontrado from "../assets/image-nao-encontrado.png";

// Custom hooks
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthPages";

function GerenciarContatos() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };


    // Campo formateado
    const campoFormateado = {
        nome: "",
        email: "",
        telefone: "",
        observacao: ""
    };

    // Estados
    const [sair, setSair] = useState(false);
    const [ativo, setAtivo] = useState(false);
    const [ativaDelete, setAtivaDelete] = useState(false);
    const [contatoDelet, setContatoDelet] = useState(null);
    const [contato, setContato] = useState(campoFormateado);
    const [listaContatos, setListaContatos] = useState([]);
    const [indexEdicao, setIndexEdicao] = useState(null);
    const [erros, setErros] = useState("");

    const handleSesao = () => {
        setSair(!sair);
    };

    const ativarDesativar = () => {
        setAtivo(!ativo);
    };

    const ativarDeletar = (id) => {
        setContatoDelet(id)
        setAtivaDelete(!ativaDelete);
    };

    // Callback => mostrar contatos
    useEffect(() => {
        mostrarContatos();
    }, []);

    // URL api
    const url_key = "http://localhost:3001/contatos/";

    // Solicitud HTTP (METODO GET)
    const mostrarContatos = async () => {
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
            setListaContatos(data);
        } catch (e) {
            console.error("Erro desconhecido:", e);
        }
    }

    // Função cambio en formulario
    const handleChange = (e) => {
        setContato({...contato, [e.target.name]: e.target.value});
    };

    // Função editar contato
    const handleEditar = (contato) => {
        setIndexEdicao(contato.id);
        setContato({
            nome: contato.nome,
            email: contato.email,
            telefone: contato.telefone,
            observacao: contato.observacao
        });
        ativarDesativar();
    };

    // Função de envio de formulario & metodo put - post
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErros("");
        ativarDesativar();
        const token = localStorage.getItem("token");

        const method = indexEdicao ? "PUT" : "POST";
        const url_key2 = indexEdicao ? `${url_key}${indexEdicao}` : url_key;

            try {
                const response = await fetch(url_key2, {
                    method,
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(contato)
                });

                if(!response.ok) {
                    const data = await response.json();
                    return setErros(data.erros ? data.erros.map(err => err.msg) : "Erro desconhecido");
                }

                setContato(campoFormateado);
                setIndexEdicao(null);
                mostrarContatos();
            } catch (e) {
                console.error("Error de la base de datos:", e);
            }
        }

    // Função deletar contato
    const handleDeletar = async () => {
        setAtivaDelete(false);
        const token = localStorage.getItem("token");
        
        try {
            const response = await fetch(`${url_key}${contatoDelet}`, {
                method: "DELETE",
                headers: {
                    "Content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });

            mostrarContatos();
        } catch (e) {
            console.error("Error de la base de datos:", e);
        }
    };
    return (
        <main className="dashboard">
            {/* CABEÇALHO */}
            <header className="dashboard-header">
                <div className="dashboard-header__branding">
                    <img src={logoCoracao} alt="logo de coração" className="dashboard-header__logo"/>
                    <span className="dashboard__company-name">Dashboard</span>
                </div>
                <button onClick={handleSesao} className="dashboard-header_button">Fechar sesão</button>
            </header>

            {/* MODAL FECHAR SESÃO */}
            {sair &&
                <section className="dashboard__container-logout">
                    <div className="dashboard__modal-logout">
                        <span className="dashboard__logout-title">¿Tem certeza que deseja sair?</span>
                        <div className="dashboard__logout-buttons">
                            <button className="dashboard__logout-button logout-secondary" onClick={handleSesao}>Voltar</button>
                            <button className="dashboard__logout-button logout-primary" onClick={handleLogout}>Sair</button>
                        </div>
                    </div>
                </section>
            }

            <section className="dashboard__add-contact">
                <h2 className="dashboard__title">Adicione e administre <br /> seus contatos</h2>
                <button onClick={ativarDesativar} className="dashboard__button">Criar contato</button>
            </section>

            <section className="dashboard__contact-result">
                <div className="dashboard__contact-content">
                {ativo ? (
                    <div className="dashboard__modal">
                        <section className="dashboard__modal-contact">
                            <span className="dashboard__modal-title">{indexEdicao ? "Atualize o contato" : "Cadastre um novo contato" }</span>
                            <form onSubmit={handleSubmit} className="dashboard__form">
                                <div className="dashboard__content-form">
                                    <label htmlFor="nome" className="dashboard__label">Nome</label>
                                    <input type="text" id="nome" 
                                    name="nome" 
                                    value={contato.nome}
                                    onChange={handleChange}
                                    className="dashboard__input" 
                                    required/>
                                </div>

                                <div className="dashboard__content-form">
                                    <label htmlFor="email" className="dashboard__label">Email</label>
                                    <input type="email" id="email" 
                                    name="email" 
                                    value={contato.email}
                                    onChange={handleChange}
                                    className="dashboard__input"
                                    required/>
                                </div>

                                <div className="dashboard__content-form">
                                    <label htmlFor="telefone" className="dashboard__label">Telefone</label>
                                    <input type="number" id="telefone" 
                                    name="telefone" 
                                    value={contato.telefone}
                                    onChange={handleChange}
                                    className="dashboard__input"
                                    required/>
                                </div>

                                <div className="dashboard__content-form">
                                    <label htmlFor="observacao" className="dashboard__label">Obsercação</label>
                                    <input type="text" id="observacao" 
                                    name="observacao" 
                                    value={contato.observacao}
                                    onChange={handleChange}
                                    className="dashboard__input"
                                    required/>
                                </div>
                                <div className="dashboard__content-buttons">
                                    {indexEdicao ? <button className="dashboard__buttons dashboard-secondary" type="button" onClick={() => {
                                        setIndexEdicao(null);
                                        setContato(campoFormateado);
                                        ativarDesativar();
                                    }}>Cancelar</button> : <button className="dashboard__buttons dashboard-secondary" type="button" onClick={() => {
                                        ativarDesativar();
                                        setIndexEdicao(null);
                                    }}>Voltar</button>} 
                                    <button className="dashboard__buttons dashboard-primary" type="submit">Salvar</button>
                                </div>
                                {erros && <p className="dashboard__error">{erros}</p>}
                            </form>
                        </section>
                    </div>
                ) : listaContatos.length === 0 ? (
                    <section className="dashboard__null">
                        <img src={imageNaoEncontrado} alt="imagem não encontrado" className="dashboard__null-image" />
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
                        
                                {listaContatos.map((contato) => (
                                    <div className="dashboard__body-line" key={contato.id}>
                                        <div className="dashboard__body-column">{contato.nome}</div>
                                        <div className="dashboard__body-column">{contato.email}</div>
                                        <div className="dashboard__body-column">{contato.telefone}</div>
                                        <div className="dashboard__body-column">{contato.observacao}</div>
                                        <div className="dashboard__column-buttons">
                                            <button className="dashboard__body-buttons buttons-editar" 
                                                onClick={() => handleEditar(contato)}>Editar</button>
                                            <button className="dashboard__body-buttons buttons-deletar" 
                                                onClick={() => ativarDeletar(contato.id)}>Deletar</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                    </section>
                    )}  
                </div>
                {ativaDelete && 
                    <section className="dashboard__delete"> 
                        <div className="dashboard__delete-content">
                            <span className="dashboard__delete-title">
                                Você tem certeza de que deseja excluir o contato?
                            </span>
                            <div className="dashboard__delete-buttons">
                                <button className="dashboard__delete-btn btn-secondary"
                                    onClick={ativarDeletar}>Cancelar</button>
                                    <button onClick={handleDeletar} 
                                    className="dashboard__delete-btn btn-primary">Deletar</button>
                            </div>
                        </div>
                    </section>
                }
            </section>
        </main>
    )
}
     
export default GerenciarContatos;