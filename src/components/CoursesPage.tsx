import { motion } from "motion/react";
import { Clock, Users, Star, BookOpen, Filter, Search } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { AnimatedBackground } from "./AnimatedBackground";
import { useState } from "react";

export function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Programming", "Business", "Design", "Marketing", "Data Science", "Languages"];

  const courses = [
    {
      title: "Complete Web Development Bootcamp",
      category: "Programming",
      instructor: "Dr. Angela Yu",
      rating: 4.8,
      students: 12500,
      duration: "40 hours",
      level: "Beginner",
      price: "$99",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGV8ZW58MXx8fHwxNzYyNDI2MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Master HTML, CSS, JavaScript, React, Node.js, and more",
    },
    {
      title: "Digital Marketing Mastery",
      category: "Marketing",
      instructor: "Neil Patel",
      rating: 4.9,
      students: 8900,
      duration: "25 hours",
      level: "Intermediate",
      price: "$79",
      image: "https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmd8ZW58MXx8fHwxNzYyMzgxMTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "SEO, Social Media, Content Marketing, and Analytics",
    },
    {
      title: "UI/UX Design Fundamentals",
      category: "Design",
      instructor: "Sarah Drasner",
      rating: 4.7,
      students: 15200,
      duration: "30 hours",
      level: "Beginner",
      price: "$89",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyMzQyMjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Learn design thinking, prototyping, and user research",
    },
    {
      title: "Business Strategy & Analytics",
      category: "Business",
      instructor: "Michael Porter",
      rating: 4.6,
      students: 6700,
      duration: "20 hours",
      level: "Advanced",
      price: "$69",
      image: "https://images.unsplash.com/photo-1587037325379-0b8807b41f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MXx8fHwxNzYyNDI3MjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Strategic planning, competitive analysis, and data-driven decisions",
    },
    {
      title: "Python for Data Science",
      category: "Data Science",
      instructor: "Andrew Ng",
      rating: 4.9,
      students: 18300,
      duration: "35 hours",
      level: "Intermediate",
      price: "$109",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGV8ZW58MXx8fHwxNzYyNDI2MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Data analysis, visualization, machine learning with Python",
    },
    {
      title: "Advanced Graphic Design",
      category: "Design",
      instructor: "Jessica Walsh",
      rating: 4.8,
      students: 9400,
      duration: "28 hours",
      level: "Advanced",
      price: "$94",
      image: "https://images.unsplash.com/photo-1568787613783-36e4112c16b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcHJlc2VudGF0aW9ufGVufDF8fHx8MTc2MjQyNzIyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Master Adobe Creative Suite and modern design principles",
    },
    {
      title: "Spanish Language Mastery",
      category: "Languages",
      instructor: "Maria Garcia",
      rating: 4.7,
      students: 11200,
      duration: "50 hours",
      level: "Beginner",
      price: "$59",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzYyMzQyMjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Conversational Spanish from beginner to advanced",
    },
    {
      title: "Full-Stack JavaScript",
      category: "Programming",
      instructor: "Brad Traversy",
      rating: 4.8,
      students: 14600,
      duration: "45 hours",
      level: "Intermediate",
      price: "$119",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGV8ZW58MXx8fHwxNzYyNDI2MDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "MERN stack development from scratch to deployment",
    },
    {
      title: "Financial Management",
      category: "Business",
      instructor: "Warren Buffett",
      rating: 4.9,
      students: 7800,
      duration: "22 hours",
      level: "Intermediate",
      price: "$84",
      image: "https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmd8ZW58MXx8fHwxNzYyMzgxMTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Corporate finance, investment analysis, and portfolio management",
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <AnimatedBackground />
      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#FF1654] to-[#E01145] relative">
        <motion.div
          className="max-w-7xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-white mb-4">Explore Our Courses</h1>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Discover courses designed by experts to help you achieve your learning goals
          </p>

          {/* Search Bar */}
          <motion.div
            className="max-w-2xl mx-auto relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-900/80 backdrop-blur-md border-b border-gray-800 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 overflow-x-auto">
            <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? "bg-[#FF1654] text-white shadow-lg shadow-[#FF1654]/50"
                    : "bg-[#1a1a3e] text-gray-300 hover:bg-[#252550]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-hoverable
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 text-gray-400">
            Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
          </div>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredCourses.map((course, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: "0 20px 40px rgba(255, 22, 84, 0.4)",
                  scale: 1.02
                }}
                className="bg-[#1a1a3e]/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-900/30 hover:border-[#FF1654]/50 transition-all"
                data-hoverable
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute top-4 right-4 bg-[#FF1654] text-white px-3 py-1 rounded-full shadow-lg">
                    {course.price}
                  </div>
                  <div className="absolute top-4 left-4 bg-[#0f0f23]/90 backdrop-blur-sm text-white px-3 py-1 rounded-full border border-purple-900/30">
                    {course.level}
                  </div>
                </div>

                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-[#FF1654]/20 text-[#FF6B95] rounded-full mb-3 border border-[#FF1654]/30">
                    {course.category}
                  </div>
                  <h3 className="text-white mb-2">{course.title}</h3>
                  <p className="text-gray-400 mb-3">{course.description}</p>
                  <p className="text-gray-500 mb-4">by {course.instructor}</p>

                  <div className="flex items-center justify-between text-gray-400 border-t border-purple-900/30 pt-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <motion.button
                    className="w-full mt-4 px-6 py-3 bg-[#FF1654] text-white rounded-lg hover:bg-[#E01145] transition-colors shadow-lg shadow-[#FF1654]/30 font-semibold"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-hoverable
                  >
                    Enroll Now
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredCourses.length === 0 && (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-600">Try adjusting your filters or search query</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF1654] via-purple-600 to-[#FF1654]"></div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-transparent via-[#FF1654]/30 to-transparent"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <BookOpen className="w-12 h-12 text-white mx-auto mb-4" />
          </motion.div>
          <motion.h2 
            className="text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Stay Updated
          </motion.h2>
          <motion.p 
            className="text-white/90 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Subscribe to our newsletter and get notified about new courses and special offers
          </motion.p>
          <motion.div 
            className="flex gap-4 max-w-md mx-auto flex-wrap justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 min-w-[250px] px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-white bg-white/20 backdrop-blur-sm text-white placeholder-white/70 border border-white/30"
            />
            <motion.button
              className="px-8 py-3 bg-white text-[#FF1654] rounded-full hover:bg-gray-100 transition-colors shadow-lg font-semibold"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 255, 255, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              data-hoverable
            >
              Subscribe
            </motion.button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
