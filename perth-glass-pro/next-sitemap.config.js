/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://aspectwindowcleaning.com.au',
  // app/robots.txt/route.ts serves it, so its review count can refresh daily.
  generateRobotsTxt: false,
  generateIndexSitemap: false,
  // Leave out <lastmod>: every build stamps the same time on every page, which tells search engines nothing.
  autoLastmod: false,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: [
    '/admin',
    '/auto-blogs',
    '/crm',
    '/tech',
    '/landing',
    '/residential',
    '/commercial',
    '/booking',
    '/gutter-cleaning',
    '/solar-cleaning',
    '/pressure-cleaning',
    // Not pages: the site icon and the two text files.
    '/icon.png',
    '/robots.txt',
    '/llms.txt'
  ],
  transform: async (config, path) => {
    // Custom priorities
    let priority = config.priority;
    if (path === '/') priority = 1.0;
    else if (path.startsWith('/services')) priority = 0.9;
    else if (path.startsWith('/locations')) priority = 0.8;
    else if (path.startsWith('/case-studies')) priority = 0.8;
    
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    }
  }
}
