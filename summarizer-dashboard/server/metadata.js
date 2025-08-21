import got from 'got';
import createMetascraper from 'metascraper';
import author from 'metascraper-author';
import date from 'metascraper-date';
import description from 'metascraper-description';
import image from 'metascraper-image';
import publisher from 'metascraper-publisher';
import title from 'metascraper-title';
import { extract } from '@extractus/article-extractor';

const metascraper = createMetascraper([author(), date(), description(), image(), publisher(), title()]);

export async function getPreview(url) {
  const html = await got(url, {
    timeout: { request: 15000 }
  }).text();

  const meta = await metascraper({ html, url }).catch(() => ({}));

  const article = await extract(url).catch(() => null);

  const result = {
    title: meta.title || article?.title || '',
    description: meta.description || '',
    image: meta.image || '',
    author: meta.author || '',
    publisher: meta.publisher || '',
    date: meta.date || article?.published || '',
    sourceUrl: url,
    plainText: article?.content?.replace(/\s+/g, ' ').trim() || ''
  };

  return result;
}
