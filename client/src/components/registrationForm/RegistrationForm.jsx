// Dependências
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import style from "./registrationForm.module.css";
import phoneLogo from "/logo-telefone.png";
import nameLogo from "../../assets/logo-nome.png";
import emailLogo from "../../assets/logo-email.png";
import passwordLogo from "../../assets/logo-senha.png";

function RegistrationForm() {
    // Estados
    const [errors, setErrors] = useState("");
    const [user, setUser] = useState({
        nome: "",
        email: "", 
        password: ""
    });

    // URL e instância
    const url_api = "http://localhost:3001/usuarios/register";
    const navigate = useNavigate();

    // Função de mudança no formulário
    const handleChange = (e) => {
        setUser({...user, [e.target.name]: e.target.value});
    };

    // Função de erro
    const showError = () => {
        setTimeout(() => {
            setErrors("");
        }, 7000);
    }
    
    // Função de envio do formulário (MÉTODO POST)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors("");
        showError();

        try {
            const response = await fetch(url_api, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(user)
            });

            const data = await response.json();

            if(!response.ok) {
                return setErrors(
                    data.errors 
                        ? data.errors.map(err => err.msg).join(", ")
                        : "Erro desconhecido");
            };

            setUser({
                nome: "",
                email: "",
                password: ""
            });
            navigate("/login");
        } catch (error) {
            console.error("Erro ao cadastrar usuário:", error);
            setErrors("Erro no banco de dados");
        };
        
    };

    return (
        <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={style.container}>
            <div className={style.backgroundForm}>
                <div className={style.textForm}>
                    <img src={phoneLogo} alt="logo de telefone" className={style.logo}/>
                    <span className={style.name}>ConnectMe</span>
                    <p className={style.description}>
                    Junte-se hoje e comece a criar conexões que impulsionam seu futuro
                    </p>
                </div>

                <form onSubmit={handleSubmit} className={style.form}>
                    {/* INPUT: NOME */}
                    <div className={style.contentInput}>
                        <img src={nameLogo} alt="logo de nome" className={style.logoForm}/>
                        <input type="text" 
                        name="nome" 
                        value={user.nome} 
                        onChange={handleChange}
                        placeholder="Nome"
                        className={style.input}
                        />
                    </div>

                    {/* INPUT: EMAIL */}
                    <div className={style.contentInput}>
                        <img src={emailLogo} alt="logo de imagen" className={style.logoForm}/>
                        <input type="email" 
                        name="email" 
                        value={user.email} 
                        onChange={handleChange}
                        placeholder="Email"
                        className={style.input}
                        />
                    </div>

                    {/* INPUT: SENHA */}
                    <div className={style.contentInput}>
                        <img src={passwordLogo} alt="logo de senha" className={style.logoForm}/>
                        <input type="password"
                        name="password" 
                        value={user.password} 
                        onChange={handleChange}
                        placeholder="Senha"
                        className={style.input}
                        />
                    </div>

                    <div className={style.actionForm}>
                        <button type="submit" className={style.buttonForm}>Criar conta</button>
                        {errors 
                        ? <p className={style.error}>{errors}</p> 
                        : <p className={style.link}>¿Já tem uma conta? <Link to="/login">Faça login</Link></p>
                        }
                    </div>   
                </form>
            </div>
        </motion.section>
    )
}

export default RegistrationForm;