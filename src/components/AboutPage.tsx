import { motion } from "motion/react";
import { Target, Heart, Zap, Users, Award, BookOpen, Globe, Lightbulb } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { AnimatedBackground } from "./AnimatedBackground";

export function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To democratize education and make quality learning accessible to everyone, everywhere, empowering learners to achieve their dreams.",
    },
    {
      icon: Heart,
      title: "Student-Centered",
      description:
        "We put students first in everything we do, designing experiences that inspire, engage, and support lifelong learning.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "We constantly innovate to provide the best learning experience using cutting-edge technology and proven pedagogical methods.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Building a global community of learners who support and inspire each other to reach new heights.",
    },
  ];

  const achievements = [
    {
      icon: Award,
      title: "Award-Winning Platform",
      description: "Recognized as the Best Online Learning Platform 2024",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Students from over 120 countries worldwide",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Content",
      description: "500+ courses across multiple disciplines",
    },
    {
      icon: Lightbulb,
      title: "Expert Faculty",
      description: "200+ industry professionals and educators",
    },
  ];

  const team = [
    {
      name: "Dr. James Anderson",
      role: "CEO & Founder",
      bio: "Former educator with 20+ years in EdTech",
      image: "https://images.unsplash.com/photo-1568787613783-36e4112c16b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcHJlc2VudGF0aW9ufGVufDF8fHx8MTc2MjQyNzIyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Dr. Sarah Chen",
      role: "Chief Learning Officer",
      bio: "PhD in Education Technology from MIT",
      image: "https://images.unsplash.com/photo-1587037325379-0b8807b41f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MXx8fHwxNzYyNDI3MjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Michael Rodriguez",
      role: "Chief Technology Officer",
      bio: "Tech innovator and former Google engineer",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGV8ZW58MXx8fHwxNzYyNDI2MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Emma Thompson",
      role: "Head of Design",
      bio: "Award-winning UX designer and educator",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyMzQyMjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const stats = [
    { value: "2018", label: "Founded" },
    { value: "50K+", label: "Students" },
    { value: "120+", label: "Countries" },
    { value: "500+", label: "Courses" },
  ];

  const timeline = [
    { year: "2018", event: "ThinkPlus founded with a vision to transform online education" },
    { year: "2019", event: "Launched first 50 courses and reached 5,000 students" },
    { year: "2020", event: "Expanded globally, serving students in 50+ countries" },
    { year: "2021", event: "Introduced AI-powered personalized learning paths" },
    { year: "2022", event: "Reached 25,000 students and 250+ courses" },
    { year: "2023", event: "Launched mobile app and corporate training programs" },
    { year: "2024", event: "Named Best Online Learning Platform, 50K+ students" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <AnimatedBackground />
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              className="inline-block px-4 py-2 bg-[#FF1654]/20 text-[#FF1654] rounded-full mb-6 border border-[#FF1654]/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Our Story
            </motion.div>
            <h1 className="text-white mb-6">Transforming Education Through Innovation</h1>
            <p className="text-gray-400 max-w-3xl mx-auto">
              Since 2018, we've been on a mission to make quality education accessible to everyone, everywhere. 
              What started as a small team of passionate educators has grown into a global platform serving 
              students in over 120 countries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                className="text-center"
                whileHover={{ scale: 1.08, y: -5 }}
                data-hoverable
              >
                <motion.div
                  className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF1654] to-[#FF6B95] mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 backdrop-blur-sm relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4">Our Core Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do and define who we are
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(255, 22, 84, 0.35)" 
                }}
                className="bg-[#1a1a3e]/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-900/30 hover:border-[#FF1654]/50 transition-all text-center"
                data-hoverable
              >
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FF1654] to-purple-600 rounded-full mb-4 shadow-lg shadow-[#FF1654]/30"
                  whileHover={{ 
                    scale: 1.2, 
                    y: -5,
                    boxShadow: "0 0 30px rgba(255, 22, 84, 0.6)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4">Our Achievements</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Milestones that showcase our commitment to excellence in education
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(236, 72, 153, 0.35)" }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-[#FF1654]/20 to-purple-600/20 backdrop-blur-sm p-6 rounded-2xl border border-[#FF1654]/30 text-center"
                data-hoverable
              >
                <motion.div
                  className="inline-flex items-center justify-center w-14 h-14 bg-[#FF1654] rounded-full mb-4 shadow-lg shadow-[#FF1654]/50"
                  whileHover={{ scale: 1.15, boxShadow: "0 0 30px rgba(236, 72, 153, 0.8)" }}
                  transition={{ duration: 0.3 }}
                >
                  <achievement.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-white mb-2">{achievement.title}</h3>
                <p className="text-gray-400">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 backdrop-blur-sm relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4">Our Journey</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The milestones that shaped our path to becoming a leading EdTech platform
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#FF1654]/50 via-purple-500/50 to-[#FF1654]/50"></div>
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center mb-12 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                  <motion.div
                    className="bg-[#1a1a3e]/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-900/30 hover:border-[#FF1654]/50 transition-all"
                    whileHover={{ scale: 1.05 }}
                    data-hoverable
                  >
                    <div className="text-[#FF6B95] mb-2">{item.year}</div>
                    <p className="text-gray-300">{item.event}</p>
                  </motion.div>
                </div>
                <motion.div
                  className="w-4 h-4 bg-[#FF1654] rounded-full border-4 border-gray-900 shadow-lg shadow-[#FF1654]/50 z-10"
                  whileHover={{ scale: 1.5 }}
                />
                <div className="w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4">Meet Our Leadership Team</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Passionate educators and technologists working together to transform education
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="text-center"
                data-hoverable
              >
                <div className="relative mb-4 overflow-hidden rounded-2xl">
                  <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.4 }}>
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-square object-cover"
                    />
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[#FF1654]/90 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-6"
                    whileHover={{ opacity: 1 }}
                  >
                    <p className="text-white px-4">{member.bio}</p>
                  </motion.div>
                </div>
                <h3 className="text-white mb-1">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF1654] via-purple-600 to-[#E01145]"></div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/20 to-transparent"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-white mb-6">Our Vision for the Future</h2>
              <p className="text-white/80 mb-4">
                We envision a world where quality education knows no boundaries. Where every individual, 
                regardless of their location or background, has access to the tools and resources they 
                need to succeed.
              </p>
              <p className="text-white/80 mb-4">
                Through innovative technology, expert instruction, and a commitment to excellence, we're 
                building the future of education—one student at a time.
              </p>
              <p className="text-white/80">
                Join us on this journey to transform lives through learning and create a brighter future 
                for generations to come.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.div
                className="absolute -top-4 -left-4 w-72 h-72 bg-[#FF1654] rounded-full filter blur-3xl opacity-30"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-72 h-72 bg-purple-400 rounded-full filter blur-3xl opacity-30"
                animate={{ scale: [1.2, 1, 1.2] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjIzNTY1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Our vision"
                className="relative z-10 rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
