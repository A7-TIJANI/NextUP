import { motion } from "motion/react";
import { Linkedin, Mail } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";

export function TeamPage() {
  const team = [
    {
      name: "Sarah Mitchell",
      role: "Founder & CEO",
      bio: "15+ years in digital marketing with expertise in brand strategy and growth.",
      image: "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "James Rodriguez",
      role: "Head of KNX Training",
      bio: "Certified KNX instructor with over a decade of building automation experience.",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Emily Chen",
      role: "Digital Marketing Lead",
      bio: "Award-winning marketer specializing in SEO, content strategy, and analytics.",
      image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZyUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc2MDc0NDExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Michael Zhang",
      role: "Senior KNX Consultant",
      bio: "Expert in smart building solutions with international project experience.",
      image: "https://images.unsplash.com/photo-1681949287382-052ea3954a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMHdvcmtpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzc1OTk4NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Olivia Thompson",
      role: "Social Media Strategist",
      bio: "Creative storyteller with proven success in building engaged online communities.",
      image: "https://images.unsplash.com/photo-1758691737543-09a1b2b715fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZyUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc2MDc0NDExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "David Anderson",
      role: "Technical Director",
      bio: "Technology enthusiast focused on innovative solutions and system integration.",
      image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjA5MjY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  return (
    <div className="w-full">
      <SEO
        title="Our Team - Meet the NextUp Experts | NextUp"
        description="Meet the passionate experts behind NextUp. Our team of industry professionals is dedicated to your success and professional growth."
        keywords="nextup team, expert instructors, digital marketing professionals, knx trainers"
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
              Meet Our Team
            </h1>
            <p className="text-xl text-white/90">
              Passionate experts dedicated to your success and professional growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TrianglePattern color="#155079" opacity={0.03} density="light" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-lg border-4 border-[#32a3a7]">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-2xl font-medium text-[#155079] mb-1 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                  {member.name}
                </h3>
                <p className="text-sm text-[#32a3a7] mb-3 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>{member.role}</p>
                <p className="text-neutral-600 mb-4">{member.bio}</p>
                <div className="flex gap-3">
                  <button
                    className="p-2 rounded-lg border-2 border-[#155079] hover:bg-[#155079] hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </button>
                  <button
                    className="p-2 rounded-lg border-2 border-[#155079] hover:bg-[#155079] hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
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
              Join Our Team
            </h2>
            <p className="text-lg text-white/90 mb-8">
              We're always looking for passionate educators and industry experts to join NextUp.
            </p>
            <a
              href="mailto:upnext29@gmail.com"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#155079] text-white rounded-lg hover:bg-[#0f3d5c] transition-colors uppercase tracking-wide"
              style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.1rem' }}
            >
              View Open Positions
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}