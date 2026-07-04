import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // three.js и @react-three/* поставляются как ESM — транспилируем для стабильной сборки
  transpilePackages: [
    "three",
    "@react-three/fiber",
    "@react-three/drei",
    "@react-three/xr",
    "@react-three/postprocessing",
  ],
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/api/advantshop-image" },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "s4.advantme.ru" },
      { protocol: "https", hostname: "**.on-advantshop.net" },
      { protocol: "https", hostname: "**.advantshop.net" },
    ],
  },
};

export default nextConfig;
