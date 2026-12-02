import React, { useEffect, useMemo, Suspense } from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import DeferredAIChatBot from './components/DeferredAIChatBot';
import QuickSearchModal from './components/QuickSearchModal';
import ClickSpark from './components/reactbits/ClickSpark';
import { RouterProvider, useRouter } from './router';
import { resolveRouteMeta } from './seo/routes';
import { matchRouteDescriptor, ResolvedRouteComponent } from './routeLoader';

const loadMotionFeatures = () => import('./utils/motionFeatures').then((mod) => mod.default);

const LazyHomePage = React.lazy(() => import('./pages/HomePage'));
const LazyAboutPage = React.lazy(() => import('./pages/AboutPage'));
const LazyServicesIndexPage = React.lazy(() => import('./pages/ServicesIndexPage'));
const LazyServiceDetailPage = React.lazy(() => import('./pages/ServiceDetailPage'));
const LazyContactPage = React.lazy(() => import('./pages/ContactPage'));
const LazyBlogPage = React.lazy(() => import('./pages/BlogPage'));
const LazyBlogPostPage = React.lazy(() => import('./pages/BlogPostPage'));
const LazyPrivacyPolicyPage = React.lazy(() => import('./pages/PrivacyPolicyPage'));
const LazyNotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

interface PageRendererProps {
  initialPath: string;
  initialPage?: ResolvedRouteComponent;
  syncPage?: (path: string) => React.ReactNode;
}

const PageRenderer: React.FC<PageRendererProps> = ({ initialPath, initialPage, syncPage }) => {
  const { pathname } = useRouter();
  const routeMeta = useMemo(() => resolveRouteMeta(pathname), [pathname]);

  useEffect(() => {
    document.title = routeMeta.title;
    upsertMeta('name', 'description', routeMeta.description);
    upsertMeta('name', 'robots', routeMeta.robots);
    upsertMeta('property', 'og:type', routeMeta.ogType);
    upsertMeta('property', 'og:title', routeMeta.title);
    upsertMeta('property', 'og:description', routeMeta.description);
    upsertMeta('property', 'og:url', routeMeta.canonical);
    upsertMeta('property', 'og:image', routeMeta.ogImage);
    upsertMeta('name', 'twitter:title', routeMeta.title);
    upsertMeta('name', 'twitter:description', routeMeta.description);
    upsertMeta('name', 'twitter:image', routeMeta.ogImage);
    upsertCanonical(routeMeta.canonical);

    const existingScripts = document.head.querySelectorAll('script[data-n4t-jsonld="true"]');
    existingScripts.forEach((node) => node.remove());
    routeMeta.jsonLd.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-n4t-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [routeMeta]);

  if (syncPage) {
    return <>{syncPage(pathname)}</>;
  }

  const initialKey = matchRouteDescriptor(initialPath).key;
  const currentMatch = matchRouteDescriptor(pathname);

  if (initialPage && currentMatch.key === initialKey) {
    const InitialComp = initialPage;
    return <InitialComp />;
  }

  let element: React.ReactNode;
  if (currentMatch.key === 'home') {
    element = <LazyHomePage />;
  } else if (currentMatch.key === 'about') {
    element = <LazyAboutPage />;
  } else if (currentMatch.key === 'services') {
    element = <LazyServicesIndexPage />;
  } else if (currentMatch.service) {
    element = <LazyServiceDetailPage service={currentMatch.service} />;
  } else if (currentMatch.key === 'contact') {
    element = <LazyContactPage />;
  } else if (currentMatch.key === 'blog') {
    element = <LazyBlogPage />;
  } else if (currentMatch.blogPost) {
    element = <LazyBlogPostPage post={currentMatch.blogPost} />;
  } else if (currentMatch.key === 'privacy') {
    element = <LazyPrivacyPolicyPage />;
  } else {
    element = <LazyNotFoundPage />;
  }

  return (
    <Suspense
      fallback={
        <div className="pt-36 pb-24 container mx-auto px-4 text-center text-sm text-slate-600">
          Loading page...
        </div>
      }
    >
      {element}
    </Suspense>
  );
};

interface AppProps {
  initialPath?: string;
  initialPage?: ResolvedRouteComponent;
  syncPage?: (path: string) => React.ReactNode;
}

const App: React.FC<AppProps> = ({ initialPath = '/', initialPage, syncPage }) => {
  return (
    <LazyMotion features={loadMotionFeatures}>
      <MotionConfig reducedMotion="user">
        <RouterProvider initialPath={initialPath}>
          <ClickSpark sparkColor="#2563eb" sparkSize={9} sparkRadius={16} sparkCount={8} duration={360}>
            <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-primary-600 selection:text-white">
              <a href="#main-content" className="skip-link">
                Skip to main content
              </a>
              <Header />
              <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
                <PageRenderer initialPath={initialPath} initialPage={initialPage} syncPage={syncPage} />
              </main>
              <Footer />
              <DeferredAIChatBot />
              <QuickSearchModal />
            </div>
          </ClickSpark>
        </RouterProvider>
      </MotionConfig>
    </LazyMotion>
  );
};

export default App;
