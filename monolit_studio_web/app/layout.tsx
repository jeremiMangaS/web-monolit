/*
 * kebutuhan import
*/
import "@/design/globals.css";
import Component_Navbar from "@/component/component_navbar";
import Component_Footer from "@/component/component_footer";
// bawaan next
import React from "react";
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

export default function dashboard_layout(
  { children, } : { children : React.ReactNode} ) {
    return (
      <html lang="en">
        <body className={manrope.className} >
          <Component_Navbar />
          <main>{children}</main>
          <Component_Footer />
        </body>
      </html>
    )
  }