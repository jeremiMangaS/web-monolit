/*
 * kebutuhan import
*/ 
import styles from "@/design/halaman_beranda.module.css";

const list_partner = [
    { id: "arunika", name: "ARUNIKA", category: "MATERIAL", mark: "∧" },
    { id: "tiraloka", name: "TIRALOKA", category: "SANITASI", mark: "⌒" },
    { id: "lantara", name: "LANTARA", category: "INTERIOR", mark: "|||||" },
    { id: "bangunara", name: "BANGUNARA", category: "TEKNOLOGI BANGUNAN", mark: "⫽" },
];

export default function Section_Mitra() {
    return (
        <section className={styles.section_partners__viewport}>
            <div className={styles.section_partners__container}>
                <div className={styles.section_partners__header}>
                    <div className={styles.section_partners__header_left}>
                        <h2 className={styles.section_partners__title}>
                            Bersama mitra terpercaya
                        </h2>
                        <p className={styles.section_partners__subtitle}>
                            Kolaborasi untuk kualitas di setiap tahap pembangunan.
                        </p>
                    </div>

                    <a className={styles.section_partners__cta}>
                        <span>Lihat mitra kami</span>
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                <ul className={styles.section_partners__list}>
                    {list_partner.map((partner) => (
                        <li key={partner.id} className={styles.section_partners__item}>
                            <span className={styles.section_partners__mark} aria-hidden="true">
                                {partner.mark}
                            </span>
                            <p className={styles.section_partners__name}>{partner.name}</p>
                            <p className={styles.section_partners__category}>{partner.category}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}