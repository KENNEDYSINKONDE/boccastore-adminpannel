import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "http://192.168.0.10:3000", // LAN IP you are using
    "http://localhost:3000",    // Default for local dev
  ],
};

export default nextConfig;
