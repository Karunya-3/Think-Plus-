import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { CustomCursor } from "./components/CustomCursor";
import { HomePage } from "./components/HomePage";
import { CoursesPage } from "./components/CoursesPage";
import { FeaturesPage } from "./components/FeaturesPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "courses":
        return <CoursesPage />;
      case "features":
        return <FeaturesPage />;
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f23]">
      <CustomCursor />
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-[#0a0a1a] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="mb-4">ThinkPlus</h3>
              <p className="text-gray-400">
                Transforming education through technology and innovation.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentPage("home")} data-hoverable>Home</li>
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentPage("courses")} data-hoverable>Courses</li>
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentPage("about")} data-hoverable>About</li>
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setCurrentPage("contact")} data-hoverable>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors" data-hoverable>Help Center</li>
                <li className="hover:text-white cursor-pointer transition-colors" data-hoverable>FAQ</li>
                <li className="hover:text-white cursor-pointer transition-colors" data-hoverable>Privacy Policy</li>
                <li className="hover:text-white cursor-pointer transition-colors" data-hoverable>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Stay Connected</h4>
              <p className="text-gray-400 mb-4">
                Subscribe to our newsletter for updates
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-[#1a1a3e] text-white focus:outline-none focus:ring-2 focus:ring-[#FF1654]"
                />
                <button className="px-4 py-2 bg-[#FF1654] rounded-lg hover:bg-[#E01145] transition-colors shadow-lg shadow-[#FF1654]/30" data-hoverable>
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-purple-900/30 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ThinkPlus Education. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
