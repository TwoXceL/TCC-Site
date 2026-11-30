import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Heart, Sparkles, Check, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import sheriPortrait from '../assets/images/sheri-headshot.webp';

interface BookPageProps {
  stripeUrl?: string;
  amazonUrl?: string;
  price?: string;
}

export const Book: React.FC<BookPageProps> = ({
  stripeUrl = 'https://buy.stripe.com/28EeVf1qZ40Ia8ubmm1B600',
  amazonUrl = 'https://www.amazon.com/s?k=The+Patterns+We+Love+By+Sheri-Rae',
  price = '$16.99 USD'
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const chapters = [
    {
      title: 'The Patterns We Carry',
      description: 'Understanding the blueprints we inherit from our upbringing, past relationships, and lived experiences.',
    },
    {
      title: 'When Patterns Intersect',
      description: 'Why two well-intentioned partners inadvertently trigger each other’s deepest protective reactions.',
    },
    {
      title: 'Awareness Creates Choice',
      description: 'How to step out of autopilot reactivity and become curious about your own emotional responses.',
    },
    {
      title: 'Beyond Artificial Harmony',
      description: 'Moving past polite silence and unspoken resentment into courageous, clarifying communication.',
    },
    {
      title: 'The Companion Workbook',
      description: 'Guided reflection exercises, self-inquiry frameworks, and structured conversations to practice together.',
    },
  ];

  const highlights = [
    'Instant digital download (read on any phone, tablet, or laptop)',
    'Includes free downloadable companion reflection workbook',
    'Gain clarity on recurring relational dynamics and arguments',
    'Understand your personal emotional triggers without judgment',
    'Shift from defensive accommodation to genuine boundaries',
  ];

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#1E2522]">
      <Helmet>
        <title>The Patterns We Love By — Book by Sheri-Rae | The Conscious Collective</title>
        <meta
          name="description"
          content="The Patterns We Love By: Understand Yourself. Transform How You Love. A guided exploration of relationship patterns, emotional self-awareness, and intentional connection by Sheri-Rae."
        />
        <link rel="canonical" href="https://theconsciouscollective.ca/books/the-patterns-we-love-by" />
        <meta property="og:title" content="The Patterns We Love By — New Book by Sheri-Rae" />
        <meta
          property="og:description"
          content="Understand yourself. Transform how you love. Order your copy with companion workbook access."
        />
        <meta property="og:image" content="https://theconsciouscollective.ca/images/book-3d-editorial.jpg" />
        <meta property="og:type" content="book" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pb-28 px-4 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Text & Hook */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C2613D]/10 border border-[#C2613D]/25 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#C2613D]" />
              <span className="text-[12px] uppercase tracking-[0.3em] font-bold text-[#C2613D]">
                New Book Release
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-[#1F3D26] leading-[1.08] tracking-tight">
              Different relationships. <br />
              Different people. <br />
              <span className="italic font-normal text-[#C2613D]">Familiar patterns.</span>
            </h1>

            <p className="text-xl md:text-2xl font-serif text-[#3D5247] italic">
              Understand yourself. Transform how you love.
            </p>

            <p className="text-base sm:text-lg font-body text-[#1E2522]/75 leading-relaxed max-w-xl">
              Have you ever wondered why certain connections feel so familiar, or why you find yourself
              navigating the same relationship dynamics even when the people in your life change?
            </p>

            {/* Quick Benefits Bullet List */}
            <div className="space-y-2.5 pt-2">
              {highlights.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#1F3D26]/10 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#1F3D26]" />
                  </div>
                  <span className="text-sm font-body text-[#1E2522]/80">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={stripeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C2613D] text-white text-xs uppercase tracking-[0.25em] font-bold rounded-sm shadow-md hover:bg-[#A84F2E] transition-all cursor-pointer"
              >
                <ShoppingBag size={16} />
                Get Digital Edition · {price}
              </a>

              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#1F3D26]/20 text-[#1F3D26] text-xs uppercase tracking-[0.25em] font-bold rounded-sm hover:border-[#1F3D26] hover:bg-[#1F3D26]/5 transition-all cursor-pointer"
              >
                Order Paperback on Amazon <ArrowRight size={14} />
              </a>
            </div>

            <p className="text-xs text-[#1E2522]/50 tracking-wider uppercase font-body flex items-center gap-2 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#3D5247]" />
              Direct Digital Download · USD &amp; CAD Accepted · Free Companion Workbook Included
            </p>
          </motion.div>

          {/* Right: Winning 3D Book Presentation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-md w-full">
              {/* Subtle background glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#C2613D]/20 via-[#D1AB76]/15 to-transparent rounded-3xl blur-2xl opacity-70 group-hover:opacity-90 transition-opacity" />
              
              {/* Image Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-[#F5EEE4]">
                <picture>
                  <source srcSet="/images/book-3d-editorial.webp" type="image/webp" />
                  <img
                    src="/images/book-3d-editorial.jpg"
                    alt="The Patterns We Love By - Book by Sheri-Rae"
                    className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
                    loading="eager"
                  />
                </picture>
              </div>

              {/* Author Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-sm border border-[#1F3D26]/10 px-5 py-3 rounded-lg shadow-lg">
                <span className="text-[10px] uppercase tracking-widest text-[#C2613D] font-bold block">Author</span>
                <span className="text-base font-serif text-[#1F3D26] font-bold">Sheri-Rae</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Book Premise / Synopsis */}
      <section id="overview" className="py-24 bg-[#F5EEE4] border-y border-[#1F3D26]/10">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center space-y-8">
          <span className="text-[#C2613D] text-[13px] uppercase tracking-[0.4em] font-bold block">
            The Premise
          </span>

          <h2 className="text-4xl md:text-5xl font-serif text-[#1F3D26] leading-tight">
            An Invitation to Explore Who You Are
          </h2>

          <div className="w-16 h-[2px] bg-[#C2613D] mx-auto" />

          <p className="text-lg md:text-xl font-body text-[#1E2522]/80 leading-relaxed text-left md:text-center">
            <em>The Patterns We Love By</em> is an invitation to explore who you are, how you connect, and what influences the way you experience relationships. 
          </p>

          <p className="text-base md:text-lg font-body text-[#1E2522]/75 leading-relaxed text-left">
            Through thoughtful insights, relatable examples, guided reflections, and practical exercises, discover the patterns you carry, the stories you tell yourself, and the ways you communicate.
          </p>

          <blockquote className="p-8 bg-white/70 border-l-4 border-[#C2613D] rounded-r-sm text-left">
            <p className="text-lg md:text-xl font-serif italic text-[#1F3D26] leading-relaxed">
              "This is not a book about fixing yourself or learning the 'right way' to love. It offers tools and perspectives to better understand yourself and make choices that reflect what matters to you."
            </p>
            <footer className="mt-4 text-xs uppercase tracking-widest text-[#C2613D] font-bold">
              — From the Back Cover
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Chapters / What You’ll Discover */}
      <section className="py-24 px-4 md:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#C2613D] text-[13px] uppercase tracking-[0.4em] font-bold block">
            Inside the Book
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1F3D26]">
            Key Explorations & Themes
          </h2>
          <p className="text-base font-body text-[#1E2522]/70 max-w-2xl mx-auto">
            Practical tools and self-reflection exercises designed for individuals, couples, and leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chapters.map((ch, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-8 border border-[#1F3D26]/10 rounded-sm bg-white hover:border-[#C2613D]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#C2613D] font-bold mb-3 block">
                  Part 0{idx + 1}
                </span>
                <h3 className="text-xl font-serif text-[#1F3D26] mb-3">
                  {ch.title}
                </h3>
                <p className="text-sm font-body text-[#1E2522]/70 leading-relaxed">
                  {ch.description}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#1F3D26]/5 flex items-center gap-2 text-xs uppercase tracking-wider text-[#3D5247] font-bold">
                <BookOpen size={14} className="text-[#C2613D]" />
                Guided Reflection
              </div>
            </motion.div>
          ))}

          {/* Bonus Workbook Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-8 bg-[#1F3D26] text-white rounded-sm flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] uppercase tracking-widest text-[#D1AB76] font-bold mb-3 block">
                Free Bonus
              </span>
              <h3 className="text-xl font-serif text-white mb-3">
                Companion Workbook
              </h3>
              <p className="text-sm font-body text-white/70 leading-relaxed">
                Includes access to a free downloadable companion workbook filled with self-discovery journaling prompts and communication alignment exercises.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs uppercase tracking-wider text-[#D1AB76] font-bold">
              <Check size={14} /> Included With Every Copy
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who This Book Is For */}
      <section className="py-20 bg-[#F0ECE1] px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-8 bg-white/80 rounded-sm border border-[#1F3D26]/10 space-y-4">
            <Heart className="w-8 h-8 text-[#C2613D]" />
            <h4 className="text-2xl font-serif text-[#1F3D26]">For Individuals</h4>
            <p className="text-sm font-body text-[#1E2522]/75 leading-relaxed">
              Gain clarity on your attachment style, emotional triggers, and boundaries before or during dating, without having to change who you are.
            </p>
          </div>

          <div className="p-8 bg-white/80 rounded-sm border border-[#1F3D26]/10 space-y-4">
            <Sparkles className="w-8 h-8 text-[#C2613D]" />
            <h4 className="text-2xl font-serif text-[#1F3D26]">For Couples</h4>
            <p className="text-sm font-body text-[#1E2522]/75 leading-relaxed">
              Break the cycle of having the same repetitive argument. Discover how to create space for processing, candour, and deeper emotional intimacy.
            </p>
          </div>

          <div className="p-8 bg-white/80 rounded-sm border border-[#1F3D26]/10 space-y-4">
            <BookOpen className="w-8 h-8 text-[#C2613D]" />
            <h4 className="text-2xl font-serif text-[#1F3D26]">For Leaders</h4>
            <p className="text-sm font-body text-[#1E2522]/75 leading-relaxed">
              Relational self-awareness directly influences executive presence and team culture. Learn how interpersonal dynamics shape professional collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* About the Author Section */}
      <section className="py-24 px-4 md:px-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#1F3D26]/15 shadow-xl">
              <img
                src={sheriPortrait}
                alt="Sheri-Rae MacLeod"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-7 space-y-6">
            <span className="text-[#C2613D] text-[13px] uppercase tracking-[0.4em] font-bold block">
              About the Author
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1F3D26]">
              Sheri-Rae
            </h2>
            <p className="text-sm uppercase tracking-widest text-[#3D5247] font-bold font-body">
              Founder of The Conscious Collective · Author · Coach · Speaker
            </p>
            <p className="text-base font-body text-[#1E2522]/80 leading-relaxed">
              Sheri-Rae MacLeod is the founder of The Conscious Collective. With a background spanning strategic leadership advisory, culture facilitation, and personal transformation, she guides individuals, couples, and organizations to recognize unexamined patterns and choose intentional connection.
            </p>
            <p className="text-base font-body text-[#1E2522]/80 leading-relaxed">
              She wrote <em>The Patterns We Love By</em> from a belief that the relationships we experience are shaped far more by unconscious habits than conscious choices. This book is her roadmap for reclaiming agency and connection in love.
            </p>
          </div>
        </div>
      </section>

      {/* Purchase Section / Stripe Checkout Card */}
      <section id="order" className="py-24 bg-[#1F3D26] text-white px-4 md:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <span className="text-[#D1AB76] text-[13px] uppercase tracking-[0.4em] font-bold block">
            Start Your Journey
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-white">
            Order Your Copy Today
          </h2>
          <p className="text-lg font-body text-white/70 max-w-xl mx-auto leading-relaxed">
            Begin exploring the patterns that shape your connections and step into conscious, fulfilling relationships.
          </p>

          <div className="max-w-md mx-auto p-8 bg-white text-[#1E2522] rounded-sm shadow-2xl space-y-6 text-left">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#C2613D] font-bold block">
                  Digital Edition · Instant Download
                </span>
                <h3 className="text-2xl font-serif text-[#1F3D26] font-bold">
                  The Patterns We Love By
                </h3>
                <p className="text-xs text-[#1E2522]/60 mt-1">By Sheri-Rae · Includes Companion Workbook</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-serif font-bold text-[#1F3D26]">{price}</span>
                <span className="block text-[10px] text-[#1E2522]/50 font-body uppercase tracking-wider mt-0.5">
                  USD / CAD at checkout
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#1F3D26]/10">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#C2613D] shrink-0" />
                  <span className="text-xs font-body text-[#1E2522]/80">{h}</span>
                </div>
              ))}
            </div>

            <a
              href={stripeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 py-4 bg-[#C2613D] text-white text-xs uppercase tracking-[0.25em] font-bold rounded-sm shadow hover:bg-[#A84F2E] transition-all cursor-pointer"
            >
              <ShoppingBag size={16} />
              Instant Download · {price}
            </a>

            <div className="pt-2 text-center border-t border-[#1F3D26]/10">
              <span className="text-xs text-[#1E2522]/60 font-body block mb-2">Prefer a physical copy shipped to your door?</span>
              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-[#1F3D26] hover:text-[#C2613D] transition-colors"
              >
                Order Paperback on Amazon <ArrowRight size={12} />
              </a>
            </div>

            <p className="text-[11px] text-center text-[#1E2522]/50 font-body">
              Secure 256-bit SSL encrypted checkout. Credit cards & Apple Pay accepted.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
