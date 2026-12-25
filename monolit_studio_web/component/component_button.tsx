/*
 * kebutuhan import
*/
import styles from "@/design/component_button.module.css"
// bawaan next/react
import React from "react"


/* 
 * untuk kunci tipe parameter 
 * menggunaakan ComponentPropsWithRef<"a"> untuk mendapatkan atribut a yang lain
 * agar bisa di overwrite nantinya dari parameter
*/
type cta_link_button_param = React.ComponentPropsWithRef<"a"> & {
    href? : string, // dapat di fungsikan dari onClick()
    children : React.ReactNode, 
    size? : string,
    className? : string,
    on_click? : React.MouseEventHandler<HTMLAnchorElement>,
};

export function CTA_Link_Button(
    {
        href, 
        children, 
        size = "cta_button_link__md",
        className ="", 
        on_click, 
        ...rest_props} : cta_link_button_param // sisa properti lain
) {
    
    /*
     * validasi hasil dengan .filter(Boolean) untuk mendapatkan hasil yang
     * true untuk disimpan, lalu di gabungkan dengan spasi, sehingga menghasilkan
     * syntax module css dengan baik
    */
    const merge_class = [
        styles.cta_button_link,
        styles[size] ?? styles.cta_button_link__md,
        className
    ].filter(Boolean).join(" ");


    return(
        <a
            href={href}
            className={merge_class}
            onClick={on_click}
            target="_self"
            {... rest_props}
        >
            {children}
        </a>
    )
}