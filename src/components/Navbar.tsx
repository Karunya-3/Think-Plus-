import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "figma:asset/08f536c62c2bedb0f1573e5d9a805b9cb703fb66.png";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "home" },
    { name: "Courses", path: "courses" },
    { name: "Features", path: "features" },
    { name: "About", path: "about" },
    { name: "Contact", path: "contact" },
  ];

  const handleNavigation = (path: string) => {
    onNavigate(path);
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f23]/80 backdrop-blur-md border-b border-purple-900/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate("home")}
            data-hoverable
          >
            <img src={logo} alt="ThinkPlus Logo" className="h-8" />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`relative px-3 py-2 transition-colors ${
                  currentPage === item.path
                    ? "text-[#FF1654]"
                    : "text-gray-300 hover:text-[#FF1654]"
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                data-hoverable
              >
                {item.name}
                {currentPage === item.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF1654]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            className="hidden md:block px-6 py-2 bg-[#FF1654] text-white rounded-full hover:bg-[#E01145] transition-colors font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-hoverable
          >
            Get Started
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            data-hoverable
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-gray-900 border-b border-gray-800"
      >
        <div className="px-4 py-4 space-y-3">
          {navItems.map((item, index) => (
            <motion.button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === item.path
                  ? "bg-[#FF1654]/20 text-[#FF1654]"
                  : "text-gray-300 hover:bg-[#1a1a3e]"
              }`}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              data-hoverable
            >
              {item.name}
            </motion.button>
          ))}
          <motion.button
            className="w-full px-6 py-2 bg-[#FF1654] text-white rounded-full hover:bg-[#E01145] transition-colors font-semibold"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: navItems.length * 0.1 }}
            data-hoverable
          >
            Get Started
          </motion.button>
        </div>
      </motion.div>
    </motion.nav>
  );
}
