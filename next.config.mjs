/** @type {import('next').NextConfig} */

const nextConfig = {
    allowedDevOrigins: ['192.168.*.*'],
    experimental: {
        serverActions: {
            bodySizeLimit: "3mb"
        }
    }
};

export default nextConfig;