// Dependências
import { motion } from "framer-motion";
import "../styles/SobreNos.css";
import ButtonAbout from "../components/buttonAbout/ButtonAbout"
import GalleryAbout from "../components/galleryAbout/GalleryAbout";
import Header from "../components/header/Header";

function AboutUs() {
    return (
        <main className="about">
            {/* COMPONENTE FUNCIONAL: CABECALHO */}
            <Header bgImage={true}/>

            {/* SEÇÃO DE BENEFICIOS */}
            <motion.section
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }} 
            className="about-benefits">
                {/* COMPONENTE FUNCIONAL: GALERIA DE IMAGENS */}
                <GalleryAbout />
                
                {/* SEÇÃO DE CTA */}
                <div className="about-benefits__CTA">
                    <h2 className="about-benefits__title">
                        Conecte, gerencie e faça sua rede de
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
                    {/* COMPONENTE FUNCIONAL: BOTÕES */}
                    <ButtonAbout />
                </div>
            </motion.section>
        </main>
    )
}

export default AboutUs;