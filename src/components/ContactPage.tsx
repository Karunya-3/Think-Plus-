import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { AnimatedBackground } from "./AnimatedBackground";
import { useState } from "react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "info@thinkpluseducation.com",
      color: "bg-[#FF1654]",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 98765 43210",
      color: "bg-green-500",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "A-Block, 2nd Floor, Education Complex, New Delhi, India 110001",
      color: "bg-purple-500",
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: "Mon - Sat: 9:00 AM - 7:00 PM",
      color: "bg-[#FF1654]",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
          <h1 className="text-white mb-4">Get in Touch with ThinkPlus</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have questions about our courses or need assistance? Our dedicated team is here to help you. 
            Reach out to us and we'll get back to you as soon as possible.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(255, 22, 84, 0.25)" }}
                transition={{ duration: 0.3 }}
                className="bg-[#1a1a3e]/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-900/30 text-center hover:border-[#FF1654]/50 transition-all"
                data-hoverable
              >
                <motion.div
                  className={`inline-flex items-center justify-center w-14 h-14 ${info.color} rounded-full mb-4`}
                  whileHover={{ scale: 1.15, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <info.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-white mb-2">{info.title}</h3>
                <p className="text-gray-400">{info.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-[#1a1a3e]/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-900/30">
                <h2 className="text-white mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-gray-300 mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF1654] transition-all placeholder-gray-400"
                      placeholder="John Doe"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-gray-300 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF1654] transition-all placeholder-gray-400"
                      placeholder="john@example.com"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-gray-300 mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF1654] transition-all placeholder-gray-400"
                      placeholder="How can we help?"
                      required
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-gray-300 mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF1654] transition-all resize-none placeholder-gray-400"
                      placeholder="Tell us more..."
                      required
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    className="w-full px-6 py-4 bg-[#FF1654] text-white rounded-lg hover:bg-[#E01145] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#FF1654]/30 font-semibold"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    data-hoverable
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-white mb-4">Let's Start a Conversation</h2>
                <p className="text-gray-400 mb-6">
                  Whether you're a student looking to enroll, a parent seeking information, or an educator 
                  interested in our programs, we're here to help. Reach out to us and let's discuss how 
                  ThinkPlus can support your educational journey.
                </p>
              </div>

              <motion.div
                className="bg-gradient-to-br from-[#FF1654] via-purple-600 to-[#E01145] p-8 rounded-2xl text-white border border-[#FF1654]/30 relative overflow-hidden"
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(255, 22, 84, 0.4)" }}
                data-hoverable
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <MessageSquare className="w-12 h-12 mb-4 relative z-10" />
                <h3 className="mb-3 relative z-10">Quick Response Guaranteed</h3>
                <p className="text-white/80 mb-4 relative z-10">
                  Our dedicated support team ensures prompt responses to all inquiries. We're committed 
                  to helping you within business hours.
                </p>
                <div className="flex items-center gap-2 text-white/90 relative z-10">
                  <Clock className="w-5 h-5" />
                  <span>Average response time: Within 24 hours</span>
                </div>
              </motion.div>

              <motion.div
                className="bg-[#1a1a3e]/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-900/30 hover:border-[#FF1654]/50 transition-all"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                data-hoverable
              >
                <h3 className="text-white mb-4">Course Enrollment</h3>
                <p className="text-gray-400 mb-4">
                  Interested in enrolling for our courses? Our admissions team can guide you through 
                  the process and help you choose the right program.
                </p>
                <motion.button
                  className="px-6 py-3 bg-[#FF1654] text-white rounded-lg hover:bg-[#E01145] transition-colors shadow-lg shadow-[#FF1654]/30 font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-hoverable
                >
                  Explore Courses
                </motion.button>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-purple-500/20 to-[#FF1654]/20 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/30"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                data-hoverable
              >
                <h3 className="text-white mb-3">Corporate Training</h3>
                <p className="text-gray-300 mb-4">
                  Looking to upskill your team? We offer customized corporate training programs 
                  tailored to your organization's needs.
                </p>
                <motion.button
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 shadow-lg shadow-purple-500/30"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-hoverable
                >
                  <MessageSquare className="w-5 h-5" />
                  Learn More
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1a1a3e]/50 backdrop-blur-sm h-96 rounded-2xl overflow-hidden relative border border-purple-900/30"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <MapPin className="w-16 h-16 text-[#FF1654] mx-auto mb-4" />
                </motion.div>
                <h3 className="text-white mb-2">Visit Our Campus</h3>
                <p className="text-gray-400 max-w-md mx-auto px-4">
                  A-Block, 2nd Floor, Education Complex<br />
                  New Delhi, India 110001
                </p>
                <motion.div 
                  className="mt-6"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button className="px-6 py-3 bg-[#FF1654] text-white rounded-lg hover:bg-[#E01145] transition-colors shadow-lg shadow-[#FF1654]/30 font-semibold">
                    Get Directions
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
