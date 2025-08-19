import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Home.css";
import logo from "../assets/logo-coracao.png";
import logoTelefone from "../assets/logo-telefone.png";
import logoNome from "../assets/logo-nome.png";
import logoEmail from "../assets/logo-email.png";
import logoSenha from "../assets/logo-senha.png";

function CadastrarUsuario() {
    // Estados
    const [erros, setErros] = useState("");
    const [usuario, setUsuario] = useState({
        nome: "",
        email: "", 
        password: ""
    });

    // URL e instância
    const url_api = "http://localhost:3001/usuarios/register";
    const navigate = useNavigate();

    // Função de mudança no formulário
    const handleChange = (e) => {
        setUsuario({...usuario, [e.target.name]: e.target.value});
    };

    // Função de erro
    const mostrarErro = () => {
        setTimeout(() => {
            setErros("");
        }, 7000);
    }
    

    // Função de envio do formulário (MÉTODO POST)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErros("");
        mostrarErro();

        try {
            const response = await fetch(url_api, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(usuario)
            });

            const data = await response.json();

            if(!response.ok) {
                return setErros(
                    data.erros 
                        ? data.erros.map(err => err.msg).join(", ")
                        : "Erro desconhecido");
            };

            setUsuario({
                nome: "",
                email: "",
                password: ""
            });
            navigate("/login");
        } catch (e) {
            console.error("Erro ao cadastrar usuário:", e);
            setErros("Erro no banco de dados");
        };
        
    };

   return (
        <main className="main">
            {/* CABEÇALHO */}
            <header className="main-header">
                <div className="main-header__branding">
                    <img src={logo} alt="logo de coração" className="main-header__logo"/>
                    <span className="main-header__company-name">ConnectMe</span>
                </div>
            </header>

            {/* SEÇÃO HERO */}
            <section className="main-hero">
                <div className="main-hero__content-text">
                    <h1 className="main-hero__title">
                        <strong>Organize e gerencie</strong> <br /> todos os seus contatos <br /> facilmente
                    </h1>
                    <p className="main-hero__description">
                        Simplifique sua vida e mantenha o controle total da sua rede de contatos, <br /> garantindo que você sempre tenha as informações importantes ao alcance <br /> da sua mão.
                    </p>
                    <div className="main-hero__actions">
                        <Link to="/sobrenos" className="main-hero__button button-primary">Sobre Nós</Link>
                        <Link to="/contato" className="main-hero__button button-secondary">Contato</Link>
                    </div>
                </div>
                {/* FORMULARIO */}
                <div className="main-hero__content-form">
                    <div className="main-hero__background-form">
                        <div className="main-hero__text-form">
                            <img src={logoTelefone} alt="logo de telefone" className="main-hero__logo"/>
                            <span className="main-hero__name-form">ConnectMe</span>
                            <p className="main-hero__description-form">
                                Junte-se hoje e comece a criar conexões que impulsionam seu futuro
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="main-hero__form">
                            {/* INPUT: NOME */}
                            <div className="main-hero__content-input">
                                <img src={logoNome} alt="logo de nome" className="main-hero__logo-form"/>
                                <input type="text" 
                                name="nome" 
                                value={usuario.nome} 
                                onChange={handleChange}
                                placeholder="Nome"
                                className="main-hero__input"
                                />
                            </div>

                            {/* INPUT: EMAIL */}
                            <div className="main-hero__content-input">
                                <img src={logoEmail} alt="logo de imagen" className="main-hero__logo-form"/>
                                <input type="email" 
                                name="email" 
                                value={usuario.email} 
                                onChange={handleChange}
                                placeholder="Email"
                                className="main-hero__input"
                                />
                            </div>

                            {/* INPUT: SENHA */}
                            <div className="main-hero__content-input">
                                <img src={logoSenha} alt="logo de senha" className="main-hero__logo-form"/>
                                <input type="password"
                                name="password" 
                                value={usuario.password} 
                                onChange={handleChange}
                                placeholder="Senha"
                                className="main-hero__input"
                                />
                            </div>

                            <div className="main-hero__action-form">
                                <button type="submit" className="main-hero__button-form">Criar conta</button>
                                {erros 
                                    ? <p className="main-hero__erro">{erros}</p> 
                                    : <p className="main-hero__link">¿Já tem uma conta? <Link to="/login">Faça login</Link></p>
                                }
                            </div>   
                        </form>
                    </div>
                </div>
            </section> 
        </main>
    );
};

// Exportar componente
export default CadastrarUsuario;