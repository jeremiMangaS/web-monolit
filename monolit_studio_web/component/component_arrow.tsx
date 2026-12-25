/*
 * kebutuhan import
 * bawaan next atau react
*/
import { SVGProps } from "react";


/*
 *
 * setiap function komponen menerima props supaya dapat di tambah dengan 
 * desain dari yang memanggilnya
 * 
*/

export function Component_Long_Arrow(props : SVGProps<SVGSVGElement>) {
    return (
        <svg 
            width="64" 
            height="24" 
            viewBox="0 0 64 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            aria-hidden="true"
            {... props}
        >
            <path
                d="M2 12H58M47 3L59 12L47 21"
                stroke="currentColor"
                stroke-width="3.2"
                stroke-linecap="butt"
                stroke-linejoin="miter"
                stroke-miterlimit="10"
            />
        </svg>
    )
} 

export function Component_Circle_Arrow(props : SVGProps<SVGSVGElement>) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            aria-hidden="true"
            {... props}
        >
        
            <circle 
                cx="12" 
                cy="12" 
                r="9.5" 
                stroke="currentColor" 
                stroke-width="0.75" 
            />
        
            <path 
                d="M8 12H15.5M12.5 9L15.7 12L12.5 15" 
                stroke="currentColor" 
                stroke-width="0.75" 
                stroke-linecap="round" 
                stroke-linejoin="round" 
            />

        </svg>
    )
}