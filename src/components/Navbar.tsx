import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-mtaani-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link to="/" className="font-display text-2xl text-mtaani-bone mix-blend-difference hover:text-mtaani-terracotta transition-colors z-50 relative">
          SERENITY MTAANI.
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 font-sans text-xs uppercase tracking-widest text-mtaani-bone/80 font-bold">
          <Link to="/about" className="hover:text-mtaani-bone transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-mtaani-terracotta hover:after:w-full after:transition-all">About</Link>
          <Link to="/stories" className="hover:text-mtaani-bone transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-mtaani-terracotta hover:after:w-full after:transition-all">Stories</Link>
          <Link to="/community" className="hover:text-mtaani-bone transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-mtaani-terracotta hover:after:w-full after:transition-all">Community</Link>
          <Link to="/journal" className="hover:text-mtaani-bone transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-mtaani-terracotta hover:after:w-full after:transition-all">Journal</Link>
          <Link to="/media" className="hover:text-mtaani-bone transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-mtaani-terracotta hover:after:w-full after:transition-all">Media</Link>
          <Link to="/wear" className="hover:text-mtaani-bone transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-mtaani-terracotta hover:after:w-full after:transition-all">Wear</Link>
          <Link to="/support" className="border border-mtaani-bone/20 px-4 py-2 hover:bg-mtaani-bone hover:text-mtaani-black transition-colors">Support</Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-mtaani-bone font-sans text-xs uppercase tracking-widest font-bold z-50 relative"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Nav */}
      <motion.nav
        initial={{ opacity: 0, pointerEvents: "none" }}
        animate={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "auto" : "none" }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-mtaani-black z-40 flex flex-col items-center justify-center gap-8 font-display text-4xl text-mtaani-bone lg:hidden"
      >
        <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-mtaani-terracotta transition-colors">Home</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-mtaani-terracotta transition-colors">About</Link>
        <Link to="/stories" onClick={() => setMenuOpen(false)} className="hover:text-mtaani-terracotta transition-colors">Stories</Link>
        <Link to="/community" onClick={() => setMenuOpen(false)} className="hover:text-mtaani-terracotta transition-colors">Community</Link>
        <Link to="/journal" onClick={() => setMenuOpen(false)} className="hover:text-mtaani-terracotta transition-colors">Journal</Link>
        <Link to="/media" onClick={() => setMenuOpen(false)} className="hover:text-mtaani-terracotta transition-colors">Media</Link>
        <Link to="/wear" onClick={() => setMenuOpen(false)} className="hover:text-mtaani-terracotta transition-colors">Wear</Link>
        <Link to="/support" onClick={() => setMenuOpen(false)} className="text-mtaani-olive hover:text-mtaani-bone transition-colors mt-4">Support</Link>
      </motion.nav>
    </motion.header>
  );
}
