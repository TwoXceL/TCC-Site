import React, { useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowLeft, Eye } from 'lucide-react';
import { Footer } from '../components/Footer';
import { BlogQuiz } from '../components/BlogQuiz';
import { blogPosts, isPostReleased } from '../data/blogs';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const isPreview = searchParams.get('preview') === 'true' || searchParams.get('preview') === 'all';
  const post = blogPosts.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-bg">
        <h1 className="text-4xl font-serif text-primary mb-4">Post not found</h1>
        <button 
          onClick={() => navigate(isPreview ? '/blog?preview=true' : '/blog')} 
          className="text-accent underline uppercase tracking-widest text-sm rounded-sm cursor-pointer"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  // If the article is scheduled for the future and user does not have preview mode active
  if (!isPostReleased(post, isPreview)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg text-center">
        <span className="text-accent text-[15px] uppercase tracking-[0.4em] mb-4 block">Scheduled Release</span>
        <h1 className="text-3xl md:text-5xl font-serif text-primary mb-4 max-w-2xl">{post.title}</h1>
        <p className="text-primary/70 max-w-md mb-8">
          This article is scheduled to release publicly in <strong className="text-primary">{post.date}</strong>. Check back soon!
        </p>
        <button 
          onClick={() => navigate('/blog')} 
          className="px-6 py-3 bg-primary text-white text-xs uppercase tracking-widest font-bold rounded-sm cursor-pointer hover:bg-accent transition-colors"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const excerpt = post.excerpt || post.body[0] || '';
  const postUrl = `https://theconsciouscollective.ca/blog/${post.slug}`;
  const isFuture = !isPostReleased(post, false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: 'Sheri MacLeod',
    },
    publisher: {
      '@type': 'Organization',
      name: 'The Conscious Collective Inc.',
      logo: {
        '@type': 'ImageObject',
        url: 'https://theconsciouscollective.ca/favicon-512.png',
      },
    },
    mainEntityOfPage: postUrl,
  };

  const postTitle = post.seoTitle || post.title;
  const postDesc = post.metaDescription || excerpt;

  return (
    <div className="min-h-screen bg-bg">
      <Helmet>
        <title>{`${postTitle} | The Conscious Collective`}</title>
        <meta name="description" content={postDesc} />
        <link rel="canonical" href={postUrl} />
        <meta property="og:title" content={`${postTitle} | The Conscious Collective`} />
        <meta property="og:description" content={postDesc} />
        <meta property="og:url" content={postUrl} />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Centered hero header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-40 pb-20 px-4 text-center border-b border-primary/10"
      >
        <span className="text-accent text-[15px] uppercase tracking-[0.4em] mb-6 block">{post.category}</span>
        <h1 className="text-4xl md:text-6xl font-serif text-primary tracking-tight leading-tight mb-6 max-w-4xl mx-auto">
          {post.title}
        </h1>
        <p className="text-sm uppercase tracking-[0.3em] text-primary/40 font-body">{post.date} &nbsp;·&nbsp; {post.readTime}</p>

        {isFuture && isPreview && (
          <div className="max-w-xl mx-auto mt-6 p-3 bg-accent/15 border border-accent/40 rounded-sm inline-flex items-center gap-2">
            <Eye className="w-4 h-4 text-accent shrink-0" />
            <span className="text-xs uppercase tracking-widest text-accent font-bold">
              Preview Mode · Scheduled for release in {post.date}
            </span>
          </div>
        )}

        <div className="w-12 h-[2px] bg-accent mx-auto mt-8" />
      </motion.div>

      {/* Balanced two-column body */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="max-w-7xl mx-auto px-4 md:px-20 py-24 grid grid-cols-1 md:grid-cols-3 gap-20 items-start"
      >
        {/* Left — article body */}
        <div className="md:col-span-2 space-y-8">
          <button
            onClick={() => navigate(isPreview ? '/blog?preview=true' : '/blog')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent font-bold hover:text-primary transition-colors mb-4 cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to all articles
          </button>

          <div className="prose prose-lg max-w-none text-primary/80 font-body leading-relaxed space-y-6">
            {post.body.map((paragraph, i) => (
              <p key={i} className="text-lg leading-relaxed">{paragraph}</p>
            ))}
          </div>

          <div className="pt-12 border-t border-primary/10 flex items-center justify-between">
            <button
              onClick={() => navigate(isPreview ? '/blog?preview=true' : '/blog')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent font-bold hover:text-primary transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to all articles
            </button>
            <span className="text-xs uppercase tracking-widest text-primary/40 font-bold">{post.category}</span>
          </div>

          {/* Interactive Quiz integration */}
          <BlogQuiz postSlug={post.slug} />
        </div>

        {/* Right — author card & consultation CTA */}
        <div className="space-y-10">
          <div className="p-8 border border-primary/10 bg-[#F9F9F4]">
            <span className="text-accent text-[15px] uppercase tracking-[0.4em] mb-4 block">Author</span>
            <h4 className="text-2xl font-serif text-primary mb-3">Sheri MacLeod</h4>
            <p className="text-sm font-body text-primary/70 leading-relaxed mb-6">
              Founder of The Conscious Collective. Fractional HR strategist, leadership coach, and facilitator helping Alberta businesses and leaders align culture with performance.
            </p>
            <a
              href="mailto:hello@theconsciouscollective.ca"
              className="text-xs uppercase tracking-widest text-accent font-bold hover:text-primary transition-colors"
            >
              hello@theconsciouscollective.ca
            </a>
          </div>

          <div className="p-8 bg-primary text-white">
            <span className="text-accent text-[15px] uppercase tracking-[0.4em] mb-4 block">Work With Us</span>
            <h4 className="text-2xl font-serif text-white mb-4">Start the Conversation</h4>
            <p className="text-sm font-body text-white/70 leading-relaxed mb-6">
              Whether you are looking for fractional HR advisory for your team or personal coaching for your relationships, book a complimentary consultation to explore how we can support you.
            </p>
            <a
              href="https://scheduler.zoom.us/sheri-macleod"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full text-center px-8 py-4 bg-accent text-white text-[15px] uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-primary transition-all rounded-sm cursor-pointer"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};
