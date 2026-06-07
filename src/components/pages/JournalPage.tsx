import { motion } from "motion/react";
import { IMAGES } from "../../constants.ts";

const JOURNAL_ENTRIES = [
  {
    category: "Culture",
    title: "Oversized Silhouettes and Emotional Armor",
    excerpt: "Why the baggy clothes we wear aren't just fashion—they are a response to feeling exposed in a loud city.",
    date: "June 02, 2026",
    image: IMAGES.fashion
  },
  {
    category: "Mental Wellness",
    title: "The Anxiety of the 'Always On' Generation",
    excerpt: "Exploring the physiological toll of constant connectivity and how local youth are reclaiming silence.",
    date: "May 28, 2026",
    image: IMAGES.portraitUrban
  },
  {
    category: "Community",
    title: "Rooftops as Sanctuaries",
    excerpt: "How unused urban high-rises became the designated safe spaces for Nairobi's creative class to exhale.",
    date: "May 15, 2026",
    image: IMAGES.gathering
  }
];

export function JournalPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen text-mtaani-bone">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="font-display text-5xl md:text-8xl mb-4">The <span className="text-mtaani-rose">Journal.</span></h1>
        <p className="text-mtaani-bone/60 max-w-xl text-lg mb-16">Reflections, education, and deep dives into modern mental wellness and youth culture.</p>
        
        {/* Featured Journal Entry */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 border-b border-mtaani-bone/20 pb-20">
          <div className="aspect-[4/3] w-full overflow-hidden bg-mtaani-gray">
            <img 
              src={IMAGES.journalDoc} 
              alt="Featured Journal" 
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-700" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col justify-center items-start">
            <span className="text-[10px] uppercase tracking-widest text-mtaani-rose font-bold mb-4 block">Editorial Feature</span>
            <h2 className="font-display text-5xl md:text-6xl mb-6">Redefining Hustle: When Resting Becomes A Radical Act.</h2>
            <p className="text-mtaani-bone/70 text-lg leading-relaxed mb-8">
              We were raised on the idea that sleep is for the weak, and that grinding until you collapse is the only way to succeed. What happens when an entire generation decides they'd rather be healthy than hyped?
            </p>
            <button className="border border-mtaani-bone/20 px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-mtaani-bone hover:text-mtaani-black transition-colors">
              Read Article
            </button>
          </div>
        </div>

        {/* Journal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <article key={idx} className="group cursor-pointer flex flex-col">
              <div className="aspect-[3/4] w-full mb-6 overflow-hidden bg-mtaani-gray relative">
                 <img 
                   src={entry.image} 
                   alt={entry.title} 
                   className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                   referrerPolicy="no-referrer"
                 />
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-mtaani-bone/50">{entry.category}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-mtaani-bone/30">{entry.date}</span>
              </div>
              <h3 className="font-display text-3xl mb-4 group-hover:text-mtaani-rose transition-colors">{entry.title}</h3>
              <p className="text-mtaani-bone/70 text-sm leading-relaxed border-l border-mtaani-bone/20 pl-4">
                {entry.excerpt}
              </p>
            </article>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
