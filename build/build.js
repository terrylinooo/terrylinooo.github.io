// Write the homepage in all languages: node build/build.js
const fs = require('fs');
const path = require('path');

const site = 'https://terrylinooo.github.io/';
const out = path.join(__dirname, '..');
const template = fs.readFileSync(path.join(__dirname, 'home.html'), 'utf8');
const texts = JSON.parse(fs.readFileSync(path.join(__dirname, 'texts.json'), 'utf8'));
const names = {
  en: 'English',
  'zh-tw': '繁體中文',
  'zh-cn': '简体中文',
  ja: '日本語',
  ko: '한국어',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
  it: 'Italiano',
  ru: 'Русский',
  tr: 'Türkçe',
  ar: 'العربية',
  vi: 'Tiếng Việt',
  id: 'Bahasa Indonesia',
};
const codes = Object.keys(names);
const tag = (code) => ({ 'zh-tw': 'zh-Hant-TW', 'zh-cn': 'zh-Hans-CN' })[code] || code;
const folder = (code) => (code === 'en' ? '' : `${code}/`);
const escape = (text) => text.replace(/&/g, '&amp;');

codes.forEach((code) => {
  const { layers, ...text } = texts[code];
  const root = code === 'en' ? '' : '../';
  const links = codes
    .map((one) => {
      const current = one === code ? ' aria-current="true"' : '';
      return `<a href="${root}${folder(one) || (root ? '' : './')}" lang="${tag(one)}" hreflang="${tag(one)}"${current}>${names[one]}</a>`;
    })
    .join('');
  const values = {
    ...text,
    lang: code,
    tag: tag(code),
    dir: code === 'ar' ? 'rtl' : 'ltr',
    root,
    folder: folder(code),
    url: site + folder(code),
    // PCDIY has only these languages.
    pcdiy: ['en', 'zh-tw', 'ja', 'ko'].includes(code) ? `/${code}` : '',
    alternates: [...codes.map((one) => [tag(one), one]), ['x-default', 'en']]
      .map(([name, one]) => `<link rel="alternate" hreflang="${name}" href="${site}${folder(one)}">`)
      .join('\n  '),
    languages: `<details class="languages"><summary aria-label="${text.language}: ${names[code]}">${names[code]}</summary><div>${links}</div></details>`,
    // The last layer is at the bottom.
    layers: [...layers]
      .reverse()
      .map((name, i) => `<i class="plane" style="--i:${i}"><b>${escape(name)}</b></i>`)
      .join(''),
  };
  const page = template.replace(/\{\{(\w+)\}\}/g, (_, name) => {
    if (typeof values[name] !== 'string') {
      throw new Error(`The text "${name}" is missing for ${code}.`);
    }
    return values[name];
  });
  fs.mkdirSync(path.join(out, folder(code)), { recursive: true });
  fs.writeFileSync(path.join(out, folder(code), 'index.html'), page);
});

fs.writeFileSync(
  path.join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${codes.map((code) => `  <url><loc>${site}${folder(code)}</loc></url>`).join('\n')}
</urlset>
`,
);
