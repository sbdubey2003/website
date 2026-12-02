import React from 'react';
import { getServiceBySlug, ServiceOffering } from './data/servicesData';
import { getBlogPostBySlug, BlogPost } from './data/blogData';
import { normalizePathname } from './router';

export type ResolvedRouteComponent = React.ComponentType<Record<string, never>>;

export function matchRouteDescriptor(rawPath: string): {
  key: string;
  service?: ServiceOffering;
  blogPost?: BlogPost;
} {
  const path = normalizePathname(rawPath);
  if (path === '/') return { key: 'home' };
  if (path === '/about') return { key: 'about' };
  if (path === '/services') return { key: 'services' };
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const service = getServiceBySlug(slug);
    if (service) return { key: `service:${service.slug}`, service };
  }
  if (path === '/contact') return { key: 'contact' };
  if (path === '/blog') return { key: 'blog' };
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    const blogPost = getBlogPostBySlug(slug);
    if (blogPost) return { key: `blog:${blogPost.slug}`, blogPost };
  }
  if (path === '/privacy-policy') return { key: 'privacy' };
  return { key: '404' };
}

export async function loadClientRouteComponent(rawPath: string): Promise<ResolvedRouteComponent> {
  const match = matchRouteDescriptor(rawPath);
  if (match.key === 'home') {
    const mod = await import('./pages/HomePage');
    return mod.default;
  }
  if (match.key === 'about') {
    const mod = await import('./pages/AboutPage');
    return mod.default;
  }
  if (match.key === 'services') {
    const mod = await import('./pages/ServicesIndexPage');
    return mod.default;
  }
  if (match.service) {
    const service = match.service;
    const mod = await import('./pages/ServiceDetailPage');
    const Comp = mod.default;
    return () => <Comp service={service} />;
  }
  if (match.key === 'contact') {
    const mod = await import('./pages/ContactPage');
    return mod.default;
  }
  if (match.key === 'blog') {
    const mod = await import('./pages/BlogPage');
    return mod.default;
  }
  if (match.blogPost) {
    const post = match.blogPost;
    const mod = await import('./pages/BlogPostPage');
    const Comp = mod.default;
    return () => <Comp post={post} />;
  }
  if (match.key === 'privacy') {
    const mod = await import('./pages/PrivacyPolicyPage');
    return mod.default;
  }
  const mod = await import('./pages/NotFoundPage');
  return mod.default;
}
