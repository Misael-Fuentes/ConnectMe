import { useState } from "react";
import style from "./formContact.module.css";

function FormContact() {
    // Valor inicial
    const campoFormateado = {
            nome: "",
            email: "",
            mensagem: ""
        };
        
        // Estado
        const [mensagemForm, setMensagemForm] = useState(campoFormateado);
        
        // Função submit
        const handleSubmit = (e) => {
            setMensagemForm(campoFormateado);
        };
        
        // Função change
        const handleChange = (e) => {
            setMensagemForm({...mensagemForm, [e.target.name]: e.target.value});
        };

    return (
            <div className={style.bgForm}>
                <form onSubmit={handleSubmit} className={style.form} 
                    action="https://formsubmit.co/enocfuentes.dev@gmail.com" method="POST" target="_blank">
                    <div className={style.contentForm}>
                        <label htmlFor="nome" className={style.label}>Nome</label>
                        <input type="text" id="nome" name="nome" 
                        value={mensagemForm.nome}
                        onChange={handleChange}
                        className={style.input} 
                        required/>
                    </div>

                    <div className={style.contentForm}>
                        <label htmlFor="email" className={style.label}>Email</label>
                        <input type="email" id="email" name="email" 
                        value={mensagemForm.email}
                        onChange={handleChange}
                        className={style.input}
                        required/>
                    </div>

                    <div className={style.contentForm}>
                        <label htmlFor="mensagem" className={style.label}>Mensagem</label>
                        <textarea id="mensagem" name="mensagem" 
                        value={mensagemForm.mensagem}
                        onChange={handleChange}
                        className={style.input}
                        required>
                        </textarea>
                    </div>
                    <button className={style.buttonForm}>Enviar</button>
                </form>
            </div>
    )

}

export default FormContact;