import clsx from "clsx";
import style from "./header.module.css";
import logo from "../../assets/logo-coracao.png";

function Header({ bgImage, isDashboard, handleSesao }) {

    return (
        <header className={clsx(
            style.header,
            bgImage && style.withBackground,
            bgImage && style.withShadow,
            isDashboard && style.dashboard
        )}>
            <div className={style.branding}>
                <img src={logo} alt="logo de coração" className={style.logo}/>
                <span className={style.name}>ConnectMe</span>
            </div>
            {isDashboard && (
                <button onClick={handleSesao} className={style.button}>Fechar sesão</button>
            )}
        </header>
    )
}

export default Header;