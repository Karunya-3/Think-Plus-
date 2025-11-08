import { motion } from "motion/react";
import { BookOpen, Users, Award, TrendingUp, ArrowRight, Play, GraduationCap, Globe, Star, Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { AnimatedBackground } from "./AnimatedBackground";

export function HomePage() {
  const stats = [
    { icon: Users, value: "50K+", label: "Active Students" },
    { icon: BookOpen, value: "500+", label: "Courses" },
    { icon: Globe, value: "120+", label: "Countries" },
    { icon: Award, value: "95%", label: "Success Rate" },
  ];

  const features = [
    {
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of experience",
      image: "https://images.unsplash.com/photo-1568787613783-36e4112c16b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcHJlc2VudGF0aW9ufGVufDF8fHx8MTc2MjQyNzIyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Interactive Learning",
      description: "Engage with hands-on projects and real-world scenarios",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyMzQyMjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Flexible Schedule",
      description: "Learn at your own pace, anytime and anywhere",
      image: "https://images.unsplash.com/photo-1587037325379-0b8807b41f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MXx8fHwxNzYyNDI3MjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const programs = [
    {
      title: "K-12 Education",
      description: "Comprehensive curriculum aligned with national standards for grades K-12",
      icon: GraduationCap,
      courses: "200+ Courses",
    },
    {
      title: "Professional Development",
      description: "Upskill and advance your career with industry-recognized certifications",
      icon: TrendingUp,
      courses: "150+ Programs",
    },
    {
      title: "Test Preparation",
      description: "Expert guidance for SAT, ACT, GRE, GMAT, and competitive exams",
      icon: Award,
      courses: "50+ Test Prep",
    },
    {
      title: "Language Learning",
      description: "Master new languages with interactive lessons and native speakers",
      icon: Globe,
      courses: "30+ Languages",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Professional",
      content: "ThinkPlus transformed my career. The courses are well-structured and the instructors are incredibly knowledgeable. I landed my dream job within 3 months of completing the program!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Software Developer",
      content: "The hands-on projects and real-world applications made all the difference. I went from zero coding knowledge to building my own applications in just 6 months.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Student",
      content: "As a high school student, ThinkPlus helped me excel in my studies and prepare for college. The flexible schedule allowed me to learn at my own pace.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <AnimatedBackground />
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-block px-4 py-2 bg-[#FF1654]/20 text-[#FF6B95] rounded-full mb-6 border border-[#FF1654]/30"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                #1 Online Learning Platform
              </motion.div>
              <motion.h1
                className="text-white mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Empowering Learners
                <span className="block text-[#FF1654]">Worldwide</span>
              </motion.h1>
              <motion.p
                className="text-gray-400 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Join thousands of students achieving their educational goals through our comprehensive online learning platform. Expert-led courses, interactive content, and personalized learning paths designed for success.
              </motion.p>
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  className="px-8 py-3 bg-[#FF1654] text-white rounded-full flex items-center gap-2 hover:bg-[#E01145] transition-colors shadow-lg shadow-[#FF1654]/50 font-semibold"
                  whileHover={{ scale: 1.05, x: 5, boxShadow: "0 0 30px rgba(255, 22, 84, 0.8)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  data-hoverable
                >
                  Start Learning Free <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  className="px-8 py-3 border-2 border-[#FF1654] text-[#FF6B95] rounded-full flex items-center gap-2 hover:bg-[#FF1654]/10 transition-colors"
                  whileHover={{ scale: 1.05, borderColor: "rgba(255, 22, 84, 1)", boxShadow: "0 0 20px rgba(255, 22, 84, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  data-hoverable
                >
                  <Play className="w-5 h-5" /> Watch Demo
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div
                className="absolute -top-4 -left-4 w-72 h-72 bg-[#FF1654]/20 rounded-full filter blur-3xl"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-72 h-72 bg-purple-500/20 rounded-full filter blur-3xl"
                animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjIzNTY1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students learning"
                className="relative z-10 rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-[#FF1654]/10 to-purple-900/20"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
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
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FF1654] to-purple-600 rounded-full mb-4 shadow-lg shadow-[#FF1654]/30"
                  whileHover={{ 
                    scale: 1.2, 
                    y: -5,
                    boxShadow: "0 0 30px rgba(255, 22, 84, 0.6)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div 
                  className="text-white"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {stat.value}
                </motion.div>
                <motion.p 
                  className="text-gray-400"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                >
                  {stat.label}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/50 backdrop-blur-sm relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4">Our Programs</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive learning solutions for every stage of your educational journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(236, 72, 153, 0.3)" }}
                transition={{ duration: 0.3 }}
                className="bg-[#1a1a3e]/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-900/30 hover:border-[#FF1654]/50 transition-all"
                data-hoverable
              >
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-[#FF1654] to-[#E01145] rounded-lg flex items-center justify-center mb-4"
                  whileHover={{ scale: 1.15, boxShadow: "0 0 20px rgba(255, 22, 84, 0.6)" }}
                  transition={{ duration: 0.3 }}
                >
                  <program.icon className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-white mb-2">{program.title}</h3>
                <p className="text-gray-400 mb-4">{program.description}</p>
                <div className="text-[#FF6B95]">{program.courses}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4">Why Choose ThinkPlus?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover the features that make our platform the best choice for online learning
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-[#1a1a3e]/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-900/30 hover:border-[#FF1654]/50 transition-all"
                data-hoverable
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.4 }}>
                    <ImageWithFallback
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
                <div className="p-6">
                  <h3 className="text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF1654] via-purple-600 to-[#E01145]"></div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/30 to-transparent"
          animate={{
            scale: [1, 1.5, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-[#FF1654]/20 rounded-full filter blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-white mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Student Success Stories
            </motion.h2>
            <motion.p 
              className="text-white/90 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Hear from our students about their transformative learning experiences
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.15,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(255, 255, 255, 0.2)"
                }}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:border-white/40 transition-all"
                data-hoverable
              >
                <Quote className="w-10 h-10 text-[#FF6B95] mb-4" />
                <p className="text-white mb-6">{testimonial.content}</p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <div>
                  <div className="text-white">{testimonial.name}</div>
                  <p className="text-[#FF6B95]">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
