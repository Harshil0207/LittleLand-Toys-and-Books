import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { useState } from "react";
// Removed unused menubar imports
import { IoMenu, IoClose } from "react-icons/io5";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Map scroll position to background color
  const backgroundColor = useTransform(
    scrollY, // Scroll position
    [0, 200], // Input range (scrollY values)
    ["rgba(255, 255, 255, 1)", "rgba(255, 255, 255, 1)"] // Output range (colors)
  );

  // Map scroll position to text color

  const textColor2 = useTransform(
    scrollY, // Scroll position
    [0, 200], // Input range (scrollY values)
    ["rgba(131, 124, 251, 1)", "rgba(131, 124, 251, 1)"] // Output range (colors)
  );

  const textColor3 = useTransform(
    scrollY, // Scroll position
    [0, 200], // Input range (scrollY values)
    ["rgba(243, 157, 146, 1)", "rgba(243, 157, 146, 1)"] // Output range (colors)
  );

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.3,
      },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const menuItemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 },
  };

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/product/Toys", label: "Products" },
    // { path: "/how-it-works", label: "How It Works" },
    { path: "/plans", label: "Plans" },
    { path: "/about-us", label: "About" },
    { path: "/contact-us", label: "Contact" },
  ];

  return (
    <>
      <motion.header
        className="font-Sagobi fixed w-full top-0 left-0 z-10 shadow-sm"
        style={{
          backgroundColor,
          padding: "0px",
        }}
      >
        <div className="flex items-center justify-between px-4 lg:px-16 leading-[4.25rem] mx-auto">
          <motion.div
            className="flex gap-2 items-center justify-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={logo}
              alt="Little Land Logo"
              className="pt-2 w-28 sm:w-36"
            />
            <motion.h1 className="pt-2 xs:block">
              <motion.span style={{ color: textColor2 }}>
                Toys and Books
              </motion.span>{" "}
              <motion.span style={{ color: textColor3 }}>Library</motion.span>
            </motion.h1>
          </motion.div>

          {/* Mobile Menu */}
          <div className="block lg:hidden relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 focus:outline-none relative z-50"
            >
              {isMenuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
            </motion.button>

            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial="closed"
                  animate="open"
                  exit="closed"
                  variants={menuVariants}
                  className="fixed top-[4.25rem] left-0 w-full bg-white shadow-lg py-4 z-50"
                >
                  {navItems.map((item) => (
                    <motion.div
                      key={item.path}
                      variants={menuItemVariants}
                      className="px-4 py-2"
                    >
                      <Link
                        to={item.path}
                        className="block text-lg hover:text-red-400 baloo-2 font-weight-500 transition-colors duration-200"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Menu */}
          <motion.nav
            className="hidden lg:block"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ul className="flex space-x-8">
              {navItems.map((item) => (
                <motion.li
                  key={item.path}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={item.path}
                    className="hover:text-red-400 baloo-2 font-weight-500 text-lg transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        </div>
      </motion.header>
    </>
  );
}

export default Header;
