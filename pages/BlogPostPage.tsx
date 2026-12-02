import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import CTA from '../components/CTA';
import BlurText from '../components/reactbits/BlurText';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import Magnet from '../components/reactbits/Magnet';
import { Link } from '../router';
import { BlogPost } from '../data/blogData';
import { getServiceBySlug } from '../data/servicesData';
import { ArrowRightIcon } from '../components/Icons';

interface BlogPostPageProps {
  post: BlogPost;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post }) => {
  const relatedService = getServiceBySlug(post.relatedServiceSlug);

  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <article className="pb-16 bg-gradient-to-b from-white via-blue-50/20 to-slate-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blog', to: '/blog' },
              { label: post.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-primary-700 border border-blue-200 font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-slate-600 font-medium">Published {post.publishedDate}</span>
            <span className="text-slate-600 font-medium">&bull; {post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 font-display">
            <BlurText text={post.title} />
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">{post.excerpt}</p>

          <SpotlightCard
            spotlightColor="rgba(37, 99, 235, 0.06)"
            className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-10 shadow-sm space-y-8"
          >
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-bold text-slate-900 font-display">{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {relatedService && (
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Related N4T Solution
                  </div>
                  <div className="text-lg font-bold text-slate-900 font-display">
                    {relatedService.name}
                  </div>
                </div>
                <Magnet padding={20} strength={0.12}>
                  <Link
                    to={relatedService.path}
                    className="inline-flex items-center px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-md"
                  >
                    <span>View Service Page</span>
                    <ArrowRightIcon className="w-4 h-4 ml-2" />
                  </Link>
                </Magnet>
              </div>
            )}
          </SpotlightCard>
        </div>
      </article>

      <CTA />
    </div>
  );
};

export default BlogPostPage;
