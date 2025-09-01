// Dependências
import "../styles/Home.css";
import { motion } from "framer-motion";
import Header from "../components/header/Header.jsx";
import RegistrationForm from "../components/registrationForm/RegistrationForm.jsx";
import ButtonHome from "../components/buttonHome/ButtonHome.jsx";

function RegisterUser() {
    
    return (
        <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="main">
            {/* COMPONENTE FUNCIONAL: CABEÇALHO */}
            <Header />

            {/* SEÇÃO HERO */}
            <section className="main-hero">
                <motion.div 
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="main-hero__content-text">
                    <h1 className="main-hero__title">
                        <strong>Organize e gerencie</strong> todos os seus contatos facilmente
                    </h1>
                    <p className="main-hero__description">
                        Simplifique sua vida e mantenha o controle total da sua rede de contatos, garantindo que você sempre tenha as informações importantes ao alcance da sua mão.
                    </p>
                    {/* COMPONENTE FUNCIONAL: BOTÕES */}
                    <ButtonHome />
                </motion.div>

                {/* COMPONENTE FUNCIONAL: FORMULARIO DE CADASTRO */}
                <RegistrationForm />
            </section> 
        </motion.main>
    );
};

// Exportar componente
export default RegisterUser;