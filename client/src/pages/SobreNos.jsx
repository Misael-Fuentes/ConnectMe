import { Link } from "react-router-dom";
import "../styles/SobreNos.css";
import logoCoracao from "../assets/logo-coracao.png";

function SobreNos() {
    return (
        <main className="about">
            {/* CABECALHO */}
            <header className="about-header">
                <div className="about-header__branding">
                    <img src={logoCoracao} alt="logo de coração" className="about-header__logo"/>
                </div>
                <span className="about-header__company-name">Sobre Nós</span>
            </header>

            {/* SEÇÃO DE BENEFICIOS */}
            <section className="about-benefits">
                {/* GALERIA DE IMAGENS */}
                <aside className="about-benefits__gallery">
                    <div className="about-benefits__container">
                        <div className="about-benefits__group-photo">
                            <div className="about-benefits__photo1">
                            </div>
                            <div className="about-benefits__photo2">
                            </div>
                        </div>
                        <div className="about-benefits__photo3">
                        </div>
                    </div>
                    
                </aside>
                {/* SEÇÃO DE CTA */}
                <article className="about-benefits__CTA">
                    <h2 className="about-benefits__title">
                        Conecte, gerencie <br /> e faça sua rede de <br /> 
                        contatos crescer
                    </h2>

                    <div className="about-benefits__list">
                        <div className="about-benefits__list-item">
                            <span className="about-benefits__icon">&#9733;</span>
                            <p className="about-benefits__impact-text">
                                Organize suas relações com inteligência
                            </p>
                        </div>

                        <div className="about-benefits__list-item">
                            <span className="about-benefits__icon">&#9733;</span>
                            <p className="about-benefits__impact-text">
                                Economize tempo com automações simples
                            </p>
                        </div>

                        <div className="about-benefits__list-item">
                            <span className="about-benefits__icon">&#9733;</span>
                            <p className="about-benefits__impact-text">
                                Centralize todos os seus contatos em um só lugar
                            </p>
                        </div>

                        <div className="about-benefits__list-item">
                            <span className="about-benefits__icon">&#9733;</span>
                            <p className="about-benefits__impact-text">
                                Tenha uma visão completa de sua rede de contatos
                            </p>
                        </div>

                    </div>
                    <div className="about-benefits__buttons">
                        <Link to="/" className="about-benefits__button primary">Voltar</Link>
                        <Link to="/contato" className="about-benefits__button secondary">Contato</Link>
                    </div>
                </article>
            </section>
        </main>
    )
}

export default SobreNos;