import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowRight, Eye } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { getActiveBlogPosts, isPostReleased } from '../data/blogs';

const categories = ['All', 'Leadership', 'Culture', 'Relationships', 'HR Advisory', 'Team Performance', 'Personal Growth'];

export const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const isPreview = searchParams.get('preview') === 'true' || searchParams.get('preview') === 'all';
  const posts = getActiveBlogPosts(isPreview);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featured = posts.find(p => p.featured) || (posts.length > 0 ? posts[0] : undefined);
  const filtered = posts.filter(p => p.slug !== featured?.slug && (activeCategory === 'All' || p.category === activeCategory));

  const handlePostClick = (slug: string) => {
    navigate(isPreview ? `/blog/${slug}?preview=true` : `/blog/${slug}`);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Helmet>
        <title>Blog — HR, Coaching & Workplace Culture Insights | The Conscious Collective</title>
        <meta name="description" content="Insights on fractional HR, relationship coaching, workplace culture, and personal growth from The Conscious Collective. Practical wisdom for Alberta businesses and individuals." />
        <link rel="canonical" href="https://theconsciouscollective.ca/blog" />
        <meta property="og:title" content="Blog | The Conscious Collective — HR & Coaching Insights Alberta" />
        <meta property="og:description" content="Insights on HR, relationship coaching, workplace culture, and personal growth for Alberta businesses and individuals." />
        <meta property="og:url" content="https://theconsciouscollective.ca/blog" />
      </Helmet>
      <main className="pt-40 pb-24 px-4 md:px-20 max-w-7xl mx-auto">

        {/* Preview Mode Notification Banner */}
        {isPreview && (
          <div className="mb-12 p-4 bg-accent/10 border border-accent/30 rounded-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-widest text-accent font-bold">
                  Client Preview Mode Active
                </p>
                <p className="text-xs text-primary/70 mt-0.5">
                  Showing all scheduled articles for 2026 & 2027. Public visitors will only see each article when its calendar release month arrives.
                </p>
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 bg-accent text-white rounded-xs whitespace-nowrap">
              Admin Preview
            </span>
          </div>
        )}

        {/* Header — centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <span className="text-accent text-[15px] uppercase tracking-[0.4em] mb-6 block">Insights</span>
          <h1 className="text-6xl md:text-7xl font-serif text-primary tracking-tight leading-tight mb-6">
            The Collective Blog
          </h1>
          <p className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4">
            Human-centred. Strategy-led. Tech-enabled.
          </p>
          <p className="text-lg font-body text-primary/70 leading-relaxed max-w-2xl mx-auto">
            Perspectives on leadership, culture, relationships, and the intersection of personal transformation and professional growth.
          </p>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-8" />
        </motion.div>

        {/* Featured Post */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            onClick={() => handlePostClick(featured.slug)}
            className="mb-20 group cursor-pointer border border-primary/10 rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-2"
          >
            <div className="bg-primary p-12 md:p-16 flex flex-col justify-between min-h-[360px]">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-accent text-[15px] uppercase tracking-[0.4em] block">Featured - {featured.category}</span>
                  {!isPostReleased(featured, false) && (
                    <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-widest font-bold bg-accent/20 text-accent border border-accent/30 rounded-xs">
                      Releases {featured.date}
                    </span>
                  )}
                </div>
                <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-6">
                  {featured.title}
                </h2>
                <p className="text-white/60 font-body leading-relaxed">
                  {featured.excerpt}
                </p>
              </div>
              <div className="mt-10 flex items-center justify-between">
                <span className="text-white/40 text-xs uppercase tracking-widest">{featured.date} - {featured.readTime}</span>
                <div className="flex items-center gap-2 text-accent text-[15px] uppercase tracking-[0.3em] font-bold group-hover:gap-4 transition-all">
                  Read More <ArrowRight size={12} />
                </div>
              </div>
            </div>
            <div className="bg-[#F0EDE4] p-12 md:p-16 flex items-center justify-center">
              <blockquote className="text-2xl md:text-3xl font-serif text-primary/70 leading-relaxed text-center max-w-xs">
                "Every organization is only as strong as the people within it."
              </blockquote>
            </div>
          </motion.div>
        )}

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 border-b border-primary/10 pb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[15px] uppercase tracking-[0.2em] font-bold px-4 py-2 rounded-sm transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-primary text-white'
                  : 'text-primary/50 hover:text-primary border border-primary/10 hover:border-primary/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((post, i) => {
            const isFuture = !isPostReleased(post, false);
            return (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => handlePostClick(post.slug)}
                className="group cursor-pointer border border-primary/10 rounded-sm p-8 hover:border-accent/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-accent text-[15px] uppercase tracking-[0.4em] block">{post.category}</span>
                    {isFuture && (
                      <span className="px-2 py-0.5 text-[10px] uppercase tracking-widest font-bold bg-accent/20 text-accent border border-accent/30 rounded-xs">
                        Releases {post.date}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-serif text-primary leading-snug mb-4 group-hover:text-accent transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-sm font-body text-primary/70 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-primary/5 pt-6">
                  <span className="text-primary/30 text-xs uppercase tracking-widest">{post.date} - {post.readTime}</span>
                  <div className="flex items-center gap-1 text-accent text-[15px] uppercase tracking-[0.3em] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Read <ArrowRight size={10} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>


      </main>
      <Footer />
    </div>
  );
};
