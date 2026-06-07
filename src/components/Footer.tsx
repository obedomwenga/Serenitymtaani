import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { IMAGES } from "../constants.ts";

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden">
      
      {/* SECTION 7 - Final Emotional CTA */}
      <section className="bg-mtaani-terracotta text-mtaani-black py-40 px-6 overflow-hidden relative flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{
          backgroundImage: `url(${IMAGES.texture})`, 
          backgroundSize: 'cover'
        }}></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h2 className="font-display text-4xl md:text-6xl lg:text-8xl tracking-tight mb-8">
            Be part of a generation <br/>
            choosing <span className="text-mtaani-bone mix-blend-difference">healing.</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <Link to="/community" className="bg-mtaani-black text-mtaani-bone px-8 py-4 font-sans uppercase tracking-widest text-xs font-bold hover:bg-mtaani-bone hover:text-mtaani-black transition-colors">
              Join Community
            </Link>
            <Link to="/stories" className="bg-transparent border border-mtaani-black text-mtaani-black px-8 py-4 font-sans uppercase tracking-widest text-xs font-bold hover:bg-mtaani-black hover:text-mtaani-bone transition-colors">
              Share Your Story
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Actual Site Footer */}
      <section className="bg-mtaani-black text-mtaani-bone pt-24 pb-8 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 pb-16 border-b border-mtaani-bone/10">
          <div>
            <h3 className="font-display text-5xl mb-4 text-mtaani-bone/50">SERENITY<br/>MTAANI.</h3>
            <p className="text-xs font-sans tracking-widest uppercase text-mtaani-bone/40 max-w-xs leading-relaxed">
              A digital sanctuary for healing, culture, and community. Based in Nairobi.
            </p>
          </div>

          <nav className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-8 font-sans text-xs uppercase tracking-widest font-bold text-mtaani-bone/60">
            <div className="flex flex-col gap-3">
              <span className="text-mtaani-terracotta mb-2">Space</span>
              <Link to="/" className="hover:text-mtaani-bone transition-colors">Home</Link>
              <Link to="/about" className="hover:text-mtaani-bone transition-colors">About</Link>
              <Link to="/" className="hover:text-mtaani-bone transition-colors">Manifesto</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-mtaani-terracotta mb-2">Engage</span>
              <Link to="/stories" className="hover:text-mtaani-bone transition-colors">Stories</Link>
              <Link to="/community" className="hover:text-mtaani-bone transition-colors">Community</Link>
              <Link to="/events" className="hover:text-mtaani-bone transition-colors">Events</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-mtaani-terracotta mb-2">Read</span>
              <Link to="/journal" className="hover:text-mtaani-bone transition-colors">Journal</Link>
              <Link to="/media" className="hover:text-mtaani-bone transition-colors">Media</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-mtaani-terracotta mb-2">Store</span>
              <Link to="/wear" className="hover:text-mtaani-bone transition-colors">Wear</Link>
              <Link to="/support" className="hover:text-mtaani-bone transition-colors">Support</Link>
            </div>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-sans tracking-widest text-mtaani-bone/30">
          <p>© {new Date().getFullYear()} SERENITY MTAANI. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-mtaani-bone transition-colors">Instagram</a>
            <a href="#" className="hover:text-mtaani-bone transition-colors">Youtube</a>
            <a href="#" className="hover:text-mtaani-bone transition-colors">Twitter</a>
          </div>
        </div>
      </section>

    </footer>
  );
}
