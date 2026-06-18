import { motion } from "motion/react";
import { Calendar, User, ArrowLeft, CheckCircle2, Clock, Target, Award, Users } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EmailSignup } from "../components/EmailSignup";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";

export function BlogPostCourseAnnouncement() {
  return (
    <div className="w-full">
      <SEO
        title="New Course: Master Digital Marketing in 8 Weeks | NextUp"
        description="Join our comprehensive digital marketing course starting June 1st. Learn SEO, social media, content marketing, analytics, and more from industry experts."
        keywords="digital marketing course, online marketing training, SEO course, social media marketing course, marketing certification"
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
            <div className="inline-block px-4 py-2 bg-[#dae794] text-[#155079] rounded-full mb-4 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
              New Course Alert
            </div>

            <div className="flex items-center gap-4 text-sm text-white/70 mb-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>April 28, 2026</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>NextUp Team</span>
              </div>
              <span>•</span>
              <span>6 min read</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Master Digital Marketing in 8 Weeks
            </h1>

            <p className="text-xl text-white/90">
              Your fast-track to becoming a digital marketing professional. Starting June 1st, 2026.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjA5MjY4MXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Digital Marketing Course"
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
              The Digital Marketing Revolution is Here
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-6">
              The demand for skilled digital marketers has never been higher. Businesses of all sizes are competing for attention in the digital space, and they need professionals who can navigate this complex landscape with confidence and expertise.
            </p>

            <p className="text-neutral-700 leading-relaxed mb-6">
              That's why we're thrilled to announce our most comprehensive course yet: <strong>Master Digital Marketing in 8 Weeks</strong>. This intensive, practical program is designed to take you from beginner to job-ready professional in just two months.
            </p>

            <div className="bg-gradient-to-br from-[#dae794]/20 to-[#32a3a7]/10 p-8 rounded-2xl my-8 border-4 border-[#32a3a7]">
              <h3 className="text-2xl font-bold text-[#155079] mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                Course Overview
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Calendar className="text-[#32a3a7] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-[#155079]">Start Date</p>
                    <p className="text-neutral-600">June 1, 2026</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="text-[#32a3a7] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-[#155079]">Duration</p>
                    <p className="text-neutral-600">8 Weeks Intensive</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="text-[#32a3a7] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-[#155079]">Format</p>
                    <p className="text-neutral-600">Live Online + Self-Paced</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="text-[#32a3a7] flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-medium text-[#155079]">Certification</p>
                    <p className="text-neutral-600">Industry-Recognized Certificate</p>
                  </div>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#155079] mb-4 mt-10 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              What You'll Master
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-6">
              This isn't just theory—it's hands-on training that mirrors real-world scenarios. By the end of this course, you'll have a complete digital marketing toolkit and the confidence to execute successful campaigns.
            </p>

            <div className="space-y-6 my-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#155079] to-[#32a3a7] rounded-lg flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Week 1-2: Digital Marketing Foundations & SEO Mastery
                  </h3>
                  <p className="text-neutral-700">
                    Start with the fundamentals of digital marketing strategy, customer journey mapping, and buyer personas. Then dive deep into SEO—keyword research, on-page optimization, technical SEO, and link building strategies that actually work in 2026.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#155079] to-[#32a3a7] rounded-lg flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Week 3-4: Social Media Marketing & Content Creation
                  </h3>
                  <p className="text-neutral-700">
                    Master Instagram, Facebook, LinkedIn, TikTok, and X (Twitter). Learn platform algorithms, content strategies, community management, and influencer marketing. Create compelling content that drives engagement and conversions—from copywriting to visual design.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#155079] to-[#32a3a7] rounded-lg flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Week 5-6: Paid Advertising & Email Marketing
                  </h3>
                  <p className="text-neutral-700">
                    Launch profitable campaigns on Google Ads, Meta Ads, and LinkedIn Ads. Learn campaign setup, audience targeting, ad creative, bidding strategies, and optimization. Build high-converting email marketing campaigns with automation, segmentation, and personalization.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#155079] to-[#32a3a7] rounded-lg flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Week 7-8: Analytics, Strategy & Real-World Project
                  </h3>
                  <p className="text-neutral-700">
                    Master Google Analytics 4, conversion tracking, and data interpretation. Build comprehensive digital marketing strategies and present them professionally. Complete a capstone project—create and execute a complete digital marketing campaign for a real or simulated business.
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#155079] mb-4 mt-10 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Why Choose NextUp?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="bg-neutral-50 p-6 rounded-2xl border-2 border-[#32a3a7]/20">
                <Users className="text-[#32a3a7] mb-3" size={32} />
                <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                  Learn from Industry Experts
                </h3>
                <p className="text-neutral-700 text-sm">
                  Our instructors are working professionals with proven track records in digital marketing. Learn from their real-world experience, not just textbook theory.
                </p>
              </div>

              <div className="bg-neutral-50 p-6 rounded-2xl border-2 border-[#32a3a7]/20">
                <Target className="text-[#32a3a7] mb-3" size={32} />
                <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                  Hands-On Learning
                </h3>
                <p className="text-neutral-700 text-sm">
                  Every module includes practical assignments. You'll build a portfolio of real campaigns and projects that demonstrate your skills to potential employers or clients.
                </p>
              </div>

              <div className="bg-neutral-50 p-6 rounded-2xl border-2 border-[#32a3a7]/20">
                <Award className="text-[#32a3a7] mb-3" size={32} />
                <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                  Industry-Recognized Certification
                </h3>
                <p className="text-neutral-700 text-sm">
                  Graduate with a NextUp Digital Marketing Certificate that validates your skills and stands out to employers in the competitive job market.
                </p>
              </div>

              <div className="bg-neutral-50 p-6 rounded-2xl border-2 border-[#32a3a7]/20">
                <CheckCircle2 className="text-[#32a3a7] mb-3" size={32} />
                <h3 className="text-xl font-bold text-[#155079] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                  Lifetime Access & Support
                </h3>
                <p className="text-neutral-700 text-sm">
                  Get lifetime access to course materials, updates, and our exclusive alumni community. Continue learning long after graduation with ongoing support.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#155079] mb-4 mt-10 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Who Should Enroll?
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-4">
              This course is perfect for:
            </p>

            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-[#32a3a7] flex-shrink-0 mt-1" size={20} />
                <span className="text-neutral-700"><strong>Career Changers</strong> looking to break into the high-demand digital marketing field</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-[#32a3a7] flex-shrink-0 mt-1" size={20} />
                <span className="text-neutral-700"><strong>Business Owners</strong> who want to take control of their marketing and grow their business</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-[#32a3a7] flex-shrink-0 mt-1" size={20} />
                <span className="text-neutral-700"><strong>Marketing Professionals</strong> seeking to update their skills for the modern digital landscape</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-[#32a3a7] flex-shrink-0 mt-1" size={20} />
                <span className="text-neutral-700"><strong>Freelancers</strong> who want to offer digital marketing services to clients</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-[#32a3a7] flex-shrink-0 mt-1" size={20} />
                <span className="text-neutral-700"><strong>Recent Graduates</strong> looking to gain practical, marketable skills</span>
              </li>
            </ul>

            <div className="bg-gradient-to-br from-[#155079] to-[#1a6a9c] p-8 rounded-2xl my-8 relative overflow-hidden">
              <TrianglePattern color="#ffffff" opacity={0.05} density="light" />

              <div className="relative">
                <h3 className="text-2xl font-bold text-white mb-3 uppercase" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                  Early Bird Special - Limited Time Only!
                </h3>
                <p className="text-white/90 mb-4">
                  Enroll before May 15th and save 30% on the course fee. Plus, get exclusive access to our bonus module: "AI-Powered Marketing Tools for 2026."
                </p>
                <p className="text-[#dae794] text-2xl font-bold">
                  Only 20 spots available at this price!
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#155079] mb-4 mt-10 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Transform Your Future, Starting June 1st
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-6">
              Digital marketing skills open doors. Whether you want to land a high-paying job, grow your business, or start a freelance career, this course gives you the knowledge and portfolio to make it happen.
            </p>

            <p className="text-neutral-700 leading-relaxed mb-6">
              Don't wait for the perfect moment—create it. Join hundreds of successful NextUp graduates who have transformed their careers and businesses through the power of digital marketing.
            </p>

            <p className="text-neutral-700 leading-relaxed mb-6">
              The next 8 weeks could change everything. Are you ready?
            </p>
          </div>

          {/* CTA Section */}
          <div className="mt-12 bg-gradient-to-br from-[#32a3a7] to-[#2a8b8f] rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            <TrianglePattern color="#ffffff" opacity={0.05} density="light" />

            <div className="relative text-center">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                Secure Your Spot Today
              </h3>
              <p className="text-lg text-white/90 mb-2">
                <strong>Course Starts:</strong> June 1, 2026
              </p>
              <p className="text-lg text-white/90 mb-6">
                <strong>Early Bird Deadline:</strong> May 15, 2026
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/courses"
                  className="inline-block px-8 py-4 bg-[#dae794] text-[#155079] rounded-full hover:bg-[#c9d683] transition-colors uppercase tracking-wide shadow-lg"
                  style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.3rem' }}
                >
                  Enroll Now - Save 30%
                </Link>
                <Link
                  to="/contact"
                  className="inline-block px-8 py-4 bg-white/10 text-white border-2 border-white rounded-full hover:bg-white/20 transition-colors uppercase tracking-wide"
                  style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.3rem' }}
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-br from-[#155079] to-[#1a6a9c] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
            Get Free Digital Marketing Tips
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Subscribe for exclusive insights, course updates, and industry trends.
          </p>
          <div className="flex justify-center">
            <EmailSignup variant="light" />
          </div>
        </div>
      </section>
    </div>
  );
}
