import { motion } from "motion/react";
import { IMAGES } from "../constants.ts";

export function Capsule() {
  return (
    <section className="py-32 bg-mtaani-black text-mtaani-bone relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center mb-20">
        <span className="text-mtaani-terracotta text-sm uppercase tracking-widest font-bold block mb-4">Edition 01</span>
        <h2 className="font-display text-5xl md:text-7xl mb-6">Emotional Armor.</h2>
        <p className="max-w-xl text-mtaani-bone/70 text-base leading-relaxed">
          The clothing is not about hype. It's identity. Designed for the battles people don't see. Oversized comfort to hold you when the city gets loud.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[3/4] bg-mtaani-gray group cursor-pointer overflow-hidden"
        >
          <img 
            src={IMAGES.capsule} 
            alt="Capsule piece" 
            className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-mtaani-black/90 to-transparent">
            <h3 className="font-display text-3xl">The HeavyWeight <br/> Hoodie</h3>
            <p className="text-xs uppercase tracking-widest text-mtaani-bone/50 mt-2">View Details</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[3/4] bg-mtaani-gray group cursor-pointer overflow-hidden mt-0 md:mt-16"
        >
          <img 
            src={IMAGES.fashion} 
            alt="Capsule detail" 
            className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-mtaani-black/90 to-transparent">
            <h3 className="font-display text-3xl">Signature <br/> Overshirt</h3>
            <p className="text-xs uppercase tracking-widest text-mtaani-bone/50 mt-2">View Details</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
