import React from "react";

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