// Dependências
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/Contato.css";
import IconContact from "../components/iconMediaContact/IconContact";
import FormContact from "../components/formContact/FormContact";
import Header from "../components/header/Header";

function Contact() {

    return (
        <main className="contact">
            {/* COMPONENTE FUNCIONAL: CABEÇALHO */}
            <Header bgImage={true}/>

            <motion.section 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="contact-container">
                {/* SEÇÃO DE TEXTOS */}
                <div className="contact-container__content">
                    <div className="contact-container__box">
                        <h2 className="contact-container__title">
                            Converse comigo <br /> e tire suas dúvidas <br /> facilmente
                        </h2>
                        <p className="contact-container__description">
                            Tem alguma dúvida ou precisa de ajuda? Estou aqui para te ouvir! Preencha 
                            o formulário ao lado ou entre em contato pelas redes sociais.
                        </p>
                        {/* COMPONENTE FUNCIONAL INOCOS DE REDES SOCIAIS */}
                        <IconContact />
                        
                        <Link to="/" className="contact-container__button">Inicio</Link>
                    </div>
                </div>
                
                {/* COMPONENTE FUNCIONAL FORMULARIO DE CONTATO */}
                <FormContact />
            </motion.section>
        </main>
    )
}

export default Contact;