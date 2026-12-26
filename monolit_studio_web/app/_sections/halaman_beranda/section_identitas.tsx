
/*
 * kebutuhan import
*/
import styles from "@/design/halaman_beranda.module.css";
import global_style from "@/design/global.module.css"
import { CTA_Link_Button } from "@/component/component_button";


export default function Section_Identitas() {
    return (
        <section className={styles.section_about__viewport}>
            
            <div className={styles.section_about__container}>
                
                <div className={styles.section_about__content}>
                    
                    <div className={global_style.all_section__headline}>
                        <p className={global_style.all_section__headline_text}>
                            TENTANG KAMI
                        </p>
                        <span className={global_style.all_section__accent_line} aria-hidden="true" />
                    </div>
                    
                    <h2 className={styles.section_about__title}>
                        Dari goresan pertama di kertas hingga ruang hidup bersama cahaya dan waktu
                    </h2>
                    <p className={styles.section_about__desc}>
                        Merancang dan membangun selalu berjalan di satu alur yang sama. Kami mengawal arsitektur, 
                        interior, hingga pengerjaan lapangan, supaya ruang yang akhirnya Anda huni terasa seutuh rencana awal.
                    </p>

                    {/* <a className={styles.section_about__cta}>
                        <span>
                            Tentang Kami
                        </span>
                    </a> */}

                    <CTA_Link_Button
                        href=""
                        variant="type_2"
                        className={styles.section_about__cta}
                    >
                        Tentang Kami
                    </CTA_Link_Button>

                </div>

                <div className={styles.section_about__media}>
                    <img src="/identitas_pic/pic_1.png" className={styles.section_about__image} />
                </div>

            </div>

        </section>
    )
}