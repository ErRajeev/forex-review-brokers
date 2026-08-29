import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "picsum.photos",
      "images.unsplash.com",
      "images.pexels.com",
      "consumersiteimages.trustpilot.net",
    ], // Add your allowed external image domains here
  },
};

export default nextConfig;
