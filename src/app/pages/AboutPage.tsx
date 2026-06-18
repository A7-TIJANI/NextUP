import { motion } from "motion/react";
import { Target, Heart, Lightbulb } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";

export function AboutPage() {
  return (
    <div className="w-full">
      <SEO
        title="About NextUp - Our Mission & Team | NextUp"
        description="Learn about NextUp's mission to empower professionals with cutting-edge Digital Marketing and KNX training. Meet our expert team and discover our values."
        keywords="about nextup, digital marketing training company, knx education, professional development team"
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
              About NextUp
            </h1>
            <p className="text-xl text-white/90">
              In a world that never stops evolving, you need a partner who is one step ahead. We're on a mission to empower professionals with the skills and knowledge needed to thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TrianglePattern color="#155079" opacity={0.03} density="light" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-[#155079] mb-6 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                Our Story
              </h2>
              <p className="text-lg text-neutral-600 mb-4">
                NextUp was founded with a simple belief: that quality education and innovative marketing solutions should be accessible to everyone looking to advance their career.
              </p>
              <p className="text-lg text-neutral-600 mb-4">
                We combine the power of knowledge with marketing creativity. Whether you are an individual looking to develop your skills, or a company looking for innovative advertising solutions... we are here to create your future.
              </p>
              <p className="text-lg text-neutral-600">
                Our team of industry experts brings decades of combined experience, ensuring that every course and solution we deliver meets the highest standards of quality and relevance.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#32a3a7]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZyUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc2MDc0NDExfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="NextUp team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-[#32a3a7] to-[#2a8b8f] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.06} density="medium" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Our Values
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Excellence",
                description: "We're committed to delivering the highest quality education and services, constantly raising the bar for what's possible.",
              },
              {
                icon: Heart,
                title: "Integrity",
                description: "We believe in transparency, honesty, and building lasting relationships based on trust and mutual respect.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "We stay ahead of industry trends, bringing cutting-edge knowledge and techniques to our students and clients.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-[#dae794] hover:shadow-2xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#155079] text-white rounded-2xl mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-medium text-[#155079] mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                  {value.title}
                </h3>
                <p className="text-neutral-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#155079] relative overflow-hidden">
        <TrianglePattern color="#dae794" opacity={0.06} density="medium" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Students Trained" },
              { value: "50+", label: "Companies Served" },
              { value: "15+", label: "Expert Instructors" },
              { value: "95%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#dae794] mb-2" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                  {stat.value}
                </div>
                <div className="text-white/80 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '0.95rem' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}