import { motion } from "motion/react";
import { IMAGES } from "../../constants.ts";
import { ArrowDownRight } from "lucide-react";

export function WearPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen text-mtaani-bone">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="border-b border-mtaani-bone/10 pb-16 mb-16">
        <h1 className="font-display text-5xl md:text-8xl mb-4">Emotional <span className="text-mtaani-terracotta">Armor.</span></h1>
        <p className="text-mtaani-bone/60 max-w-xl text-lg mb-8">
          Not just streetwear. Identity and comfort designed for the battles people don't see. We wear our healing.
        </p>
        <div className="flex gap-4">
          <span className="text-[10px] uppercase tracking-widest border border-mtaani-bone/20 px-3 py-1 text-mtaani-bone/50">100% Cotton</span>
          <span className="text-[10px] uppercase tracking-widest border border-mtaani-bone/20 px-3 py-1 text-mtaani-bone/50">Made in KE</span>
        </div>
      </motion.div>

      {/* Featured Product */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32">
        <div className="lg:col-span-7 bg-mtaani-gray aspect-[4/5] relative overflow-hidden group">
           <img src={IMAGES.capsule} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-in-out" alt="Wear" referrerPolicy="no-referrer" />
        </div>
        
        <div className="lg:col-span-5 flex flex-col justify-center">
           <div className="flex justify-between items-end mb-6">
             <h2 className="font-display text-4xl md:text-5xl">The Heavyweight<br/>Hoodie</h2>
             <span className="font-display text-2xl text-mtaani-bone/60">Kes 4,500</span>
           </div>
           
           <p className="text-mtaani-bone/70 text-sm leading-relaxed mb-8 border-l border-mtaani-terracotta pl-4 border-l-2">
             "Oversized to hold you when the city gets loud."<br/><br/>
             This piece was designed as a physical safe space. Made with dense, ultra-soft French terry to provide a feeling of containment and comfort during high-anxiety days.
           </p>

           <div className="flex gap-4 mb-12">
             {["S", "M", "L", "XL"].map((sz) => (
               <button key={sz} className="w-12 h-12 border border-mtaani-bone/20 flex items-center justify-center font-sans text-xs hover:border-mtaani-bone hover:bg-mtaani-bone/5 transition-colors">
                 {sz}
               </button>
             ))}
           </div>

           <button className="bg-mtaani-bone text-mtaani-black px-8 py-5 font-sans uppercase tracking-widest text-[10px] font-bold hover:bg-mtaani-terracotta transition-colors flex items-center justify-between w-full">
             <span>Support & Acquire</span>
             <ArrowDownRight className="w-4 h-4" />
           </button>
        </div>
      </div>

      {/* Secondary Product */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
           <div className="flex justify-between items-end mb-6">
             <h2 className="font-display text-4xl md:text-5xl">Signature<br/>Overshirt</h2>
             <span className="font-display text-2xl text-mtaani-bone/60">Kes 5,200</span>
           </div>
           
           <p className="text-mtaani-bone/70 text-sm leading-relaxed mb-8 border-l border-mtaani-olive pl-4 border-l-2">
             Structured yet relaxed. A reminder to stand tall even when you're carrying a lot. Features utility pockets and an oversized boxy fit.
           </p>

           <div className="flex gap-4 mb-12">
             {["M", "L", "XL"].map((sz) => (
               <button key={sz} className="w-12 h-12 border border-mtaani-bone/20 flex items-center justify-center font-sans text-xs hover:border-mtaani-bone hover:bg-mtaani-bone/5 transition-colors">
                 {sz}
               </button>
             ))}
           </div>

           <button className="border border-mtaani-bone/40 text-mtaani-bone px-8 py-5 font-sans uppercase tracking-widest text-[10px] font-bold hover:bg-mtaani-bone hover:text-mtaani-black transition-colors flex items-center justify-between w-full">
             <span>Support & Acquire</span>
             <ArrowDownRight className="w-4 h-4" />
           </button>
        </div>

        <div className="lg:col-span-7 bg-mtaani-gray aspect-[4/5] relative overflow-hidden group order-1 lg:order-2">
           <img src={IMAGES.fashion} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-in-out" alt="Wear" referrerPolicy="no-referrer" />
        </div>
      </div>

    </div>
  );
}
