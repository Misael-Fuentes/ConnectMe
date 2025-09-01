import { Link } from "react-router-dom";
import style from "./buttonHome.module.css";

function ButtonHome() {
    return (
        <div className={style.actions}>
            <Link to="/sobrenos" className={style.btnPrimary}>Sobre Nós</Link>
            <Link to="/contato" className={style.btnSecondary}>Contato</Link>
        </div>
    )
}

export default ButtonHome;