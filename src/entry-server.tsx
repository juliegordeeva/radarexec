import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { AppRoutes } from '@/app/AppRoutes';

export type RenderResult = {
  html: string;
  helmet: HelmetServerState;
};

/** SSR entry used by scripts/prerender.mjs — same tree as the browser App. */
export function render(url: string, basename = ''): RenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url} basename={basename || undefined}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>,
  );
  return { html, helmet: helmetContext.helmet! };
}
