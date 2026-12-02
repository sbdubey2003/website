import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from './App';
import { INDEXABLE_ROUTES, PRERENDER_ROUTES, resolveRouteMeta, RouteMeta } from './seo/routes';
import { matchRouteDescriptor } from './routeLoader';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesIndexPage from './pages/ServicesIndexPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';

export { INDEXABLE_ROUTES, PRERENDER_ROUTES };

function renderSyncPage(path: string): React.ReactNode {
  const match = matchRouteDescriptor(path);
  if (match.key === 'home') return <HomePage />;
  if (match.key === 'about') return <AboutPage />;
  if (match.key === 'services') return <ServicesIndexPage />;
  if (match.service) return <ServiceDetailPage service={match.service} />;
  if (match.key === 'contact') return <ContactPage />;
  if (match.key === 'blog') return <BlogPage />;
  if (match.blogPost) return <BlogPostPage post={match.blogPost} />;
  if (match.key === 'privacy') return <PrivacyPolicyPage />;
  return <NotFoundPage />;
}

export function render(url: string): { appHtml: string; meta: RouteMeta } {
  const meta = resolveRouteMeta(url);
  const appHtml = ReactDOMServer.renderToString(
    <React.StrictMode>
      <App initialPath={url} syncPage={renderSyncPage} />
    </React.StrictMode>
  );
  return { appHtml, meta };
}
