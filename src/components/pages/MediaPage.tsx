import { motion } from "motion/react";
import { IMAGES } from "../../constants.ts";
import { Play } from "lucide-react";

const MEDIA_CONTENT = [
  { type: "Podcast", title: "Tape 01: The Sound of Anxiety", duration: "45 Min" },
  { type: "Short Film", title: "Concrete Sanctuaries", duration: "12 Min" },
  { type: "Interview", title: "Creative Resilience w/ Muthoni", duration: "25 Min" },
];

export function MediaPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen text-mtaani-bone">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="font-display text-5xl md:text-8xl mb-4">Visual <span className="text-mtaani-rose">Culture.</span></h1>
        <p className="text-mtaani-bone/60 max-w-xl text-lg mb-16">Documentaries, campaigns, and creative sessions exploring the intersection of youth and healing.</p>
        
        {/* Featured Main Video */}
        <div className="aspect-[21/9] bg-mtaani-gray mb-12 relative overflow-hidden flex items-center justify-center cursor-pointer group rounded-sm">
           <img src={IMAGES.heroVideo} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity grayscale" alt="Media" referrerPolicy="no-referrer" />
           <div className="absolute inset-0 bg-gradient-to-t from-mtaani-black via-transparent to-transparent"></div>
           
           <div className="relative z-10 w-24 h-24 bg-mtaani-bone rounded-full flex items-center justify-center mix-blend-screen group-hover:scale-110 transition-transform shadow-2xl">
              <Play className="w-10 h-10 text-mtaani-black ml-2" />
           </div>

           <div className="absolute bottom-10 left-10 z-20">
             <span className="bg-mtaani-terracotta text-mtaani-black text-[10px] uppercase tracking-widest px-3 py-1 font-bold mb-3 inline-block">Official Documentary</span>
             <h2 className="font-display text-4xl md:text-6xl text-mtaani-bone">The Pulse of The Street.</h2>
           </div>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {MEDIA_CONTENT.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="aspect-[16/9] bg-mtaani-gray relative overflow-hidden mb-4 rounded-sm">
                <img src={IMAGES.street} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700 grayscale" referrerPolicy="no-referrer"/>
                <div className="absolute bottom-3 right-3 bg-mtaani-black/80 px-2 py-1 text-[10px] tracking-widest font-bold font-sans backdrop-blur-sm">
                  {item.duration}
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-mtaani-rose mb-1 block">{item.type}</span>
              <h3 className="font-display text-2xl group-hover:text-mtaani-bone/80 transition-colors">{item.title}</h3>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
