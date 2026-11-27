/** sitemap.xml (prerendered): server/lib/seo-files.ts. */
import { sitemapXml } from '../lib/seo-files';

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8');
  return sitemapXml();
});
