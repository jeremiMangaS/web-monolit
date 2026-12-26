"use client";

/*
 * kebutuhan import 
*/
import styles from "@/design/halaman_beranda.module.css";
import { CTA_Link_Button } from "@/component/component_button";
import global_style from "@/design/global.module.css"
// bawaan next/react
import { useState } from "react";


/*
 * list berisi objek layanan untuk ditampilkan
*/
const list_layanan = [
    {
        id: "arsitektur",
        title: "Arsitektur",
        desc: "Perancangan hunian yang merespons kebutuhan, karakter, dan kondisi lahan Anda. Setiap rancangan dikembangkan dengan mempertimbangkan fungsi, kenyamanan, dan estetika.",
        href: "#layanan-arsitektur",
        image: "/hero_pic/hero_1.png",
    },
    {
        id: "rancang-bangun",
        title: "Rancang Bangun",
        desc: "Pendampingan terpadu dari gambar kerja hingga pelaksanaan di lapangan agar kualitas material, detail, dan waktu pengerjaan tetap terjaga.",
        href: "#layanan-rancang-bangun",
        image: "/hero_pic/hero_2.png",
    },
    {
        id: "interior",
        title: "Interior",
        desc: "Penataan ruang dalam, pencahayaan, dan furnitur kustom yang menyatu dengan arsitektur bangunan serta kebiasaan harian penghuninya.",
        href: "#layanan-interior",
        image: "/hero_pic/hero_4.png",
    }
];

export default function Section_Layanan() {
    const [active_index, set_active_index] = useState(0);
    const active_layanan = list_layanan[active_index];

    return (
        <section className={styles.section_services__viewport}>
            <div className={styles.section_services__container}>
                <div className={styles.section_services__nav_column}>
                    <div className={global_style.all_section__headline}>
                        <p className={global_style.all_section__headline_text}>
                            LAYANAN KAMI
                        </p>
                        <span className={global_style.all_section__accent_line} aria-hidden="true" />
                    </div>

                    <ul className={styles.section_services__list} role="tablist">
                        
                        { /* ambil key dan value dari list untuk di olah ... */
                            list_layanan.map((list_value, list_index) => {
                                const isActive = list_index === active_index;
                                return (
                                    <li key={list_value.id} className={styles.section_services__item}>
                                        
                                        <button
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            onClick={() => set_active_index(list_index)}
                                            className={`
                                                ${styles.section_services__tab} 
                                                ${isActive ? styles.section_services__tab__active : ""}
                                            `}
                                        >
                                            {list_value.title}
                                        </button>
                                        
                                    </li>
                                );
                            })
                        }
                    </ul>
                </div>

                <div className={styles.section_services__panel} role="tabpanel">
                    <div className={styles.section_services__media}>
                        {active_layanan.image ? (
                            <img
                                src={active_layanan.image}
                                alt={active_layanan.title}
                                className={styles.section_services__image}
                            />
                        ) : null}
                    </div>

                    <div className={styles.section_services__detail}>
                        
                        <h2 className={styles.section_services__detail_title}>
                            {active_layanan.title}
                        </h2>
                        
                        <p className={styles.section_services__detail_desc}>
                            {active_layanan.desc}
                        </p>
                        {/* <a href={active_layanan.href} className={styles.section_services__cta}>
                            <span>Jelajahi layanan</span>
                            <span aria-hidden="true">↗</span>
                        </a> */}

                        <CTA_Link_Button
                            href={active_layanan.href}
                            className={styles.section_services__cta}
                            variant="type_2"
                            // icon={<Component_Long_Arrow />}
                        >
                            Jelajahi Layanan
                        </CTA_Link_Button>

                    </div>
                </div>
            </div>
        </section>
    );
}