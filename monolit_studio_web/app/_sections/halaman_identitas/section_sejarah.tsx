"use client"

/*
 * keperluan import
*/
import styles from "@/design/halaman_tentang.module.css"
import global_style from "@/design/global.module.css"
// bawaan next/react
import { useState } from "react";

const long_text = [
    `
    Kami melihat pola yang terus berulang saat membangun rumah maupun villa: konsep yang sudah dirancang matang di atas kertas sering kali kehilangan ketegasannya begitu masuk ke tahap konstruksi. Perubahan kecil tanpa koordinasi, kompromi material yang tergesa-gesa, hingga beda tafsir antara arsitek dan pelaksana lapangan membuat hasil akhir terasa jauh dari rencana semula.
    Berangkat dari kegelisahan itu, kami memilih langkah sederhana: menyatukan kembali proses merancang dan membangun di bawah satu kendali. Di studio kami di Jakarta Selatan, setiap proyek dikawal langsung oleh tim yang sama—agar keputusan struktur, proporsi ruang, dan kejelasan anggaran tetap selaras hingga hari serah terima.
    `, 
    `
    Tujuan kami tidak pernah sebatas menghasilkan bangunan yang tampak menarik saat baru selesai difoto. Bagi kami, keberhasilan sebuah proyek justru diukur beberapa tahun setelahnya: ketika ruang terasa nyaman dijalani setiap hari, aliran udara dan cahaya tropis bekerja tanpa dipaksakan, serta biaya perawatan tetap masuk akal dalam jangka panjang.
    Karena itu, kami membatasi jumlah proyek yang ditangani setiap tahunnya. Pendekatan ini memberi ruang untuk benar-benar memahami kebutuhan pemilik, karakter lahan, dan batasan anggaran sebelum satu garis pun digambar. Kami ingin setiap klien melewati proses membangun dengan tenang, terbuka sejak awal tanpa kejutan teknis maupun biaya di tengah pengerjaan.
    `,
    `
    Dalam arsitektur, monolit merujuk pada struktur padat yang berdiri dari satu massa utuh—tegas dalam proporsi, tidak terpecah, dan dirancang untuk bertahan melampaui musim. Nama ini tidak kami pilih demi terdengar besar atau kaku, melainkan karena kesederhanaannya mencerminkan sikap yang kami bawa saat menghadapi setiap lahan maupun bangunan lama.
    Bagi kami, keutuhan itu juga berarti menghilangkan sekat antara disiplin kerja. Arsitektur, interior, pemilihan material, hingga pelaksanaan lapangan tidak dipandang sebagai potongan terpisah yang saling melempar tanggung jawab. Semuanya dirangkai dalam satu alur kerja yang saling menguatkan, agar ruang yang berdiri tetap setia pada gagasan awalnya.
    `
]


const total_tab = 3;

export default function Section_Sejarah() {

    const [active_index, set_index] = useState<number>(0)

    return (
        <section className={global_style.all_section__viewport}>
            <div className={global_style.all_section__container}>
                <header className={styles.section_origin__header}>
                    <div className={global_style.all_section__headline}>
                        <p className={global_style.all_section__headline_text}>
                            ASAL USUL
                        </p>
                        <span
                            className={global_style.all_section__accent_line}
                            aria-hidden="true"
                        />
                    </div>

                    <h2 className={styles.section_origin__title}>
                        Kisah dibalik kami
                    </h2>
                </header>

                <div
                    className={styles.section_origin__tabs}
                    role="tablist"
                    aria-label="Bab asal usul studio"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={active_index === 0}
                        onClick={() => set_index(0)}
                        className={`${styles.section_origin__tab} ${
                            active_index === 0 ? styles.section_origin__tab__active : ""
                        }`}
                    >
                        Awal mula
                    </button>

                    <button
                        type="button"
                        role="tab"
                        aria-selected={active_index === 1}
                        onClick={() => set_index(1)}
                        className={`${styles.section_origin__tab} ${
                            active_index === 1 ? styles.section_origin__tab__active : ""
                        }`}
                    >
                        Tujuan
                    </button>

                    <button
                        type="button"
                        role="tab"
                        aria-selected={active_index === 2}
                        onClick={() => set_index(2)}
                        className={`${styles.section_origin__tab} ${
                            active_index === 2 ? styles.section_origin__tab__active : ""
                        }`}
                    >
                        Makna nama
                    </button>
                </div>

                <div role="tabpanel" className={styles.section_origin__panel}>
                    <div className={styles.section_origin__media}>
                        {active_index === 0 && (
                            <img
                                src="/tentang/asal_1.png"
                                alt="Awal mula studio"
                                className={styles.section_origin__image}
                            />
                        )}
                        {active_index === 1 && (
                            <img
                                src="/tentang/asal_2.png"
                                alt="Tujuan studio"
                                className={styles.section_origin__image}
                            />
                        )}
                        {active_index === 2 && (
                            <img
                                src="/tentang/asal_3.png"
                                alt="Makna nama studio"
                                className={styles.section_origin__image}
                            />
                        )}
                    </div>

                    <div className={styles.section_origin__summary_col}>
                        <span
                            className={styles.section_origin__kicker_rule}
                            aria-hidden="true"
                        />

                        {active_index === 0 && (
                            <h3 className={styles.section_origin__heading}>
                                Awal mula MONOLIT
                            </h3>
                        )}
                        {active_index === 1 && (
                            <h3 className={styles.section_origin__heading}>
                                Tujuan kami
                            </h3>
                        )}
                        {active_index === 2 && (
                            <h3 className={styles.section_origin__heading}>
                                Makna nama
                            </h3>
                        )}
                    </div>

                    <div className={styles.section_origin__story_body}>
                        {active_index === 0 && (
                            <p className={styles.section_origin__paragraph}>
                                {long_text[0]}
                            </p>
                        )}
                        {active_index === 1 && (
                            <p className={styles.section_origin__paragraph}>
                                {long_text[1]}
                            </p>
                        )}
                        {active_index === 2 && (
                            <p className={styles.section_origin__paragraph}>
                                {long_text[2]}
                            </p>
                        )}
                    </div>
                </div>

            </div>
        </section>
    )
}