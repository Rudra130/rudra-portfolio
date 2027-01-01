/** @type {import('next').NextConfig} */
const config = {
  devIndicators: false,
  poweredByHeader: false,
  async rewrites() {
    return ['/portfolio/:slug*', '/universe/:slug*', '/world/:slug*', '/2d', '/accessible'].map(
      source => ({ source, destination: '/classic' })
    )
  },
}
export default config
