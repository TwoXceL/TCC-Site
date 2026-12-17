import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Check,
  ShieldCheck,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Download,
  Tablet,
} from 'lucide-react';
import { Footer } from '../components/Footer';
import sheriPortrait from '../assets/images/sheri-headshot.webp';

const WORKBOOK_DOWNLOAD_URL = '/downloads/The-Patterns-We-Love-By-Companion-Workbook.pdf';

interface BookPageProps {
  stripeUrl?: string;
  amazonUrl?: string;
  price?: string;
  regularPrice?: string;
  paperbackPrice?: string;
}

export const Book: React.FC<BookPageProps> = ({
  stripeUrl = 'https://buy.stripe.com/28EeVf1qZ40Ia8ubmm1B600',
  amazonUrl = 'https://a.co/d/07JJ6e3E',
  price = '$6.99 USD',
  regularPrice = '$8.99 USD',
  paperbackPrice = '$16.99 USD',
}) => {
  const bookImages: Array<{
    webp?: string;
    jpg: string;
    alt: string;
    title: string;
    subtitle: string;
    fit?: 'cover' | 'contain';
  }> = [
    {
      webp: '/images/book-cover-lakeside.webp',
      jpg: '/images/book-cover-lakeside.jpg',
      alt: 'The Patterns We Love By - Book Cover by Sheri-Rae',
      title: 'Studio Edition',
      subtitle: 'Paperback & Digital',
      fit: 'cover',
    },
    {
      jpg: '/images/book-back-cover-display.jpg',
      alt: 'The Patterns We Love By - Back Cover',
      title: 'Back Cover',
      subtitle: 'Book Overview',
      fit: 'contain',
    },
  ];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Auto-scroll through photography mockups every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % bookImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, bookImages.length]);

  const chapters = [
    {
      title: 'The Patterns We Carry',
      description: 'Recognizing the familiar ways we experience connection.',
    },
    {
      title: 'The Love We Learned',
      description: 'Exploring the experiences that shaped our understanding of connection.',
    },
    {
      title: 'The Pull of the Familiar',
      description:
        'Exploring what draws us toward connection, what keeps us there, and what we may overlook along the way.',
    },
    {
      title: 'The Love I Need',
      description: 'Understanding what matters to me in relationships.',
    },
    {
      title: 'The Love I Bring',
      description: 'Understanding how I show up in relationships.',
    },
    {
      title: 'When Our Patterns Meet',
      description: 'Understanding the dynamics we create together.',
    },
    {
      title: 'The Stories We Tell Ourselves',
      description: 'Understanding how our interpretations shape our relationship experiences.',
    },
    {
      title: 'What We Say, What We Mean',
      description: 'Understanding how we communicate our needs, feelings, and experiences.',
    },
  ];

  const highlights = [
    'Immediate EPUB download formatted for e-readers, tablets, and phones',
    'Includes the full 88-page Companion Reflection Workbook (PDF)',
    'Gain clarity on recurring relational dynamics and arguments',
    'Understand your personal emotional triggers without judgment',
    'Shift from defensive accommodation to genuine boundaries',
  ];

  const compatibleReaders = [
    'Apple Books',
    'Kobo',
    'Google Play Books',
    'Kindle (via Send to Kindle)',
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
          content="Understand yourself. Transform how you love. Order the Digital Edition (EPUB) or Paperback with the free 88-page Companion Workbook."
        />
        <meta property="og:image" content="https://theconsciouscollective.ca/images/book-cover-lakeside.jpg" />
        <meta property="og:type" content="book" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Book',
            name: 'The Patterns We Love By',
            author: {
              '@type': 'Person',
              name: 'Sheri MacLeod',
              alternateName: 'Sheri-Rae',
            },
            publisher: {
              '@type': 'Organization',
              name: 'The Conscious Collective Inc.',
              url: 'https://theconsciouscollective.ca',
            },
            url: 'https://theconsciouscollective.ca/books/the-patterns-we-love-by',
            sameAs: amazonUrl,
            image: 'https://theconsciouscollective.ca/images/book-cover-lakeside.jpg',
            description:
              'A guided exploration of relationship patterns, emotional self-awareness, and intentional connection, paired with an 88-page companion reflection workbook.',
            offers: [
              {
                '@type': 'Offer',
                price: '6.99',
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
                url: stripeUrl,
              },
              {
                '@type': 'Offer',
                price: '16.99',
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
                url: amazonUrl,
              },
            ],
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pb-28 px-4 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Text & Hook */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C2613D]/10 border border-[#C2613D]/25 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#C2613D]" />
              <span className="text-[12px] uppercase tracking-[0.3em] font-bold text-[#C2613D]">
                New Book Release
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-serif text-[#1F3D26] leading-[1.08] tracking-tight">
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
            <div className="pt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
              <a
                href={stripeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#C2613D] text-white text-xs uppercase tracking-[0.22em] font-bold rounded-sm shadow-md hover:bg-[#A84F2E] transition-all cursor-pointer"
              >
                <ShoppingBag size={16} />
                Get Digital Edition · {price}
              </a>

              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#1F3D26]/20 text-[#1F3D26] text-xs uppercase tracking-[0.22em] font-bold rounded-sm hover:border-[#1F3D26] hover:bg-[#1F3D26]/5 transition-all cursor-pointer"
              >
                Order Paperback on Amazon · {paperbackPrice} <ArrowRight size={14} />
              </a>
            </div>

            <p className="text-xs text-[#1E2522]/55 tracking-wider uppercase font-body flex items-center gap-2 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#3D5247] shrink-0" />
              Instant EPUB Download · USD &amp; CAD Accepted · Free 88-Page Companion Workbook
            </p>
          </motion.div>

          {/* Right: Interactive Auto-scrolling Book Gallery (3:2 landscape frame showcasing full lakeside cover & back cover) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div
              className="relative group max-w-xl w-full"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Subtle background glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#C2613D]/20 via-[#D1AB76]/15 to-transparent rounded-3xl blur-2xl opacity-70 group-hover:opacity-90 transition-opacity" />

              {/* Main Image Frame with 3:2 aspect ratio matching 1024x682 cover photo */}
              <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-[#F5EEE4]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImageIndex}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="absolute inset-0"
                  >
                    <picture>
                      {bookImages[activeImageIndex].webp && (
                        <source srcSet={bookImages[activeImageIndex].webp} type="image/webp" />
                      )}
                      <img
                        src={bookImages[activeImageIndex].jpg}
                        alt={bookImages[activeImageIndex].alt}
                        className={`w-full h-full ${
                          bookImages[activeImageIndex].fit === 'contain' ? 'object-contain p-3' : 'object-cover'
                        }`}
                        loading={activeImageIndex === 0 ? 'eager' : 'lazy'}
                      />
                    </picture>
                  </motion.div>
                </AnimatePresence>

                {/* Left/Right Arrow Navigation */}
                <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev === 0 ? bookImages.length - 1 : prev - 1))}
                    aria-label="Previous photo"
                    className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-[#1F3D26] hover:bg-white hover:scale-105 shadow-md flex items-center justify-center pointer-events-auto transition-all cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev + 1) % bookImages.length)}
                    aria-label="Next photo"
                    className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm text-[#1F3D26] hover:bg-white hover:scale-105 shadow-md flex items-center justify-center pointer-events-auto transition-all cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Photo Caption Badge */}
                <div className="absolute top-3.5 right-3.5 bg-black/45 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold shadow-sm">
                  {bookImages[activeImageIndex].title}
                </div>

                {/* Author Badge placed bottom-right over table/water so book cover stays completely unobstructed */}
                <div className="absolute bottom-3.5 right-3.5 bg-white/95 backdrop-blur-sm border border-[#1F3D26]/10 px-3.5 py-1.5 rounded-lg shadow-lg">
                  <span className="text-[9px] uppercase tracking-widest text-[#C2613D] font-bold block">Author</span>
                  <span className="text-sm font-serif text-[#1F3D26] font-bold">Sheri-Rae</span>
                </div>
              </div>

              {/* Bottom Thumbnail Navigation Pills */}
              <div className="flex items-center justify-center gap-3 mt-5">
                {bookImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    aria-label={`Show ${img.title}`}
                    className={`relative rounded-lg overflow-hidden transition-all duration-300 cursor-pointer bg-[#F5EEE4] ${
                      activeImageIndex === i
                        ? 'ring-2 ring-[#C2613D] scale-105 shadow-md opacity-100'
                        : 'opacity-55 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={img.webp ?? img.jpg}
                      alt={img.title}
                      className="w-16 h-12 object-cover"
                    />
                  </button>
                ))}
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
              &ldquo;This is not a book about fixing yourself or learning the &lsquo;right way&rsquo; to love. It offers tools and perspectives to better understand yourself and make choices that reflect what matters to you.&rdquo;
            </p>
            <footer className="mt-4 text-xs uppercase tracking-widest text-[#C2613D] font-bold">
              — From the Back Cover
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Chapters / What You’ll Discover */}
      <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#C2613D] text-[13px] uppercase tracking-[0.4em] font-bold block">
            Inside the Book
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1F3D26]">
            Key Explorations &amp; Themes
          </h2>
          <p className="text-base font-body text-[#1E2522]/75 max-w-3xl mx-auto leading-relaxed">
            Guided explorations and self-reflection exercises designed to deepen self-awareness, illuminate relationship patterns, and empower you to make more conscious choices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {chapters.map((ch, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 border border-[#1F3D26]/10 rounded-sm bg-white hover:border-[#C2613D]/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#C2613D] font-bold mb-2.5 block">
                  Chapter 0{idx + 1}
                </span>
                <h3 className="text-lg font-serif text-[#1F3D26] mb-2.5 leading-snug">
                  {ch.title}
                </h3>
                <p className="text-xs font-body text-[#1E2522]/70 leading-relaxed">
                  {ch.description}
                </p>
              </div>
              <div className="pt-4 mt-5 border-t border-[#1F3D26]/5 flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#3D5247] font-bold">
                <BookOpen size={13} className="text-[#C2613D]" />
                Guided Exploration
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Companion Workbook Showcase Section */}
      <section id="workbook" className="py-24 bg-[#FAF6F0] border-y border-[#1F3D26]/10 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual: Workbook Cover */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative group max-w-sm w-full">
                <div className="absolute -inset-3 bg-[#C2613D]/15 rounded-2xl blur-xl opacity-70 group-hover:opacity-90 transition-opacity" />
                <div className="relative rounded-xl overflow-hidden shadow-2xl border border-[#1F3D26]/15 bg-white">
                  <img
                    src="/images/workbook-cover.webp"
                    alt="The Patterns We Love By - Companion Workbook by Sheri-Rae"
                    className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-[#1F3D26] text-white px-4 py-2.5 rounded-md shadow-lg border border-white/20">
                  <span className="text-[10px] uppercase tracking-widest text-[#D1AB76] font-bold block">Included Free</span>
                  <span className="text-xs font-serif font-bold">88-Page Companion Workbook</span>
                </div>
              </div>
            </motion.div>

            {/* Details & Structure */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C2613D]/10 border border-[#C2613D]/25 rounded-full">
                <BookOpen className="w-3.5 h-3.5 text-[#C2613D]" />
                <span className="text-[12px] uppercase tracking-[0.3em] font-bold text-[#C2613D]">
                  Companion Workbook
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#1F3D26] leading-tight">
                88 Pages of Self-Inquiry, Prompts &amp; Relational Mapping
              </h2>

              <p className="text-base sm:text-lg font-body text-[#1E2522]/80 leading-relaxed">
                Reading illuminates unconscious patterns; structured reflection helps you choose intentional connection. The official 88-page companion workbook is designed to be completed alongside each chapter, giving you dedicated space to examine your relationship history with curiosity rather than judgment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: 'Chapter-by-Chapter Guided Activities',
                    desc: 'Targeted self-reflections that move from recognizing familiar patterns to actively choosing conscious responses.',
                  },
                  {
                    title: 'My Relationship Learning Map',
                    desc: 'Examine the early messages, cultural models, and relationship experiences that shaped your definition of love.',
                  },
                  {
                    title: 'Needs vs. Wants Inventory',
                    desc: 'Distinguish between essential relationship needs, flexible wants, and unspoken expectations.',
                  },
                  {
                    title: 'Communication Preferences Guide',
                    desc: 'Practical tools to separate fact, feeling, and story when discussing disagreements and needs.',
                  },
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-white/90 border border-[#1F3D26]/10 rounded-sm space-y-1">
                    <h4 className="text-sm font-serif font-bold text-[#1F3D26] flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#C2613D]" />
                      {item.title}
                    </h4>
                    <p className="text-xs font-body text-[#1E2522]/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-body text-[#3D5247] font-semibold">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#C2613D]" /> Free downloadable companion for paperback &amp; digital readers
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#C2613D]" /> Formatted for digital PDF note-taking or printing at home
                </span>
              </div>

              <div className="pt-2">
                <a
                  href={WORKBOOK_DOWNLOAD_URL}
                  download="The-Patterns-We-Love-By-Companion-Workbook.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#1F3D26] text-white text-xs uppercase tracking-[0.22em] font-bold rounded-sm shadow hover:bg-[#2C5436] transition-all cursor-pointer"
                >
                  <Download size={15} />
                  Download Free Companion Workbook (PDF)
                </a>
              </div>
            </motion.div>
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

      {/* Purchase Section / Digital Edition & Stripe Checkout Card */}
      <section id="order" className="py-24 bg-[#1F3D26] text-white px-4 md:px-12">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[#D1AB76] text-[13px] uppercase tracking-[0.4em] font-bold block">
              Start Your Journey
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-white">
              Order Your Copy Today
            </h2>
            <p className="text-lg font-body text-white/70 max-w-xl mx-auto leading-relaxed">
              Begin exploring the patterns that shape your connections and step into conscious, fulfilling relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Sheri's Digital Edition | Instant Access Copy */}
            <div className="lg:col-span-7 p-8 sm:p-10 bg-white/10 border border-white/15 rounded-sm backdrop-blur-sm space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D1AB76]/20 border border-[#D1AB76]/35 rounded-full">
                <Tablet className="w-3.5 h-3.5 text-[#D1AB76]" />
                <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#D1AB76]">
                  Universal E-Reader Format
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif text-white">
                Digital Edition | Instant Access
              </h3>

              <p className="text-base font-body text-white/85 leading-relaxed">
                Enjoy The Patterns We Love By wherever life takes you. Available for immediate download in EPUB format, professionally formatted for a seamless reading experience across most popular e-readers, tablets, smartphones and compatible reading apps.
              </p>

              <p className="text-base font-body text-white/85 leading-relaxed">
                Adjust your text size, personalize your reading experience and explore at your own pace.
              </p>

              <div className="pt-4 border-t border-white/15 space-y-3">
                <p className="text-sm font-body text-[#D1AB76] font-semibold">
                  Compatible with Apple Books, Kobo, Google Play Books and Kindle (via Send to Kindle).
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {compatibleReaders.map((reader) => (
                    <span
                      key={reader}
                      className="px-3 py-1 bg-white/10 border border-white/15 rounded-full text-xs font-body text-white/90"
                    >
                      {reader}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Stripe Checkout Card */}
            <div className="lg:col-span-5">
              <div className="p-8 bg-white text-[#1E2522] rounded-sm shadow-2xl space-y-6 text-left">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#C2613D] font-bold block">
                      Digital Edition · Instant Access
                    </span>
                    <h3 className="text-2xl font-serif text-[#1F3D26] font-bold">
                      The Patterns We Love By
                    </h3>
                    <p className="text-xs text-[#1E2522]/60 mt-1">
                      By Sheri-Rae · EPUB + Companion Workbook PDF
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-baseline justify-end gap-1.5">
                      <span className="text-xs line-through text-[#1E2522]/40 font-body">{regularPrice}</span>
                      <span className="text-2xl font-serif font-bold text-[#1F3D26]">{price}</span>
                    </div>
                    <span className="inline-block px-2 py-0.5 bg-[#C2613D]/10 text-[#C2613D] text-[10px] font-bold uppercase tracking-wider rounded-sm mt-0.5">
                      Launch Special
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
                  <span className="text-xs text-[#1E2522]/60 font-body block mb-2">
                    Prefer a physical copy shipped to your door?
                  </span>
                  <a
                    href={amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-[#1F3D26] hover:text-[#C2613D] transition-colors cursor-pointer"
                  >
                    Order Paperback on Amazon · {paperbackPrice} <ArrowRight size={12} />
                  </a>
                </div>

                <p className="text-[11px] text-center text-[#1E2522]/50 font-body">
                  Secure 256-bit SSL encrypted checkout. Credit cards &amp; Apple Pay accepted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
