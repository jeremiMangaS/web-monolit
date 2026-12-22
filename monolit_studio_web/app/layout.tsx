import React from "react";
import "@/design/globals.css";

export default function dashboard_layout(
  { children, } : { children : React.ReactNode} ) {
    return (
      <html lang="en">
        <body>
          <main>{children}</main>
        </body>
      </html>
    )
  }