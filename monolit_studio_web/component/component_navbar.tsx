"use client"

/*
 * kebutuhan import
*/
import styles from "@/design/component_navbar.module.css";
import { CTA_Link_Button } from "./component_button";
// bawaan next
import Link from "next/link";
import { usePathname } from "next/navigation";

const navbar_items = [
    { id: "beranda", label: "Beranda", href: "/" },
    { id: "tentang", label: "Tentang", href: "/tentang-kami" },
    { id: "proyek", label: "Proyek", href: "/proyek-kami" },
    { id: "layanan", label: "Layanan", href: "/layanan-kami" },
    { id: "proses", label: "Proses", href: "/proses-kami" },
];

export default function Component_Navbar(){

    const path_name = usePathname();

    return (
        <header className={styles.component_navbar__header}>
            <section className={styles.component_navbar__viewport}>
                
                <Link href="/" className={styles.component_navbar__brand}>
                    
                    <h2 className={styles.component_navbar__logo_title}>
                        MONOLIT
                    </h2>
                    
                    <span className={styles.component_navbar__divider} />
                    
                    <p className={styles.component_navbar__tagline}>
                        Arsitektur & Rancang Bangun
                    </p>

                </Link>
                
                <nav className={styles.component_navbar__nav}>
                    <ul className={styles.component_navbar__menu_list}>
                        {
                            navbar_items.map((value) => {
                                
                                /*
                                 * memastikan url yang sedang dibuka yang dirender aktif
                                 * pengecekan pertama 
                                 *  value.href === "/"
                                 * dilakukan untuk memisahkan halaman beranda dari yang lain, karena halaman beranda
                                 * menggunakan path '/' tunggal, jadi path beranda tidak selalu dianggap aktif 
                                */
                                const is_active = value.href === "/" ? 
                                    path_name === "/" : 
                                    path_name === value.href || path_name.startsWith(`${value.href}/`)

                                return (
                                    <li className={styles.component_navbar__menu_item} key={value.id} >
                                        {/* jika halaman aktif maka nyalakan efek, jika tidak abaikan saja */}
                                        <Link
                                            className={`
                                                ${styles.component_navbar__menu_link} 
                                                ${
                                                    is_active ? 
                                                        styles.component_navbar__menu_link_active 
                                                        : ""
                                                }
                                            `}
                                            href={value.href}
                                        >
                                            {value.label}
                                        </Link>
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

                    <CTA_Link_Button
                        href="/kontak-kami"
                        variant="type_1"
                    >
                        Hubungi Kami
                    </CTA_Link_Button>
                </nav>
                
            </section>
        </header>
    );
}