import { motion } from "motion/react";
import { IMAGES } from "../constants.ts";

const STORIES = [
  {
    id: 1,
    category: "Healing",
    title: "The Weight We Carry",
    excerpt: "I spent years hiding the anxiety because I thought grinding meant suffocating in silence. The rooftops gave me space to breathe.",
    image: IMAGES.storyHealing,
  },
  {
    id: 2,
    category: "Identity",
    title: "Becoming Honest",
    excerpt: "Who are you when the noise stops? I had to unlearn the hustle to find my actual pulse.",
    image: IMAGES.portraitUrban,
  },
  {
    id: 3,
    category: "Community",
    title: "Brothers & Burdens",
    excerpt: "We talk about winning, but holding space for a brother who is losing is the realest thing you can do.",
    image: IMAGES.storyCommunity,
  }
];

export function Stories() {
  return (
    <section className="py-32 bg-mtaani-black text-mtaani-bone relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span className="text-mtaani-terracotta text-sm uppercase tracking-widest font-bold block mb-4">Emotional Archive</span>
          <h2 className="font-display text-5xl md:text-7xl">Voices of <br/> the Pulse.</h2>
        </div>
        <p className="max-w-sm text-mtaani-bone/60 text-sm leading-relaxed">
          Real stories from the streets. We hold space for the battles people do not see.
        </p>
      </div>

      {/* Horizontal scrolling wrapper conceptually, using flex wrap for now for responsiveness */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {STORIES.map((story, i) => (
          <motion.div 
            key={story.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="group cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-mtaani-gray mb-6">
              <div className="absolute inset-0 bg-mtaani-black/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
              <img 
                src={story.image} 
                alt={story.title} 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-mtaani-bone text-mtaani-black text-xs uppercase tracking-widest px-3 py-1 font-bold">
                  {story.category}
                </span>
              </div>
            </div>
            
            <h3 className="font-display text-3xl mb-4 group-hover:text-mtaani-terracotta transition-colors">{story.title}</h3>
            <p className="text-mtaani-bone/70 text-sm leading-relaxed italic border-l border-mtaani-olive pl-4">
              "{story.excerpt}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
