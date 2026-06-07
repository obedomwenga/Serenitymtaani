import { motion } from "motion/react";
import { IMAGES } from "../../constants.ts";

export function About() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen text-mtaani-bone">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="font-display text-5xl md:text-8xl mb-8">About <span className="text-mtaani-terracotta">Serenity.</span></h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <div>
            <p className="text-lg leading-relaxed mb-6">
              Serenity Mtaani exists to break the stigma around mental health in modern African youth culture. We believe healing happens in the open, on the streets, and on the rooftops where we find our pulse.
            </p>
            <p className="text-lg leading-relaxed">
              We are a cultural wellness organization using fashion, storytelling, creativity, and community to normalize conversations around emotional well-being.
            </p>
          </div>
          <div className="aspect-[4/3] bg-mtaani-gray">
             <img src={IMAGES.portraitUrban} className="w-full h-full object-cover grayscale" alt="About Serenity" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
