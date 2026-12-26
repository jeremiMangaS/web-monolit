"use client"

/*
 * kebutuhan import
*/
import styles from "@/design/halaman_beranda.module.css";
import { Component_Circle_Arrow } from "@/component/component_arrow";
import global_style from "@/design/global.module.css"
// bawaan next
import { useState } from "react";

type story = {
    id: string;
    author: string;
    project: string;
    quote: string;
    image: string;
};

const list_story : story[] = [
    {
        id: "rumah-taman-selaras",
        author: "Keluarga A. Rahman",
        project: "RUMAH TAMAN SELARAS",
        quote:
            "Prosesnya terstruktur, komunikasinya sangat baik, dan hasilnya melebihi ekspektasi.",
        image: "/hero_pic/hero_1.png",
    },
    {
        id: "villa-bukit-teduh",
        author: "Rina & Dimas",
        project: "VILLA BUKIT TEDUH",
        quote:
            "Setiap detail cahaya dan sirkulasi udara dipikirkan matang sejak sketsa awal.",
        image: "/hero_pic/hero_2.png",
    },
    {
        id: "studio-kayu-utara",
        author: "Hendra Wijaya",
        project: "STUDIO KAYU UTARA",
        quote:
            "Timnya responsif saat revisi dan mampu menjaga karakter ruang tetap hangat.",
        image: "/hero_pic/hero_3.png",
    },
];


export default function Section_Cerita_Klien() {

    const [active_index, set_index] = useState<number>(0);
    const total_story = list_story.length;
    const active_story = list_story[active_index];

    /*
     * navigasi story selanjutnya
    */
    const handle_prev_story = () => {
        if (total_story === 0) return;
        set_index((prev_index) => (prev_index === 0 ? total_story - 1 : prev_index - 1));
    };

    /*
     * navigasi story sebelumnya
    */
    const handle_next_story = () => {
        if (total_story === 0) return;
        set_index((prev_index) => (prev_index === total_story - 1 ? 0 : prev_index + 1));
    };

    if (!active_story) return null;

    return (
        <section className={global_style.all_section__viewport_centered}>
            <div className={global_style.all_section__container}>
                
                <div className={global_style.all_section__headline}>
                    <p className={global_style.all_section__headline_text}>
                        Cerita Klien
                    </p>
                    <span className={global_style.all_section__accent_line} aria-hidden="true" />
                </div>

                <div className={global_style.all_section__split_grid }>
                    
                    <div className={global_style.all_section__media_landscape }>
                        {
                            active_story.image ? (
                                <img
                                    src={active_story.image}
                                    alt={active_story.project}
                                    className={styles.section_story__image}
                                />
                            ) : null
                        }
                    </div>
                    
                    <div className={styles.section_story__panel}>
                        
                        <blockquote className={styles.section_story__quote}>"Lorem ipsum"
                        </blockquote>

                        <span className={styles.section_story__divider} aria-hidden="true" />

                        <div className={global_style.all_section__meta_group }>
                            <p className={styles.section_story__author}>Lorem ipsum</p>
                            <p className={styles.section_story__project}>Lorem ipsum</p>
                        </div>

                        <div className={styles.section_story__controls}>

                            {/* tombol sebelumnya */}
                            <Component_Circle_Arrow 
                                type="button" 
                                onClick={handle_prev_story} 
                                style={{transform : "rotate(180deg)"}}
                                className={styles.section_story__arrow_btn} 
                            />

                            {/* dots */}
                            <div className={styles.section_story__dots} role="tablist">
                                {
                                    list_story.map((value, index) => {
                                        const is_active = index === active_index;
                                        return (
                                            <button 
                                                key={value.id}
                                                type="button"
                                                role="tab"
                                                onClick={() => set_index(index)}
                                                className={`
                                                    ${styles.section_story__dot}
                                                    ${is_active ? styles.section_story__dot__active : ""}
                                                `}
                                            />
                                        )
                                    })  
                                }
                            </div>

                            {/* tombol selanjutnya */}
                            <Component_Circle_Arrow 
                                type="button"
                                onClick={handle_next_story}
                                className={styles.section_story__arrow_btn}
                            />

                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}

