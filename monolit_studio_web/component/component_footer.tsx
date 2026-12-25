"use client"

/*
 * kebutuhan import
*/
import styles from "@/design/component_footer.module.css";




export default function Component_Footer() {

    const alamat_gmaps : string = "https://maps.app.goo.gl/a3Reu4eewnyrFdFH8";

    return (
        <footer className={styles.component_footer__viewport}>

            <div className={styles.component_footer__container}>
            
                <div className={styles.component_footer__top_grid}>
            
                    <div className={styles.component_footer__brand_block}>
            
                        <div className={styles.component_footer__logo_row}>
                            <span className={styles.component_footer__logo_mark} aria-hidden="true">
                                M
                            </span>
                            <h2 className={styles.component_footer__brand_name}>
                                MONOLIT
                            </h2>
                        </div>
            
                        <p className={styles.component_footer__brand_desc}>
                            Kokoh dalam struktur, hangat untuk ditinggali. Studio arsitektur &amp; rancang bangun.
                        </p>
            
                    </div>

                    <div className={styles.component_footer__column}>
                        <h3 className={styles.component_footer__column_title}>STUDIO</h3>
                        <p className={styles.component_footer__column_text}>
                            Jl. Damar Tengah No. 14B, Cipete Selatan, Cilandak
                            <br />
                            Jakarta Selatan 12410
                        </p>
                        <a
                            href={alamat_gmaps}
                            target="_blank"
                            className={`${styles.component_footer__link_item} ${styles.component_footer__link_accent}`}
                        >
                            Lihat lokasi
                            <span className={styles.component_footer__arrow} aria-hidden="true">
                                ↗
                            </span>
                        </a>
                    </div>

                    <div className={styles.component_footer__column}>
                        <h3 className={styles.component_footer__column_title}>JAM OPERASIONAL</h3>
                        <p className={styles.component_footer__column_text}>
                            Senin–Jumat
                            <br />
                            09.00–17.00 WIB
                        </p>
                    </div>

                    <div className={styles.component_footer__column}>
                        <h3 className={styles.component_footer__column_title}>TERHUBUNG</h3>
                        <ul className={styles.component_footer__link_list}>
                            <li>
                                <a
                                    href="#"
                                    className={styles.component_footer__link_item}
                                >
                                    WhatsApp
                                    <span className={styles.component_footer__arrow} aria-hidden="true">
                                        ↗
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className={styles.component_footer__link_item}
                                >
                                    Instagram
                                    <span className={styles.component_footer__arrow} aria-hidden="true">
                                        ↗
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className={styles.component_footer__link_item}
                                >
                                    Email
                                    <span className={styles.component_footer__arrow} aria-hidden="true">
                                        ↗
                                    </span>
                                </a>
                            </li>
                        </ul>
                    
                    </div>

                </div>

                <div className={styles.component_footer__bottom_bar}>
                    <p className={styles.component_footer__copyright}>
                        © 2026 MONOLIT. Seluruh hak cipta dilindungi.
                    </p>
                </div>
          
            </div>
        </footer>
    );
}