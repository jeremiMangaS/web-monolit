/*
 * kebutuhan import
*/ 
import styles from "@/design/halaman_beranda.module.css";
import { CTA_Link_Button } from "@/component/component_button";


export default function Section_CTA() {
    return (
        <section className={styles.section_cta__viewport}>
            
            <div className={styles.section_cta__media_wrap}>
            
                <img
                    className={styles.section_cta__image}
                    src="/other_pic/cta_background.png"
                />
            
            </div>

            <div className={styles.section_cta__container}>
                <div className={styles.section_cta__content}>
                    <h2 className={styles.section_cta__title}>
                        Sudah ada lahan atau masih sebatas gagasan awal?
                    </h2>
                    {/* <button className={styles.section_cta__btn} type="button">
                        Diskusikan Proyek
                    </button> */}
                    <CTA_Link_Button
                        href=""
                        variant="type_1"
                    >
                        Diskusikan Proyek
                    </CTA_Link_Button>
                </div>
            </div>

        </section>
    )
}