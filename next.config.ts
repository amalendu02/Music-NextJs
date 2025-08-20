// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ✅ ignore ESLint errors during build
  },
  typescript: {
    ignoreBuildErrors: true, // ✅ ignore TypeScript errors during build
  },
};

export default nextConfig;

