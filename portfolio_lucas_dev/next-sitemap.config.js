/** @type {import('next-sitemap').IConfig} */

const config = {
  siteUrl: 'https://lucas-fauchart.com',
  generateRobotsTxt: false, 
  sitemapSize: 7000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/secret', '/admin'],
};

export default config;
