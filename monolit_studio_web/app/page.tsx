/*
 * kebutuhan import
*/
import Section_Hero, {hero_slide_list} from "@/app/_sections/halaman_beranda/section_hero";
import Section_Identitas from "./_sections/halaman_beranda/section_identitas";
import Section_Karya from "./_sections/halaman_beranda/section_karya";
import Section_Layanan from "./_sections/halaman_beranda/section_layanan";
import Section_Alur_Kerja from "./_sections/halaman_beranda/section_alur_kerja";
import Section_Cerita_Klien from "./_sections/halaman_beranda/section_cerita";
// bawaan next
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

export default function beranda() {
  return (
    <section className={manrope.className}>
      <Section_Hero 
        hero_slides={hero_slide_list}
      />
      <Section_Identitas />
      <Section_Karya />
      <Section_Layanan />
      <Section_Alur_Kerja />
      <Section_Cerita_Klien />
    </section>
  );
}