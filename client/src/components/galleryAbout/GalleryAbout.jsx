// Dependências
import style from "./galleryAbout.module.css";

function GalleryAbout() {

    return (
            <article className={style.gallery}> 
                <div className={style.container}>
                    <div className={style.groupPhoto}>
                        <div className={style.photo1}></div>
                        <div className={style.photo2}></div>
                    </div>
                    <div className={style.photo3}></div>
                </div>
            </article>
    )

}

export default GalleryAbout;