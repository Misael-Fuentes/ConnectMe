import "../styles/Login.css";
import logoCoracao from "../assets/logo-coracao.png";
import logoTelefone from "../assets/logo-telefone.png";
import logoEmail from "../assets/logo-email.png";
import logoSenha from "../assets/logo-senha.png";

// Custom hooks
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthPages";

function GerenciarUsuarios() {
    // Estados
    const [usuario, setUsuario] = useState({
        email: "",
        password: ""
    });

    const [erros, setErros] = useState("");

    // Função de erro
    const mostrarErro = () => {
        setTimeout(() => {
            setErros("");
        }, 7000);
    }
    
    // Instância
    const navigate = useNavigate()
    const { autenticado, login } = useAuth();

    // Callback => redirecionar usuários previamente autenticados
    useEffect(() => {
        if(autenticado) {
            navigate("/dashboard");
        }
    }, [autenticado, navigate]);

    // Função mudanza no input
    const handleChange = (e) => {
        setUsuario({...usuario, [e.target.name]: e.target.value});
        setErros("");
    };

    // Função enviar formulario & login (POST)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErros("");
        mostrarErro();

        try {
            const response = await fetch("http://localhost:3001/usuarios/login", {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify(usuario)
            });

            const data = await response.json()

            if(!response.ok) {
                return setErros(
                    data.erros
                        ? data.erros.map(err => err.msg).join(", ")
                        : "Erro desconhecido"
                );
            }

            if(data.token && typeof data.token === "string") {
                localStorage.setItem("token", data.token);
                login();
                navigate("/dashboard");
            }
        } catch (e) {
            console.error("Email ou senha inválida:", e);
            return setErros("Erro ao conectar ao servidor");
        }
    };

    return (
        <main className="login">
            {/* CABEÇALHO */}
            <header className="login-header">
                <div className="login-header__branding">
                    <img src={logoCoracao} alt="logo de coração" className="login-header__logo"/>
                </div>
                <span className="login-header__company-name">Contato</span>
            </header>
            {/* FORMULARIO */}
            <div className="login__content-form">
                    <div className="login__background-form">
                        <div className="login__text-form">
                            <img src={logoTelefone} alt="logo de telefone" className="login__logo"/>
                            <span className="login__name-form">ConnectMe</span>
                            <p className="login__description-form">
                                Faça login e continue criando conexões para seu futuro
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="login__form">
                            {/* INPUT: EMAIL */}
                            <div className="login__content-input">
                                <img src={logoEmail} alt="logo de imagen" className="login__logo-form"/>
                                <input type="email" 
                                name="email" 
                                value={usuario.email} 
                                onChange={handleChange}
                                placeholder="Email"
                                className="login__input"
                                />
                            </div>

                            {/* INPUT: SENHA */}
                            <div className="login__content-input">
                                <img src={logoSenha} alt="logo de senha" className="login__logo-form"/>
                                <input type="password"
                                name="password" 
                                value={usuario.password} 
                                onChange={handleChange}
                                placeholder="Senha"
                                className="login__input"
                                />
                            </div>

                            <div className="login__action-form">
                                <button type="submit" className="login__button-form">Entrar</button>
                                {erros 
                                    ? <p className="login__erro">{erros}</p> 
                                    : <p className="login__link">¿Não tem conta? <Link to="/">Crie uma</Link></p>
                                }
                            </div>   
                        </form>
                    </div>
                </div>
        </main>
    )
}

export default GerenciarUsuarios;