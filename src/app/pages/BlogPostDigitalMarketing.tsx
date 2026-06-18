import { motion } from "motion/react";
import { Calendar, User, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EmailSignup } from "../components/EmailSignup";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";

export function BlogPostDigitalMarketing() {
  return (
    <div className="w-full">
      <SEO
        title="What is Digital Marketing? Your Complete Guide for 2026 | NextUp"
        description="Discover how digital marketing works, why it matters for your business, and the essential strategies you need to succeed in today's digital landscape."
        keywords="digital marketing, online marketing, SEO, social media marketing, content marketing, email marketing"
      />

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-[#155079] to-[#1a6a9c] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Back to Blog
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 text-sm text-white/70 mb-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>May 1, 2026</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>NextUp Team</span>
              </div>
              <span>•</span>
              <span>8 min read</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              What is Digital Marketing? Your Complete Guide for 2026
            </h1>

            <p className="text-xl text-white/90">
              Discover how digital marketing works, why it matters for your business, and the essential strategies you need to succeed in today's digital landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Digital Marketing Team"
              className="w-full aspect-[21/9] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-[#155079] mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Understanding Digital Marketing
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-6">
              In today's hyper-connected world, digital marketing has become the backbone of business growth. But what exactly is digital marketing, and why does every business—from startups to multinational corporations—invest heavily in it?
            </p>

            <p className="text-neutral-700 leading-relaxed mb-6">
              Digital marketing is the strategic use of online channels and digital technologies to promote products, services, and brands. Unlike traditional marketing methods, digital marketing allows businesses to reach their target audience where they spend most of their time: online.
            </p>

            <div className="bg-gradient-to-br from-[#32a3a7]/10 to-[#dae794]/10 p-6 rounded-2xl my-8 border-l-4 border-[#32a3a7]">
              <p className="text-lg text-[#155079] italic">
                "Digital marketing isn't just about being online—it's about being found, being relevant, and building meaningful connections with your audience in the digital space."
              </p>
            </div>

            <h2 className="text-3xl font-bold text-[#155079] mb-4 mt-10 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              The Core Pillars of Digital Marketing
            </h2>

            <div className="space-y-6 my-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-[#32a3a7] rounded-full flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Search Engine Optimization (SEO)
                  </h3>
                  <p className="text-neutral-700">
                    SEO is the art and science of getting your website to rank higher in search engine results. When potential customers search for products or services you offer, you want to be on the first page of Google. Effective SEO combines technical optimization, quality content, and strategic link building to increase organic visibility.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-[#32a3a7] rounded-full flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Social Media Marketing
                  </h3>
                  <p className="text-neutral-700">
                    With over 4.9 billion social media users worldwide, platforms like Instagram, Facebook, LinkedIn, and TikTok offer unprecedented access to your target audience. Social media marketing builds brand awareness, fosters community, and drives engagement through compelling content and strategic advertising.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-[#32a3a7] rounded-full flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Content Marketing
                  </h3>
                  <p className="text-neutral-700">
                    Content is king in the digital realm. Content marketing involves creating valuable, relevant content—blogs, videos, infographics, podcasts—that attracts and retains your target audience. Great content establishes your authority, builds trust, and guides potential customers through their buyer's journey.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-[#32a3a7] rounded-full flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Email Marketing
                  </h3>
                  <p className="text-neutral-700">
                    Despite being one of the oldest digital channels, email marketing delivers the highest ROI—averaging $42 for every $1 spent. Strategic email campaigns nurture leads, drive conversions, and maintain customer relationships through personalized, targeted messaging.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-[#32a3a7] rounded-full flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Pay-Per-Click Advertising (PPC)
                  </h3>
                  <p className="text-neutral-700">
                    PPC advertising on platforms like Google Ads and Meta Ads allows you to place targeted ads in front of your ideal customers and only pay when they click. With precise targeting and measurable results, PPC delivers immediate visibility and quick wins.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-[#32a3a7] rounded-full flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Analytics & Data-Driven Strategy
                  </h3>
                  <p className="text-neutral-700">
                    What sets digital marketing apart from traditional marketing is measurability. Every click, view, and conversion can be tracked. Tools like Google Analytics provide insights that help you understand your audience, measure campaign performance, and continuously optimize your strategy.
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#155079] mb-4 mt-10 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Why Digital Marketing Matters in 2026
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-6">
              The digital landscape has evolved dramatically. Today's consumers research online before making purchasing decisions, spend hours daily on social media, and expect personalized experiences. Businesses that don't have a strong digital presence are invisible to the majority of their potential customers.
            </p>

            <p className="text-neutral-700 leading-relaxed mb-6">
              Digital marketing levels the playing field. A small business with a smart digital strategy can compete with industry giants. It's cost-effective, measurable, and allows for real-time adjustments—making it the most efficient way to grow your business in the modern era.
            </p>

            <h2 className="text-3xl font-bold text-[#155079] mb-4 mt-10 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Getting Started: Your Digital Marketing Journey
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-6">
              Whether you're a business owner looking to grow your brand or a professional wanting to break into this exciting field, understanding digital marketing is essential. The good news? You don't need to master everything at once.
            </p>

            <p className="text-neutral-700 leading-relaxed mb-6">
              Start by identifying which channels your target audience uses most. Build a foundation in SEO and content marketing. Then gradually expand into social media, email, and paid advertising. The key is to remain consistent, test continuously, and always focus on providing value to your audience.
            </p>
          </div>

          {/* CTA Section */}
          <div className="mt-12 bg-gradient-to-br from-[#155079] to-[#1a6a9c] rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            <TrianglePattern color="#ffffff" opacity={0.05} density="light" />

            <div className="relative text-center">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                Ready to Master Digital Marketing?
              </h3>
              <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
                Join our comprehensive 8-week Digital Marketing Course starting June 1st. Learn from industry experts and transform your career or business with practical, actionable strategies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/courses"
                  className="inline-block px-8 py-4 bg-[#dae794] text-[#155079] rounded-full hover:bg-[#c9d683] transition-colors uppercase tracking-wide shadow-lg"
                  style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.2rem' }}
                >
                  View Course Details
                </Link>
                <Link
                  to="/contact"
                  className="inline-block px-8 py-4 bg-white/10 text-white border-2 border-white rounded-full hover:bg-white/20 transition-colors uppercase tracking-wide"
                  style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.2rem' }}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-br from-[#32a3a7] to-[#2a8b8f] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
            Stay Updated with Digital Marketing Insights
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Get the latest trends, tips, and strategies delivered to your inbox.
          </p>
          <div className="flex justify-center">
            <EmailSignup variant="light" />
          </div>
        </div>
      </section>
    </div>
  );
}
