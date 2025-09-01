// Dependências
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthPages";
import { motion } from "framer-motion";
import "../styles/Login.css";
import logoPhone from "/logo-telefone.png";
import logoEmail from "../assets/logo-email.png";
import logoPassword from "../assets/logo-senha.png";
import Header from "../components/header/Header";

function ManageUsers() {
    // Estados
    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState("");

    // Função de erro
    const showError = () => {
        setTimeout(() => {
            setErrors("");
        }, 7000);
    }
    
    // Instância
    const navigate = useNavigate()
    const { authenticated, login } = useAuth();

    // Callback => redirecionar usuários previamente autenticados
    useEffect(() => {
        if(authenticated) {
            navigate("/dashboard");
        }
    }, [authenticated, navigate]);

    // Função mudanza no input
    const handleChange = (e) => {
        setUser({...user, [e.target.name]: e.target.value});
        setErrors("");
    };

    // Função enviar formulario & login (POST)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors("");
        showError();

        try {
            const response = await fetch("http://localhost:3001/usuarios/login", {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify(user)
            });

            const data = await response.json()

            if(!response.ok) {
                return setErrors(
                    data.errors
                        ? data.errors.map(err => err.msg).join(", ")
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
            return setErrors("Erro ao conectar ao servidor");
        }
    };

    return (
        <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="login">
            {/* CABEÇALHO */}
            <Header />

            {/* FORMULARIO */}
            <div className="login__content-form">
                    <div className="login__background-form">
                        <div className="login__text-form">
                            <img src={logoPhone} alt="logo de telefone" className="login__logo"/>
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
                                value={user.email} 
                                onChange={handleChange}
                                placeholder="Email"
                                className="login__input"
                                />
                            </div>

                            {/* INPUT: SENHA */}
                            <div className="login__content-input">
                                <img src={logoPassword} alt="logo de senha" className="login__logo-form"/>
                                <input type="password"
                                name="password" 
                                value={user.password} 
                                onChange={handleChange}
                                placeholder="Senha"
                                className="login__input"
                                />
                            </div>

                            <div className="login__action-form">
                                <button type="submit" className="login__button-form">Entrar</button>
                                {errors 
                                    ? <p className="login__erro">{errors}</p> 
                                    : <p className="login__link">¿Não tem conta? <Link to="/">Crie uma</Link></p>
                                }
                            </div>   
                        </form>
                    </div>
                </div>
        </motion.main>
    )
}

export default ManageUsers;