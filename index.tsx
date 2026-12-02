import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { loadClientRouteComponent } from './routeLoader';
import { initDeferredAnalytics } from './utils/analytics';

async function bootstrap() {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Could not find root element to mount to');
  }

  const currentPath = window.location.pathname;
  const InitialPage = await loadClientRouteComponent(currentPath);

  const hasPrerenderedMarkup =
    rootElement.innerHTML.trim().length > 0 &&
    !rootElement.innerHTML.trim().startsWith('<!--');

  const appNode = (
    <React.StrictMode>
      <App initialPath={currentPath} initialPage={InitialPage} />
    </React.StrictMode>
  );

  if (hasPrerenderedMarkup) {
    ReactDOM.hydrateRoot(rootElement, appNode);
  } else {
    ReactDOM.createRoot(rootElement).render(appNode);
  }

  initDeferredAnalytics();
}

bootstrap();
