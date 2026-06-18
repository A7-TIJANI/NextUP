import { motion } from "motion/react";
import { Calendar, Clock, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";

export function CoursesPage() {
  const courses = [
    {
      title: "Advanced Digital Marketing",
      category: "Marketing",
      description: "Master SEO, social media marketing, content strategy, and analytics to drive business growth.",
      duration: "8 weeks",
      level: "Intermediate",
      startDate: "May 15, 2026",
      image: "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      highlights: ["SEO Strategy", "Social Media Marketing", "Content Creation", "Analytics & ROI"],
    },
    {
      title: "KNX Fundamentals",
      category: "Technology",
      description: "Learn the essentials of KNX technology for building automation and smart home systems.",
      duration: "6 weeks",
      level: "Beginner",
      startDate: "June 1, 2026",
      image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjA5MjY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
      highlights: ["KNX Protocol Basics", "System Design", "Programming", "Installation"],
    },
    {
      title: "Digital Marketing Masterclass",
      category: "Marketing",
      description: "Comprehensive program covering all aspects of modern digital marketing from strategy to execution.",
      duration: "12 weeks",
      level: "Advanced",
      startDate: "May 22, 2026",
      image: "https://images.unsplash.com/photo-1681949287382-052ea3954a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rkcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      highlights: ["Marketing Strategy", "Campaign Management", "Data Analysis", "Team Leadership"],
    },
    {
      title: "KNX Advanced Programming",
      category: "Technology",
      description: "Take your KNX skills to the next level with advanced programming and system integration.",
      duration: "8 weeks",
      level: "Advanced",
      startDate: "June 15, 2026",
      image: "https://images.unsplash.com/photo-1771765780945-c788a6ce4b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjA5MjY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
      highlights: ["Complex Systems", "Integration", "Troubleshooting", "Best Practices"],
    },
  ];

  return (
    <div className="w-full">
      <SEO
        title="Upcoming Courses - Digital Marketing & KNX Training | NextUp"
        description="Browse our upcoming Digital Marketing and KNX courses. Expert-led programs starting in May 2026. Beginner to advanced levels available."
        keywords="upcoming courses, digital marketing classes, knx certification, online training, professional courses 2026"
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
              Upcoming Courses
            </h1>
            <p className="text-xl text-white/90">
              Expert-led programs designed to accelerate your career and expand your skillset.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TrianglePattern color="#155079" opacity={0.03} density="light" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border-4 border-[#32a3a7]"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block px-3 py-1 bg-[#155079] text-white text-sm rounded-full uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                      {course.category}
                    </span>
                    <span className="inline-block px-3 py-1 bg-[#dae794] text-[#155079] text-sm rounded-full uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                      {course.level}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium text-[#155079] mb-3 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                    {course.title}
                  </h3>
                  <p className="text-neutral-600 mb-6">{course.description}</p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-neutral-600">
                      <Calendar size={18} className="text-[#32a3a7]" />
                      <span>Starts {course.startDate}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-neutral-600">
                      <Clock size={18} className="text-[#32a3a7]" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-neutral-600">
                      <BarChart3 size={18} className="text-[#32a3a7]" />
                      <span>{course.level} Level</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-[#155079] mb-3 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                      What you'll learn:
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {course.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="text-sm text-neutral-600 flex items-start gap-2"
                        >
                          <span className="text-[#32a3a7] mt-1">•</span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center w-full px-6 py-3 bg-[#155079] text-white rounded-lg hover:bg-[#0f3d5c] transition-colors uppercase tracking-wide"
                    style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.1rem' }}
                  >
                    Enroll Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#32a3a7] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Not Sure Which Course?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Contact us for a personalized consultation to find the perfect course for your goals.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#155079] text-white rounded-lg hover:bg-[#0f3d5c] transition-colors uppercase tracking-wide"
              style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.1rem' }}
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}