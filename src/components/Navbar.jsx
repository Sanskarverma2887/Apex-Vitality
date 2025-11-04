import React from "react";
import { motion } from "framer-motion";
void motion;
import ThemeToggle from "./ThemeToggle";
import { Link, useLocation } from "react-router-dom";
import { Home, Sparkles, Mail, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Enhanced Navbar component with proper routing, animations, and modern design
 * Uses Framer Motion for smooth transitions and shadcn/ui for consistent styling
 */
const NavBar = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/Features", label: "Features", icon: Sparkles },
    { path: "/Contact", label: "Contact", icon: Mail },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full h-full absolute"
    >
      {/* Main Navigation Bar */}
      <motion.nav
        className="flex fixed inset-x-0 mx-auto z-[5000] w-full px-4 sm:px-10 py-4 sm:py-6 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] items-center justify-center space-x-2 sm:space-x-4 bg-glass gradient-border backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Logo/Brand */}
        <Link
          to="/"
          className="absolute left-4 sm:left-10 flex items-center space-x-2 group"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"
          >
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </motion.div>
          <span className="hidden sm:block text-lg font-semibold text-foreground">
          Apex Vitality
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className="group relative flex flex-col justify-center items-center text-sm sm:text-md text-foreground"
              >
                <motion.span
                  className="flex items-center gap-1.5 !cursor-pointer px-3 py-1.5 rounded-md transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    color: active ? "hsl(var(--primary))" : undefined,
                  }}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </motion.span>
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-300"
                  initial={false}
                  animate={{
                    width: active ? "80%" : "0%",
                    opacity: active ? 1 : 0,
                  }}
                  whileHover={{ width: "80%", opacity: 1 }}
                />
              </Link>
            );
          })}
        </div>

        {/* Login Button */}
        <Link
          to="/Login"
          className="absolute right-4 sm:right-10"
        >
          <Button
            variant="outline"
            size="sm"
            className="group"
            asChild
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Log In</span>
            </motion.div>
          </Button>
        </Link>
      </motion.nav>

      {/* Theme Toggle Button */}
      <motion.div
        className="fixed gradient-border sm:right-12 bottom-8 right-8 z-[6000] w-12 h-12 bg-glass rounded-full flex items-center justify-center backdrop-blur-xl shadow-lg"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ThemeToggle />
      </motion.div>
    </motion.div>
  );
};

export default NavBar;
