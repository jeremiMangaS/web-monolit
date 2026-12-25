/*
 * kebutuhan import
*/
import styles from "@/design/component_button.module.css"
import { Component_Long_Arrow } from "./component_arrow";
// bawaan next/react
import React from "react"
import Link from "next/link";

/*
 * menentukan variant tombol 
 * selama mekanisme masih sama dan perbedaan hanya di desain, maka akan lebih baik untuk 
 * menggunakan pendekatan variansi 
*/
type button_variant = "type_1" | "type_2";


/* 
 * untuk kunci tipe parameter 
 * menggunaakan ComponentPropsWithRef<"a"> untuk mendapatkan atribut a yang lain
 * agar bisa di overwrite nantinya dari parameter
*/
type cta_link_button_param = {
    href : string, // dapat di fungsikan dari onClick()
    children : React.ReactNode, 
    size? : string,
    className? : string,
    on_click? : React.MouseEventHandler<HTMLAnchorElement>,
    variant : button_variant
};

export function CTA_Link_Button(
    {
        href, 
        children, 
        size = "cta_button_link__md",
        className ="", 
        on_click, 
        variant,
        ...rest_props} : cta_link_button_param // sisa properti lain
) {
    
    /*
     * validasi hasil dengan .filter(Boolean) untuk mendapatkan hasil yang
     * true untuk disimpan, lalu di gabungkan dengan spasi, sehingga menghasilkan
     * syntax module css dengan baik
    */
    const merge_class = [
        styles.cta_button_link,
        styles[`cta_button_link__${variant}`], /* langsung sambungkan dengan css  variant yang di 
        set sebagai argumen */
        variant === "type_1" ? (styles[size] ?? styles.cta_button_link__md) : "",
        className
    ].filter(Boolean).join(" ");

    const is_type_2 = variant === "type_2"

    return(
        <Link
            href={href}
            className={merge_class}
            onClick={on_click}
            target="_self"
            {... rest_props as Omit<React.ComponentPropsWithRef<typeof Link>, "href">}
        >
            <span>
                {children}
            </span>

            {
                /*
                 * menggunakan logical AND, dimana jika kondisi (bagian kanan) bernilai true
                 * jalankan bagian sebelah kanan
                 * sedangkan jika false, langsung berhenti saja dan lanjut (tidak menjalankan
                 * bagian kanan)
                */
                <span className={styles.cta_button__icon}>
                    
                    {
                        is_type_2 && <Component_Long_Arrow />
                    }

                </span>
            }
        </Link>
    )
}