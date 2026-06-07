import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { IMAGES } from "../constants.ts";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-mtaani-black">
      {/* Cinematic Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-mtaani-black/40 z-10 mix-blend-multiply"></div>
        <img
          src={IMAGES.heroVideo}
          alt="Atmosphere"
          className="w-full h-full object-cover grayscale opacity-60"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        >
          <h1 className="font-display text-5xl md:text-8xl tracking-widest text-mtaani-bone uppercase">
            Healing happens
            <br />
            <span className="text-mtaani-olive">together.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
          className="mt-8 text-mtaani-bone/80 text-sm md:text-base tracking-widest uppercase font-medium max-w-lg"
        >
          A cultural wellness movement built for the battles people don't see.
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 text-mtaani-bone/50"
      >
        <span className="text-xs tracking-widest uppercase writing-vertical-rl">Scroll</span>
        <div className="w-[1px] h-12 bg-mtaani-bone/30 overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-full h-full bg-mtaani-bone"
          />
        </div>
      </motion.div>
    </section>
  );
}
