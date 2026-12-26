/*
 * keperluan import
*/
import styles from "@/design/halaman_tentang.module.css"
import global_style from "@/design/global.module.css"



export default function Section_Fakta() {
    return (
        <section className={global_style.all_section__viewport}>
            <div className={global_style.all_section__container}>
                <header className={styles.section_overview__header}>
                    <div className={global_style.all_section__headline}>
                        <p className={global_style.all_section__headline_text}>
                            MENGENAL KAMI
                        </p>
                        <span
                            className={global_style.all_section__accent_line}
                            aria-hidden="true"
                        />
                    </div>

                    <h2 className={styles.section_overview__title}>
                        Bertumbuh bersama setiap proyek.
                    </h2>

                </header>

                <div className={styles.section_overview__body}>
                    <div className={styles.section_overview__highlight}>
                        <p className={styles.section_overview__highlight_label}>
                            Tahun berdiri
                        </p>
                        <p className={styles.section_overview__highlight_value}>
                            2013
                        </p>
                        <p className={styles.section_overview__highlight_desc}>
                            Titik awal perjalanan kami dalam merancang ruang yang bermakna.
                        </p>
                        <span
                            className={styles.section_overview__highlight_rule}
                            aria-hidden="true"
                        />
                    </div>

                    <div
                        className={styles.section_overview__divider}
                        aria-hidden="true"
                    />

                    <dl className={styles.section_overview__metrics}>
                        <div className={styles.section_overview__metric_row}>
                            <dt className={styles.section_overview__metric_label}>
                                Basis studio
                            </dt>
                            <dd className={styles.section_overview__metric_content}>
                                <p className={styles.section_overview__metric_value}>
                                    Bandung
                                </p>
                                <p className={styles.section_overview__metric_desc}>
                                    Tempat tim kami merancang dan mengelola proyek.
                                </p>
                            </dd>
                        </div>

                        <div className={styles.section_overview__metric_row}>
                            <dt className={styles.section_overview__metric_label}>
                                Kapasitas
                            </dt>
                            <dd className={styles.section_overview__metric_content}>
                                <p className={styles.section_overview__metric_value}>
                                    12 proyek per tahun
                                </p>
                                <p className={styles.section_overview__metric_desc}>
                                    Gambaran skala proyek yang dapat kami tangani.
                                </p>
                            </dd>
                        </div>

                        <div className={styles.section_overview__metric_row}>
                            <dt className={styles.section_overview__metric_label}>
                                Jangkauan
                            </dt>
                            <dd className={styles.section_overview__metric_content}>
                                <p className={styles.section_overview__metric_value}>
                                    8 wilayah
                                </p>
                                <p className={styles.section_overview__metric_desc}>
                                    Area pengerjaan yang dilayani oleh tim kami.
                                </p>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    )
}