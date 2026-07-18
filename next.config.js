/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // If you deploy to https://<username>.github.io/<repo>/ (a project page,
  // not a *.github.io user/organization page), uncomment the two lines
  // below and replace "adeelgfx-portfolio" with your actual repo name.
  // basePath: "/adeelgfx-portfolio",
  // assetPrefix: "/adeelgfx-portfolio/",
};

module.exports = nextConfig;
