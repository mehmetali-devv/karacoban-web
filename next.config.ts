import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Geliştirme ortamında (ngrok, local IP vb.) "allowedDevOrigins" uyarısı almamak için
  // izin verilen origin'leri (domain/IP) buradan yapılandırabilirsiniz.
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    ".ngrok-free.app",
    ".ngrok.io",
    ".loca.lt",
  ],
};

export default nextConfig;
