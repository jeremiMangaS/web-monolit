import Section_Hero, {hero_slide_list} from "@/app/_sections/halaman_beranda/section_hero";

export default function beranda() {
  return (
    <section>
      <Section_Hero 
        hero_slides={hero_slide_list}
      />
    </section>
  );
}