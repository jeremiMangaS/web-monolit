"use client"

/*
 * kebutuhan import
*/
import styles from "@/design/component_navbar.module.css";
import { CTA_Link_Button } from "./component_button";
// bawaan next
import Link from "next/link";
import { useState } from "react";

const navbar_items = [
    { id: "beranda", label: "Beranda", href: "" },
    { id: "tentang", label: "Tentang", href: "" },
    { id: "proyek", label: "Proyek", href: "" },
    { id: "layanan", label: "Layanan", href: "" },
    { id: "proses", label: "Proses", href: "" },
];

export default function Component_Navbar(){
    
    const [active_index, set_index] = useState<string>("beranda")
    // mengaktifkan halaman yang di pilih pengguna
    const handle_nav_id = (id : string) => {
        set_index(id);
    }

    return (
        <header className={styles.component_navbar__header}>
            <section className={styles.component_navbar__viewport}>
                
                <a className={styles.component_navbar__brand}>
                    <h2 className={styles.component_navbar__logo_title}>
                        MONOLIT
                    </h2>
                    <span className={styles.component_navbar__divider} />
                    <p className={styles.component_navbar__tagline}>
                        Arsitektur & Rancang Bangun
                    </p>
                </a>
                
                <nav className={styles.component_navbar__nav}>
                    <ul className={styles.component_navbar__menu_list}>
                        {
                            navbar_items.map((value) => {
                                
                                const is_active = active_index === value.id;

                                return (
                                    <li className={styles.component_navbar__menu_item} key={value.id} >
                                        {/* jika halaman aktif maka nyalakan efek, jika tidak abaikan saja */}
                                        <a 
                                            className={`
                                                ${styles.component_navbar__menu_link} 
                                                ${is_active ? styles.component_navbar__menu_link_active : ""}
                                            `}
                                            onClick={() => handle_nav_id(value.id)}
                                        >
                                                {value.label}
                                        </a>
                                    </li>
                                );
                            })
                        }
                    </ul>
                    
                    {/* <a 
                        className={styles.component_navbar__cta_button}
                        onClick={() => handle_nav_id("kontak")}
                    >
                        Hubungi Kami
                    </a> */}

                    <CTA_Link_Button>
                        Hubungi Kami
                    </CTA_Link_Button>
                </nav>
                
            </section>
        </header>
    );
}