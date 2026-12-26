/*
 * kebutuhan import
*/
import styles from "@/design/halaman_beranda.module.css";
import global_style from "@/design/global.module.css"
import { CTA_Link_Button } from "@/component/component_button";



export default function Section_Karya() {
    return (
        <section className={styles.section_work__viewport}>
            
            <div className={global_style.all_section__container}>
                
                <div className={styles.section_work__header}>
                    
                    <div className={global_style.all_section__headline}>
                        <p className={global_style.all_section__headline_text}>
                            KARYA KAMI
                        </p>
                        <span className={global_style.all_section__accent_line} aria-hidden="true" ></span>
                    </div>

                    <div className={styles.section_work__header_row}>
                        <h2 className={styles.section_work__title}>
                            Beberapa ruang yang telah kami rancang dan bangun
                        </h2>

                        {/* <a className={styles.section_work__cta}>
                            Lihat Semua Karya Kami
                        </a> */}

                        <CTA_Link_Button
                            href=""
                            variant="type_2"
                            className={styles.section_work__cta}
                        >
                            Lihat Semua Karya Kami
                        </CTA_Link_Button>

                    </div>

                </div>

                <div className={styles.section_work__grid}>
                    
                    <article className={`${styles.section_work__card} ${styles.section_work__card_featured}`}>
                        <div className={styles.section_work__media}>
                            <img src="/other_pic/karya_1.png" className={styles.section_work__image} />
                        </div>
                        <div className={global_style.all_section__meta_group }>
                            <h3 className={styles.section_work__card_title}>
                                Rumah Taman Kolam
                            </h3>
                            <p className={styles.section_work__card_desc}>
                                Hunian tropiis yang menyatu dengan alam
                            </p>
                            <p className={styles.section_work__card_tag}>
                                RUMAH TINGGAL — JAKARTA
                            </p>
                        </div>
                    </article>

                    <article className={styles.section_work__card}>
                        <div className={styles.section_work__media}>
                            <img src="/other_pic/karya_2.png" className={styles.section_work__image} />
                        </div>
                        <div className={global_style.all_section__meta_group }>
                            <h3 className={styles.section_work__card_title}>
                                Rumah Taman Kolam
                            </h3>
                            <p className={styles.section_work__card_desc}>
                                Hunian tropiis yang menyatu dengan alam
                            </p>
                            <p className={styles.section_work__card_tag}>
                                RUMAH TINGGAL — JAKARTA
                            </p>
                        </div>
                    </article>

                    <article className={styles.section_work__card}>
                        <div className={styles.section_work__media}>
                            <img src="/other_pic/karya_3.png" className={styles.section_work__image} />
                        </div>
                        <div className={global_style.all_section__meta_group  }>
                            <h3 className={styles.section_work__card_title}>
                                Rumah Taman Kolam
                            </h3>
                            <p className={styles.section_work__card_desc}>
                                Hunian tropiis yang menyatu dengan alam
                            </p>
                            <p className={styles.section_work__card_tag}>
                                RUMAH TINGGAL — JAKARTA
                            </p>
                        </div>
                    </article>

                </div>

            </div>

        </section>
    )
}