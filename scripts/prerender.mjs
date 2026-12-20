import { issues } from './insights-release.mjs';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { build as viteBuild } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, 'dist-ssr');

const PROGRAM_SLUGS = ['svo-workplace', 'territory-management', 'corporate-mini-mba'];
const SERVICE_SLUGS = [
  'market-research',
  'strategy-facilitation',
  'employee-onboarding',
  'knowledge-management',
];
const ROUTES = [
  '/',
  '/practices',
  ...SERVICE_SLUGS.map((slug) => `/practices/${slug}`),
  '/experts',
  '/forum-programs',
  ...PROGRAM_SLUGS.map((slug) => `/forum-programs/${slug}`),
  '/insights',
  ...issues.map(issue => `/insights/${issue.slug}`),
  '/en',
  '/en/practices',
  ...SERVICE_SLUGS.map((slug) => `/en/practices/${slug}`),
  '/en/experts',
  '/en/forum-programs',
  ...PROGRAM_SLUGS.map((slug) => `/en/forum-programs/${slug}`),
  '/en/insights',
  ...issues.map(issue => `/en/insights/${issue.slug}`),
];

function outputFileForRoute(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, route.replace(/^\//, ''), 'index.html');
}

function injectHtml(template, rendered, route) {
  const { html, helmet } = rendered;
  const lang = route === '/en' || route.startsWith('/en/') ? 'en' : 'ru';

  let out = template.replace(/<html\b([^>]*)>/i, `<html lang="${lang}">`);

  const helmetTitle = helmet?.title?.toString?.() ?? '';
  if (helmetTitle) {
    out = out.replace(/<title>[^<]*<\/title>/i, helmetTitle);
  }

  const noindex =
    process.env.BUREAU_NOINDEX === '1'
      ? '<meta name="robots" content="noindex, nofollow"/>'
      : '';

  const headBits = [
    noindex,
    helmet?.meta?.toString?.() ?? '',
    helmet?.link?.toString?.() ?? '',
    helmet?.script?.toString?.() ?? '',
  ]
    .filter(Boolean)
    .join('\n    ');

  if (headBits) {
    out = out.replace('</head>', `    ${headBits}\n  </head>`);
  }

  if (out.includes('<!--app-html-->')) {
    out = out.replace('<!--app-html-->', html);
  } else {
    out = out.replace(
      /<div id="root"><\/div>/,
      `<div id="root">${html}</div>`,
    );
  }

  return out;
}

async function prerender() {
  const sitemap = await readFile(path.join(rootDir,'public/sitemap.xml'),'utf8');
  const valid = new Set(ROUTES.map(r => 'https://bureau.radarexec.ru' + (r==='/' ? '/' : r+'/')));
  const filtered = sitemap.replace(/<url>[\s\S]*?<\/url>/g, block =>
    valid.has(block.match(/<loc>(.*?)<\/loc>/)?.[1]) ? block : '');
  await writeFile(path.join(distDir,'sitemap.xml'), filtered);
  const shell = await readFile(path.join(distDir, 'index.html'), 'utf8');
  await writeFile(path.join(distDir, '404.html'), shell, 'utf8');

  console.log('Prerender: building SSR bundle…');
  await viteBuild({
    configFile: path.join(rootDir, 'vite.config.ts'),
    build: {
      ssr: path.join(rootDir, 'src/entry-server.tsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
      sourcemap: false,
      minify: false,
    },
    logLevel: 'warn',
  });

  const entryPath = path.join(ssrOutDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(entryPath).href);
  const basename = (process.env.VITE_BASE_URL || '/').replace(/\/$/, '');

  for (const route of ROUTES) {
    const location = basename ? `${basename}${route === '/' ? '' : route}` || '/' : route;
    const rendered = render(route, basename);
    const html = injectHtml(shell, rendered, route);
    const outFile = outputFileForRoute(route);
    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, html, 'utf8');
    const textGuess = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
    console.log(
      `Prerender: ${route} → ${path.relative(rootDir, outFile)} (${html.length} bytes, ~${textGuess} chars)`,
    );
  }

  if (process.env.BUREAU_NOINDEX === '1') {
    await writeFile(
      path.join(distDir, 'robots.txt'),
      'User-agent: *\nDisallow: /\n',
      'utf8',
    );
    await rm(path.join(distDir, 'CNAME'), { force: true });
    await writeFile(
      path.join(distDir, '_headers'),
      '/*\n  X-Robots-Tag: noindex, nofollow\n',
      'utf8',
    );
  }

  await rm(ssrOutDir, { recursive: true, force: true });
  console.log('Prerender: done (SSR).');
}

prerender().catch((error) => {
  console.error('Prerender failed:', error);
  process.exit(1);
});
