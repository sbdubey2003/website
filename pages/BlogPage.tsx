import React from 'react';
import { BookOpen } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import CTA from '../components/CTA';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import GlareHover from '../components/reactbits/GlareHover';
import { Link } from '../router';
import { BLOG_POSTS, PROPOSED_BLOG_TOPICS } from '../data/blogData';
import { SERVICE_OFFERINGS } from '../data/servicesData';
import { ArrowRightIcon } from '../components/Icons';

const BlogPage: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 bg-slate-50">
      <section className="pb-20 bg-gradient-to-b from-white via-blue-50/30 to-slate-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />

          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4">
            <BookOpen className="w-3.5 h-3.5 text-primary-600" aria-hidden="true" />
            <ShinyText speed={4.5}>N4T Knowledge Hub</ShinyText>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-display">
            <BlurText text="IT Infrastructure, Networking & Security Guides" />
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-10">
            Practical technical guides on IT AMC pricing, CAT6 vs. optical fiber cabling, enterprise Wi-Fi, and IP CCTV surveillance for businesses in Faridabad and Delhi NCR.
          </p>

          {/* Published Articles */}
          <h2 className="text-2xl font-bold text-slate-900 mb-6 font-display">Featured Technical Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {BLOG_POSTS.map((post) => (
              <GlareHover key={post.slug} className="rounded-3xl" glareOpacity={0.18}>
                <SpotlightCard
                  spotlightColor="rgba(37, 99, 235, 0.08)"
                  className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-lg hover:border-blue-400/60 transition flex flex-col justify-between h-full"
                >
                  <article className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-3">
                        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-primary-700 border border-blue-200 font-bold">
                          {post.category}
                        </span>
                        <span className="text-slate-600 font-medium">{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">
                        <Link to={post.path} className="hover:text-primary-600 transition">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-600">{post.publishedDate}</span>
                      <Link to={post.path} className="font-bold text-primary-600 inline-flex items-center hover:underline">
                        Read Guide <ArrowRightIcon className="w-3.5 h-3.5 ml-1" />
                      </Link>
                    </div>
                  </article>
                </SpotlightCard>
              </GlareHover>
            ))}
          </div>

          {/* 10-Article Editorial Roadmap */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm mb-12">
            <h2 className="text-xl font-bold text-slate-900 mb-2 font-display">
              Local SEO Content Roadmap (10 Long-Tail Topics for Faridabad &amp; Delhi NCR)
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Topics aligned directly to local commercial search intent across our core services:
            </p>
            <ol className="space-y-3 text-sm">
              {PROPOSED_BLOG_TOPICS.map((topic, idx) => (
                <li
                  key={topic.title}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-slate-600 mr-2">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {topic.slug ? (
                      <Link to={`/blog/${topic.slug}`} className="font-bold text-slate-900 hover:text-primary-600">
                        {topic.title}
                      </Link>
                    ) : (
                      <span className="font-semibold text-slate-800">{topic.title}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 font-semibold">
                      {topic.targetService}
                    </span>
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${
                        topic.status === 'Published'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-200/70 text-slate-700'
                      }`}
                    >
                      {topic.status}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Quick Service Links */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4 font-display">Explore Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICE_OFFERINGS.map((service) => (
                <Link
                  key={service.slug}
                  to={service.path}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary-500 transition flex items-center justify-between"
                >
                  <span className="text-sm font-bold text-slate-800">{service.shortTitle}</span>
                  <ArrowRightIcon className="w-4 h-4 text-primary-600" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default BlogPage;
