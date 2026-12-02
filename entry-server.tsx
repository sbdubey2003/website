import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from './App';
import { PRERENDER_ROUTES, resolveRouteMeta, RouteMeta } from './seo/routes';

export { PRERENDER_ROUTES };

export function render(url: string): { appHtml: string; meta: RouteMeta } {
  const meta = resolveRouteMeta(url);
  const appHtml = ReactDOMServer.renderToString(
    <React.StrictMode>
      <App initialPath={url} />
    </React.StrictMode>
  );
  return { appHtml, meta };
}
