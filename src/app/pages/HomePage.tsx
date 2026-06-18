import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, TrendingUp, Zap, Users, GraduationCap } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EmailSignup } from "../components/EmailSignup";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";
import { useEffect, useState } from "react";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

const courseStructuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Course",
        "name": "Advanced Digital Marketing",
        "provider": { "@type": "Organization", "name": "NextUp" },
        "duration": "8 weeks",
        "educationalLevel": "Intermediate",
      },
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Course",
        "name": "KNX Fundamentals",
        "provider": { "@type": "Organization", "name": "NextUp" },
        "duration": "6 weeks",
        "educationalLevel": "Beginner",
      },
    },
  ],
};

export function HomePage() {
  const reducedMotion = usePrefersReducedMotion();

  const motionProps = reducedMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 } };

  const viewProps = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay },
        };

  const heroScaleProps = reducedMotion
    ? {}
    : { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.6, delay: 0.2 } };

  const hoverProps = reducedMotion ? {} : { whileHover: { y: -4 } };

  return (
    <div className="w-full">
      <SEO
        title="NextUp - Digital Marketing & KNX Courses | Professional Training"
        description="Transform your career with expert-led Digital Marketing and KNX courses. Join 500+ professionals advancing their skills with NextUp."
        keywords="digital marketing courses, KNX training, professional development, online courses, marketing certification"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseStructuredData) }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-[#155079]">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div {...motionProps}>
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 uppercase"
                style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.02em" }}
              >
                Level Up Your Digital Future
              </h1>
              <p className="text-lg text-white/90 mb-8 max-w-xl">
                In a world that never stops evolving, you need a partner who is one step ahead. Master Digital Marketing and KNX technology with expert-led courses designed for professionals ready to advance their careers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#32a3a7] text-white rounded-lg hover:bg-[#2a8b8f] transition-colors uppercase tracking-wide"
                  style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem" }}
                >
                  Explore Courses
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#dae794] text-[#dae794] rounded-lg hover:bg-[#dae794] hover:text-[#155079] transition-colors uppercase tracking-wide"
                  style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem" }}
                >
                  Get Started
                </Link>
              </div>
            </motion.div>

            {/* Hero Image — no lazy loading on hero */}
            <motion.div {...heroScaleProps} className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#32a3a7]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Professional team collaborating on digital marketing"
                  width={1080}
                  height={810}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TrianglePattern color="#155079" opacity={0.03} density="light" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...viewProps()} className="text-center mb-16">
            <h2
              className="text-4xl sm:text-5xl font-bold text-[#155079] mb-4 uppercase"
              style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.02em" }}
            >
              Why Choose NextUp
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Industry-leading courses and solutions tailored for your success.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: GraduationCap, title: "Expert Instructors", description: "Learn from industry professionals with real-world experience" },
              { icon: Zap, title: "Practical Training", description: "Hands-on projects and real scenarios for immediate application" },
              { icon: TrendingUp, title: "Career Growth", description: "Certifications that boost your professional credentials" },
              { icon: Users, title: "Community", description: "Join a network of forward-thinking professionals" },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                {...viewProps(index * 0.1)}
                className="text-center bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-[#32a3a7]"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#155079] text-white rounded-2xl mb-4">
                  <feature.icon size={32} />
                </div>
                <h3
                  className="text-xl font-medium text-[#155079] mb-2 uppercase"
                  style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.02em" }}
                >
                  {feature.title}
                </h3>
                <p className="text-neutral-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-20 bg-gradient-to-br from-[#155079] to-[#1a6a9c] relative overflow-hidden">
        <TrianglePattern color="#dae794" opacity={0.06} density="medium" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2
                className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase"
                style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.02em" }}
              >
                Upcoming Courses
              </h2>
              <p className="text-lg text-white/90">Transform your skills with our expert-led programs.</p>
            </div>
            <Link
              to="/courses"
              className="hidden sm:inline-flex items-center text-[#dae794] hover:gap-2 transition-all uppercase tracking-wide"
              style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem" }}
            >
              View All
              <ArrowRight className="ml-1" size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Advanced Digital Marketing",
                category: "Marketing",
                duration: "8 weeks",
                level: "Intermediate",
                image: "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                title: "KNX Fundamentals",
                category: "Technology",
                duration: "6 weeks",
                level: "Beginner",
                image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjA5MjY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
              },
            ].map((course, index) => (
              <motion.div
                key={course.title}
                {...viewProps(index * 0.1)}
                {...hoverProps}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-4 border-[#32a3a7]"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    loading="lazy"
                    width={1080}
                    height={607}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span
                    className="inline-block px-3 py-1 bg-[#dae794] text-[#155079] text-sm rounded-full mb-3 uppercase tracking-wide"
                    style={{ fontFamily: "'Bebas Neue', cursive" }}
                  >
                    {course.category}
                  </span>
                  <h3
                    className="text-2xl font-medium text-[#155079] mb-2 uppercase"
                    style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.02em" }}
                  >
                    {course.title}
                  </h3>
                  <div className="flex gap-4 text-sm text-neutral-600">
                    <span>{course.duration}</span>
                    <span>•</span>
                    <span>{course.level}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <Link
            to="/courses"
            className="sm:hidden inline-flex items-center text-[#dae794] hover:gap-2 transition-all mt-8 uppercase tracking-wide"
            style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem" }}
          >
            View All Courses
            <ArrowRight className="ml-1" size={20} />
          </Link>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-[#32a3a7] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...viewProps()}>
            <h2
              className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase"
              style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: "0.02em" }}
            >
              Stay Updated
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Get the latest course announcements and industry insights delivered to your inbox.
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
