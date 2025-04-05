import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    eslint: {
        ignoreDuringBuilds: true
    },
    devIndicators: {
        appIsrStatus: false
    },
    typescript: {
        ignoreBuildErrors: true
    },
    publicRuntimeConfig: {
        debug: process.env.NODE_ENV !== "production"
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "localhost:3000"
            }
        ]
    }
};

export default nextConfig;
