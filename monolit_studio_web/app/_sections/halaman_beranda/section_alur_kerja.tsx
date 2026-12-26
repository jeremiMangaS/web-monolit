"use client";

/*
 * kebutuhan import
*/
import styles from "@/design/halaman_beranda.module.css";
import { CTA_Link_Button } from "@/component/component_button";
import global_style from "@/design/global.module.css"
// bawaan next/react
import { useState } from "react";

const PROSES = [
    {
        step: "01",
        label: "Konsultasi",
        title: "Memahami kebutuhan dan lahan Anda.",
        desc: "Kita mulai dari diskusi terbuka mengenai gaya hidup, anggaran, regulasi, serta karakter tapak sebelum garis pertama ditarik.",
        href: "#proses-konsultasi",
        image: "",
    },
    {
        step: "02",
        label: "Perancangan",
        title: "Menyusun rancangan bersama Anda.",
        desc: "Kami menerjemahkan kebutuhan Anda menjadi konsep ruang, material, dan bentuk bangunan. Rancangan dikembangkan bersama hingga siap memasuki tahap pembangunan.",
        href: "#proses-perancangan",
        image: "",
    },
    {
        step: "03",
        label: "Pembangunan",
        title: "Mengawal presisi di lapangan.",
        desc: "Pelaksanaan struktur, detail arsitektur, dan interior dipantau berkala agar hasil akhir tetap setia pada gambar kerja.",
        href: "#proses-pembangunan",
        image: "",
    },
    {
        step: "04",
        label: "Serah Terima",
        title: "Ruang siap dihuni dengan tenang.",
        desc: "Pemeriksaan akhir, dokumentasi teknis, dan serah terima kunci dilakukan menyeluruh sebelum hunian mulai menemani keseharian Anda.",
        href: "#proses-serah-terima",
        image: "",
    },
];

export default function Section_Alur_Kerja() {
    const [activeIndex, setActiveIndex] = useState(1); // default 02 Perancangan seperti referensi
    const current = PROSES[activeIndex];

    return (
        <section className={global_style.all_section__viewport_centered}>
            <div className={global_style.all_section__container}>
                <div className={styles.section_process__header}>
                    <div className={global_style.all_section__headline}>
                        <p className={global_style.all_section__headline_text}>
                            PROSES KAMI
                        </p>
                        <span className={global_style.all_section__accent_line} aria-hidden="true" />
                    </div>
                    
                    <h2 className={styles.section_process__title}>
                        Dari percakapan hingga hunian.
                    </h2>
                </div>

                <div className={styles.section_process__stepper} role="tablist" aria-label="Tahapan proses">
                    {PROSES.map((item, idx) => {
                        const isActive = idx === activeIndex;
                        const isDone = idx < activeIndex;
                        return (
                            <button
                                key={item.step}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveIndex(idx)}
                                className={`${styles.section_process__step_btn} ${
                                    isActive ? styles.section_process__step_btn__active : ""
                                } ${isDone ? styles.section_process__step_btn__done : ""}`}
                            >
                                <span className={styles.section_process__step_dot} aria-hidden="true" />
                                <span className={styles.section_process__step_num}>{item.step}</span>
                                <span className={styles.section_process__step_label}>{item.label}</span>
                            </button>
                        );
                    })}
                </div>

                <div className={global_style.all_section__split_grid } role="tabpanel">
                    <div className={global_style.all_section__media_landscape }>
                        {current.image ? (
                            <img
                                src={current.image}
                                alt={current.label}
                                className={styles.section_process__image}
                            />
                        ) : null}
                    </div>

                    <div className={styles.section_process__detail}>
                        <span className={styles.section_process__accent_line} aria-hidden="true" />
                        <h3 className={styles.section_process__detail_title}>{current.title}</h3>
                        <p className={styles.section_process__detail_desc}>{current.desc}</p>
                        
                        {/* <a href={current.href} className={styles.section_process__cta}>
                            <span>Pelajari proses kami</span>
                            <span aria-hidden="true">↗</span>
                        </a> */}

                        <CTA_Link_Button
                            href={current.href}
                            className={styles.section_process__cta}
                            variant="type_2"
                        >
                            Pelajari proses kami
                        </CTA_Link_Button>
                    </div>
                </div>
            </div>
        </section>
    );
}