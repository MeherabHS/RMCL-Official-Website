/** @type {import('next').NextConfig} */
const imageSizes = require('./lib/image-widths.json')

/**
 * Fully static site: `next build` writes plain HTML, CSS, JS and images to out/, which nginx serves directly.
 * No Node process, database or admin panel runs in production. Redirects and security headers live in
 * nginx (deploy/nginx-rmcl.conf); the contact form posts to a serverless function (deploy/contact-function).
 */
const nextConfig = {
  output: 'export',

  // Explicitly set the output file tracing root to avoid workspace root detection issues
  // when there are multiple package-lock.json files on the machine.
  outputFileTracingRoot: require('path').join(__dirname),

  reactStrictMode: true,

  // No image server: next/image points at WebP copies made before the build (scripts/build-images.mjs)
  images: {
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    ...imageSizes,
  },
}

module.exports = nextConfig
