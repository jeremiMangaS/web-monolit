"use client"

/*
 * kebutuhan import
*/
import styles from "@/design/halaman_beranda.module.css";
// bawaan next
import { useEffect, useState } from "react";
import { Manrope } from "next/font/google";

/*
 * untuk font : manrope
*/
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

/*
 * informasi untuk setiap slide, berupa alamat gambar dan alternative nya 
*/
type hero_slide = {
    img_src : string;
    img_alt : string;
}

/*
 * menampung daftar gambar dan informasinya serta interval waktu untuk setiap slide
*/
type hero_slider = {
    hero_slides : hero_slide[];
    interval_slide? : number;
}


/*
 * mengatur pergantian slide sebagai index
*/
function get_next(current_index : number, total_index : number) : {next_index : number; snap: boolean} {
    if (total_index <= 1) return {next_index : 0, snap : false}
    if (current_index >= total_index) return {next_index : 0, snap : true} // kembali ke index 0
    return {next_index : current_index + 1, snap : false}
}

export const hero_slide_list = [
    { img_src: "/hero_1.png", img_alt: "Hunian modern dengan pencahayaan hangat" },
    { img_src: "/hero_2.png", img_alt: "Ruang tamu minimalis berbahan kayu" },
    { img_src: "/hero_3.png", img_alt: "Fasad rumah tropis kontemporer" },
    { img_src: "/hero_4.png", img_alt: "Fasad rumah tropis kontemporer" },
];

/*
 * export default
*/
export default function Section_Hero({hero_slides, interval_slide = 1500} : hero_slider) {

    const track_slides : hero_slide[] = hero_slides.length > 1 ?  [...hero_slides, hero_slides[0]] : hero_slides;
    const [track_index, set_track_index] = useState<number>(0);
    const [is_snap, set_snap] = useState<boolean>(false)

    useEffect(()=>{
        // jika ggambar tidak ada maka return
        if (hero_slides.length <= 1) return;

        const timer = window.setInterval(()=>{
            
            set_track_index((prev_index)=>{
                const {next_index, snap /*0, true*/} = get_next(prev_index, hero_slides.length);
                
                // jalankan ini ketika sudah di ujung index/slide terakhir
                if (snap) {
                    set_snap(true);
                    requestAnimationFrame(()=>{
                        set_snap(false)
                    });
                    return 0; // kembalu ke idex/slide awal tanpa transisi
                }

                return next_index;
            });
        
        }, interval_slide)

        return ()=> window.clearInterval(timer);
    }, [hero_slides.length, interval_slide]);

    // jika is_snap true maka non-aktifkan transisi, jika false maka gunakan transisi
    const track_class_name = is_snap ? `${styles.section_hero__track} ${styles["section_hero__track__snap"]}` : styles.section_hero__track;

    return (
        <section className={styles.section_hero__viewport}>
            <div className={styles.section_hero__bg_pic_filter}>
                <div
                    className={track_class_name} /*mengatur transisi*/
                    style={{ transform: `translateX(-${track_index * 100}%)` }} /*untuk menggeser slide, berurut*/
                >
                    {track_slides.map((slide, idx) => (
                        <div /*key={`${slide.img_src}-${idx}`}*/ key = {`${idx}`} className={styles.section_hero__slide}>
                            <img
                                src={slide.img_src}
                                alt={slide.img_alt}
                                className={styles.section_hero__image}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.section_hero__content}>
                <h1 className={`${styles.section_hero__title} ${manrope.className}`}>
                    KOKOH DI STRUKTUR <br /> HANGAT DITINGGALI
                </h1>
                <p className={`${styles.section_hero__desc} ${manrope.className}`}>
                    Studio arsitektur & rancang bangun, dari konsep hingga serah terima
                </p>
            </div>
        </section>
    );
}