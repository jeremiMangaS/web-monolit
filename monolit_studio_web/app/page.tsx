/*
 * kebutuhan import
*/
import Section_Hero, {hero_slide_list} from "@/app/_sections/halaman_beranda/section_hero";
import Section_Identitas from "./_sections/halaman_beranda/section_identitas";
import Section_Karya from "./_sections/halaman_beranda/section_karya";
import Section_Layanan from "./_sections/halaman_beranda/section_layanan";
import Section_Alur_Kerja from "./_sections/halaman_beranda/section_alur_kerja";
import Section_Cerita_Klien from "./_sections/halaman_beranda/section_cerita_klien";
import Section_Mitra from "./_sections/halaman_beranda/section_mitra";
import Section_CTA from "./_sections/halaman_beranda/section_cta";


export default function beranda() {
  return (
    <section>
      <Section_Hero 
        hero_slides={hero_slide_list}
      />
      <Section_Identitas />
      <Section_Karya />
      <Section_Layanan />
      <Section_Alur_Kerja />
      <Section_Cerita_Klien />
      <Section_Mitra />
      <Section_CTA />
    </section>
  );
}