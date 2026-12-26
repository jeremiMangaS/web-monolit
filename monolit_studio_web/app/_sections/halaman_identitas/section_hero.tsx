/*
 * keperluan import
*/
import styles from "@/design/halaman_tentang.module.css"
import global_style from "@/design/global.module.css"

export default function Section_Hero() {
    return (
        <section className={styles.section_hero__viewport}>
            <img 
                src="/tentang/pic_1.png"
                className={global_style.all_section__image}
            />
        </section>
    )
}