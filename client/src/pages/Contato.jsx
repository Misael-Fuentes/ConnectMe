import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Contato.css";
import logoCoracao from "../assets/logo-coracao.png";

function Contato() {
    const campoFormateado = {
        nome: "",
        email: "",
        mensagem: ""
    };

    const [mensagemForm, setMensagemForm] = useState(campoFormateado);

    const handleSubmit = (e) => {
        setMensagemForm(campoFormateado);
    };

    const handleChange = (e) => {
        setMensagemForm({...mensagemForm, [e.target.name]: e.target.value});
    };

    return (
        <main className="contact">
            {/* CABEÇALHO */}
            <header className="contact-header">
                <div className="contact-header__branding">
                    <img src={logoCoracao} alt="logo de coração" className="contact-header__logo"/>
                </div>
                <span className="contact-header__company-name">Contato</span>
            </header>

            <section className="contact-container">
                {/* SEÇÃO DE TEXTOS */}
                <div className="contact-container__content">
                    <div className="contact-container__box">
                        <h2 className="contact-container__title">
                            Converse comigo <br /> e tire suas dúvidas <br /> facilmente
                        </h2>
                        <p className="contact-container__description">
                            Tem alguma dúvida ou precisa de ajuda? Estou aqui <br /> para te ouvir! Preencha 
                            o formulário ao lado ou entre <br /> em contato pelas redes sociais.
                        </p>
                        <div className="contact-container__link">
                            {/* ICONO INSTAGRAM */}
                            <a href="https://www.instagram.com/" target="_blank">
                                <svg class="contact-container__social-icon" viewBox="0 0 260 260" 
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d="M164.58,64H95.42C78.1,64,64,78.1,64,95.42v69.16C64,181.9,78.1,196,95.42,196h69.16c17.32,0,31.42-14.1,31.42-31.42V95.42 
                                    C196,78.1,181.9,64,164.58,64z M130,171.1c-22.66,0-41.1-18.44-41.1-41.1s18.44-41.1,41.1-41.1s41.1,18.44,41.1,41.1 
                                    S152.66,171.1,130,171.1z M172.22,97.3c-5.3,0-9.6-4.3-9.6-9.61c0-5.3,4.3-9.6,9.6-9.6c5.31,0,9.61,4.3,9.61,9.6 
                                    C181.83,93,177.53,97.3,172.22,97.3z M130,102.9c-14.94,0-27.1,12.16-27.1,27.1s12.16,27.1,27.1,27.1s27.1-12.16,27.1-27.1 
                                    S144.94,102.9,130,102.9z M130,2C59.31,2,2,59.31,2,130s57.31,128,128,128s128-57.31,128-128S200.69,2,130,2z 
                                    M210,164.58c0,25.04-20.38,45.42-45.42,45.42H95.42C70.38,210,50,189.62,50,164.58V95.42C50,70.38,70.38,50,95.42,50h69.16 
                                    C189.62,50,210,70.38,210,95.42V164.58z" fill="currentColor"/>
                                </svg>
                            </a>

                            {/* ICONO FACEBOOK */}
                            <a href="https://www.facebook.com/" target="_blank">
                                <svg class="contact-container__social-icon" viewBox="0 0 260 260" 
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d="M130,2C59.308,2,2,59.308,2,130s57.308,128,128,128s128-57.308,128-128S200.692,2,130,2z 
                                    M179,71h-24c-6.627,0-12,5.373-12,12v24h36l-4,32h-32v80h-32v-80H82v-32h29V82.352
                                    c0-23.519,19.798-42.188,43.277-40.806L179,43V71z" fill="currentColor"/>
                                </svg>
                            </a>
                            
                            {/* ICONO WHATSAPP */}
                            <a href="https://www.whatsapp.com/" target="_blank">
                                <svg class="contact-container__social-icon" viewBox="0 0 50 50" 
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d="M25,2C12.318,2,2,12.318,2,25c0,3.96,1.023,7.854,2.963,11.29L2.037,46.73c-0.096,0.343-0.003,0.711,0.245,0.966 
                                    C2.473,47.893,2.733,48,3,48c0.08,0,0.161-0.01,0.24-0.029l10.896-2.699C17.463,47.058,21.21,48,25,48
                                    c12.682,0,23-10.318,23-23S37.682,2,25,2z M36.57,33.116c-0.492,1.362-2.852,2.605-3.986,2.772
                                    c-1.018,0.149-2.306,0.213-3.72-0.231c-0.857-0.27-1.957-0.628-3.366-1.229c-5.923-2.526-9.791-8.415-10.087-8.804
                                    C15.116,25.235,13,22.463,13,19.594s1.525-4.28,2.067-4.864c0.542-0.584,1.181-0.73,1.575-0.73s0.787,0.005,1.132,0.021
                                    c0.363,0.018,0.85-0.137,1.329,1.001c0.492,1.168,1.673,4.037,1.819,4.33c0.148,0.292,0.246,0.633,0.05,1.022
                                    c-0.196,0.389-0.294,0.632-0.59,0.973s-0.62,0.76-0.886,1.022c-0.296,0.291-0.603,0.606-0.259,1.19
                                    c0.344,0.584,1.529,2.493,3.285,4.039c2.255,1.986,4.158,2.602,4.748,2.894c0.59,0.292,0.935,0.243,1.279-0.146
                                    c0.344-0.39,1.476-1.703,1.869-2.286s0.787-0.487,1.329-0.292c0.542,0.194,3.445,1.604,4.035,1.896
                                    c0.59,0.292,0.984,0.438,1.132,0.681C37.062,30.587,37.062,31.755,36.57,33.116z" fill="currentColor"/>
                                </svg>  
                            </a>
                            
                        </div>
                        <Link to="/" className="contact-container__button">Inicio</Link>
                    </div>
                </div>

                {/* SEÇÃO DE FORMULARIO */}
                <div className="contact-container__bg-form">
                    <form onSubmit={handleSubmit} className="contact-container__form" 
                        action="https://formsubmit.co/enocfuentes.dev@gmail.com" method="POST" target="_blank">
                        <div className="contact-container__content-form">
                            <label htmlFor="nome" className="contact-container__label">Nome</label>
                            <input type="text" id="nome" name="nome" 
                            value={mensagemForm.nome}
                            onChange={handleChange}
                            className="contact-container__input" 
                            required/>
                        </div>

                        <div className="contact-container__content-form">
                            <label htmlFor="email" className="contact-container__label">Email</label>
                            <input type="email" id="email" name="email" 
                            value={mensagemForm.email}
                            onChange={handleChange}
                            className="contact-container__input"
                            required/>
                        </div>

                        <div className="contact-container__content-form">
                            <label htmlFor="mensagem" className="contact-container__label">Mensagem</label>
                            <textarea id="mensagem" name="mensagem" 
                            value={mensagemForm.mensagem}
                            onChange={handleChange}
                            className="contact-container__input"
                            required>
                            </textarea>
                        </div>
                        <button className="contact-container__form-button" >Enviar</button>
                    </form>
                </div>
            </section>
        </main>
    )
}

export default Contato;