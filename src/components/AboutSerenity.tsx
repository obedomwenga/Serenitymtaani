import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function AboutSerenity() {
  return (
    <section className="py-32 md:py-48 bg-mtaani-bone text-mtaani-black relative overflow-hidden torn-edge-top">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight">
              KINDNESS CAN
              <br />
              <span className="text-mtaani-terracotta">SAVE LIVES.</span>
            </h2>
            <div className="mt-8 w-12 h-1 bg-mtaani-olive"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="text-lg md:text-xl font-medium leading-relaxed max-w-lg">
              Serenity Mtaani is a cultural wellness organization using fashion, storytelling, creativity, and community to normalize conversations around emotional well-being.
            </p>
            <button className="mt-12 group flex items-center gap-4 text-mtaani-black font-sans uppercase tracking-widest text-sm font-bold w-fit">
              <span className="border-b border-mtaani-black pb-1">Our Story</span>
              <span className="w-8 h-8 rounded-full border border-mtaani-black flex items-center justify-center group-hover:bg-mtaani-black group-hover:text-mtaani-bone transition-colors">
                <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
