/*
 * kebutuhan import 
*/
import Section_Hero from "../_sections/halaman_identitas/section_hero"
import Section_Fakta from "../_sections/halaman_identitas/section_fakta"
import Section_Sejarah from "../_sections/halaman_identitas/section_sejarah"
import Section_Prinsip from "../_sections/halaman_identitas/section_prinsip"


export default function halaman_about() {
    return ( 
        <section>
            <Section_Hero />
            <Section_Fakta />
            <Section_Sejarah />
            <Section_Prinsip />
        </section>
    )
}