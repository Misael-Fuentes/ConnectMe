import { Link } from "react-router-dom";
import style from "./buttonAbout.module.css";

function ButtonAbout() {

    return (
        <div className={style.actions}>
            <Link to="/" className={style.btnPrimary}>Voltar</Link>
            <Link to="/contato" className={style.btnSecondary}>Contato</Link>
        </div>
    )

}

export default ButtonAbout;