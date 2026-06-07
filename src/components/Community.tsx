import { motion } from "motion/react";
import { IMAGES } from "../constants.ts";

export function Community() {
  return (
    <section className="py-24 md:py-40 bg-mtaani-olive text-mtaani-bone relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" style={{
        backgroundImage: `url(${IMAGES.texture})`, 
        backgroundSize: 'cover'
      }}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
        
        <div className="lg:col-span-5 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-square bg-mtaani-black p-4 relative"
          >
            <img 
              src={IMAGES.gathering} 
              alt="Community Gathering" 
              className="w-full h-full object-cover sepia-[0.2]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-mtaani-terracotta text-mtaani-black p-6 font-display text-2xl rotate-3 shadow-xl">
              SAFE SPACES.
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl mb-8"
          >
            NOT JUST <br/> A SCENE. <span className="text-mtaani-black">A SANCTUARY.</span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-mtaani-bone/80 mb-12"
          >
            <p>
              We host healing circles, creative workshops, sound sessions, and walks. It's about breaking bread and breaking stigmas together in the city.
            </p>
            <ul className="space-y-3 font-medium uppercase tracking-wider text-xs border-l border-mtaani-black/20 pl-4">
              <li>— Rooftop Gatherings</li>
              <li>— Sound Healing</li>
              <li>— Creative Vents</li>
              <li>— Mental Health Workshops</li>
            </ul>
          </motion.div>

          <motion.button 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.5, duration: 0.8 }}
            className="bg-mtaani-bone text-mtaani-black px-8 py-4 font-sans uppercase tracking-widest text-xs font-bold w-fit hover:bg-mtaani-black hover:text-mtaani-bone transition-colors"
          >
            Join The Community
          </motion.button>
        </div>

      </div>
    </section>
  );
}
