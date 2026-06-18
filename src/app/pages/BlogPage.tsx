import { motion } from "motion/react";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EmailSignup } from "../components/EmailSignup";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";

export function BlogPage() {
  const posts = [
    {
      title: "What is Digital Marketing? Your Complete Guide for 2026",
      excerpt: "Discover how digital marketing works, why it matters for your business, and the essential strategies you need to succeed in today's digital landscape.",
      date: "May 1, 2026",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "8 min read",
      slug: "what-is-digital-marketing",
    },
    {
      title: "New Course Alert: Master Digital Marketing in 8 Weeks",
      excerpt: "Join our upcoming comprehensive digital marketing course starting June 1st. Learn SEO, social media, content marketing, analytics, and more from industry experts.",
      date: "April 28, 2026",
      category: "Courses",
      image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjA5MjY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "6 min read",
      slug: "digital-marketing-course-announcement",
    },
    {
      title: "5 Essential Skills Every Digital Marketer Needs",
      excerpt: "Master these core competencies to excel in your digital marketing career.",
      date: "April 5, 2026",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "6 min read",
    },
    {
      title: "Getting Started with KNX: A Beginner's Guide",
      excerpt: "Everything you need to know before embarking on your KNX learning journey.",
      date: "April 1, 2026",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1771765780945-c788a6ce4b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjA5MjY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "8 min read",
    },
    {
      title: "Success Stories: How Our Students Are Transforming Their Careers",
      excerpt: "Real stories from NextUp graduates who are making waves in their industries.",
      date: "March 28, 2026",
      category: "Success Stories",
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZyUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc2MDc0NDExfDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "10 min read",
    },
    {
      title: "The ROI of Professional Development in 2026",
      excerpt: "Why investing in your education is the best decision you can make this year.",
      date: "March 25, 2026",
      category: "Career",
      image: "https://images.unsplash.com/photo-1681949287382-052ea3954a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      readTime: "5 min read",
    },
  ];

  return (
    <div className="w-full">
      <SEO
        title="Blog & News - Industry Insights & Updates | NextUp"
        description="Stay updated with the latest digital marketing trends, KNX technology insights, and professional development tips from the NextUp team."
        keywords="digital marketing blog, knx news, industry insights, marketing trends, technology updates"
      />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#155079] to-[#1a6a9c] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Blog & News
            </h1>
            <p className="text-xl text-white/90">
              Insights, updates, and industry trends from the NextUp team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-white relative overflow-hidden">
        <TrianglePattern color="#155079" opacity={0.03} density="light" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={`/blog/${posts[0].slug}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-[#155079] to-[#1a6a9c] rounded-3xl overflow-hidden relative cursor-pointer"
            >
              <TrianglePattern color="#ffffff" opacity={0.05} density="light" />

              <div className="grid grid-cols-1 lg:grid-cols-2 relative">
                <div className="aspect-[4/3] lg:aspect-auto">
                  <ImageWithFallback
                    src={posts[0].image}
                    alt={posts[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-[#dae794] text-[#155079] text-sm rounded-full mb-4 w-fit uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Featured
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                    {posts[0].title}
                  </h2>
                  <p className="text-lg text-white/90 mb-6">
                    {posts[0].excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-white/70 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{posts[0].date}</span>
                    </div>
                    <span>•</span>
                    <span>{posts[0].readTime}</span>
                  </div>
                  <div className="inline-flex items-center text-[#dae794] hover:gap-2 transition-all group uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.1rem' }}>
                    Read Article
                    <ArrowRight className="ml-1 group-hover:ml-2 transition-all" size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12 bg-white relative overflow-hidden">
        <TrianglePattern color="#155079" opacity={0.03} density="light" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post, index) => (
              <Link key={post.title} to={post.slug ? `/blog/${post.slug}` : "#"}>
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer border-4 border-[#32a3a7]"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-[#dae794] text-[#155079] text-sm rounded-full mb-3 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                      {post.category}
                    </span>
                    <h3 className="text-xl font-medium text-[#155079] mb-2 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                      {post.title}
                    </h3>
                    <p className="text-neutral-600 mb-4 text-sm">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-neutral-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} className="text-[#32a3a7]" />
                        <span>{post.date}</span>
                      </div>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-br from-[#32a3a7] to-[#2a8b8f] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Never Miss an Update
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Subscribe to get the latest articles and industry insights delivered to your inbox.
            </p>
            <div className="flex justify-center">
              <EmailSignup variant="light" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}