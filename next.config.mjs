/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/resume", destination: "/Rishikesh_Akkalwar_Resume.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
