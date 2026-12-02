import React, { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';
import { RouterProvider, useRouter } from './router';
import { getServiceBySlug } from './data/servicesData';
import { resolveRouteMeta } from './seo/routes';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesIndexPage from './pages/ServicesIndexPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';

function upsertMetaTag(name: string, content: string): void {
  let el = document.head.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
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

const PageRenderer: React.FC = () => {
  const { pathname } = useRouter();
  const routeMeta = resolveRouteMeta(pathname);

  useEffect(() => {
    document.title = routeMeta.title;
    upsertMetaTag('description', routeMeta.description);
    upsertMetaTag('robots', routeMeta.robots);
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

  if (pathname === '/') {
    return <HomePage />;
  }
  if (pathname === '/about') {
    return <AboutPage />;
  }
  if (pathname === '/services') {
    return <ServicesIndexPage />;
  }
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      return <ServiceDetailPage service={service} />;
    }
    return <NotFoundPage />;
  }
  if (pathname === '/contact') {
    return <ContactPage />;
  }
  if (pathname === '/blog') {
    return <BlogPage />;
  }
  if (pathname === '/privacy-policy') {
    return <PrivacyPolicyPage />;
  }
  return <NotFoundPage />;
};

interface AppProps {
  initialPath?: string;
}

const App: React.FC<AppProps> = ({ initialPath = '/' }) => {
  return (
    <RouterProvider initialPath={initialPath}>
      <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-primary-600 selection:text-white">
        <Header />
        <main className="flex-grow">
          <PageRenderer />
        </main>
        <Footer />
        <AIChatBot />
      </div>
    </RouterProvider>
  );
};

export default App;
