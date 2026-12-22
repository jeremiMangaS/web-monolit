import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // set teknik rendering web ke SSG
  output : "export",
  
  images : {
    unoptimized : true,
  },
};

export default nextConfig;
