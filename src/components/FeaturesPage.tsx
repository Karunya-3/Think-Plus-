import { motion } from "motion/react";
import {
  Smartphone,
  Award,
  Clock,
  Users,
  Video,
  FileText,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import { AnimatedBackground } from "./AnimatedBackground";

export function FeaturesPage() {
  const features = [
    {
      icon: Video,
      title: "HD Video Content",
      description: "High-quality video lessons with crystal clear audio and visuals",
      color: "bg-[#FF1654]",
    },
    {
      icon: Smartphone,
      title: "Mobile Learning",
      description: "Learn on the go with our mobile app, available on iOS and Android",
      color: "bg-purple-500",
    },
    {
      icon: Award,
      title: "Certificates",
      description: "Earn recognized certificates upon course completion",
      color: "bg-green-500",
    },
    {
      icon: Clock,
      title: "Lifetime Access",
      description: "Access your courses anytime, anywhere, forever",
      color: "bg-[#FF1654]",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a community of learners and get help when you need it",
      color: "bg-[#FF1654]",
    },
    {
      icon: FileText,
      title: "Downloadable Resources",
      description: "Get access to downloadable PDFs, code files, and more",
      color: "bg-indigo-500",
    },
    {
      icon: MessageSquare,
      title: "Direct Messaging",
      description: "Message instructors directly for personalized guidance",
      color: "bg-teal-500",
    },
    {
      icon: CheckCircle,
      title: "Progress Tracking",
      description: "Track your learning progress with detailed analytics",
      color: "bg-red-500",
    },
  ];

  const benefits = [
    "Self-paced learning",
    "Expert instructors",
    "Interactive quizzes",
    "Real-world projects",
    "Money-back guarantee",
    "Regular updates",
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <AnimatedBackground />
      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="max-w-7xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-white mb-4">Powerful Features</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to succeed in your learning journey
          </p>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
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
                  scale: 1.05, 
                  boxShadow: "0 20px 40px rgba(255, 22, 84, 0.35)" 
                }}
                className="bg-[#1a1a3e]/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-900/30 hover:border-[#FF1654]/50 transition-all"
                data-hoverable
              >
                <motion.div
                  className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-4`}
                  whileHover={{ scale: 1.15, y: -5, boxShadow: "0 10px 25px rgba(236, 72, 153, 0.4)" }}
                  transition={{ duration: 0.3 }}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF1654] via-purple-600 to-[#E01145]"></div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/20 to-transparent"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -90, -180],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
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
              <h2 className="text-white mb-6">Why Students Love ThinkPlus</h2>
              <p className="text-white/80 mb-8">
                Our platform is designed with students in mind, offering the best learning
                experience possible.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-white"
                  >
                    <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                    <span>{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                data-hoverable
              >
                <div className="text-center mb-6">
                  <motion.div
                    className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Award className="w-10 h-10 text-[#FF1654]" />
                  </motion.div>
                  <h3 className="text-white mb-2">Premium Quality</h3>
                  <p className="text-white/80">
                    Trusted by over 50,000 students worldwide
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-white">500+</div>
                    <p className="text-white/80">Courses</p>
                  </div>
                  <div>
                    <div className="text-white">50K+</div>
                    <p className="text-white/80">Students</p>
                  </div>
                  <div>
                    <div className="text-white">4.8★</div>
                    <p className="text-white/80">Rating</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4">Experience the Difference</h2>
            <p className="text-gray-400">
              See how our platform can transform your learning experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Choose Course", desc: "Browse and select from 500+ courses" },
              { step: "02", title: "Start Learning", desc: "Access high-quality video lessons" },
              { step: "03", title: "Get Certified", desc: "Earn your certificate of completion" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <motion.div
                  className="bg-gradient-to-br from-[#FF1654]/20 to-purple-600/20 backdrop-blur-sm p-8 rounded-2xl border border-[#FF1654]/30 text-center"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.3 }}
                  data-hoverable
                >
                  <motion.div
                    className="text-[#FF6B95] mb-4 opacity-20"
                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {item.step}
                  </motion.div>
                  <h3 className="text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </motion.div>
                {index < 2 && (
                  <motion.div
                    className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#FF1654]/30"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
