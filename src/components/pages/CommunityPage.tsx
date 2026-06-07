import { motion } from "motion/react";
import { IMAGES } from "../../constants.ts";

const EVENTS = [
  { date: "JUN 12", title: "Rooftop Healing Circle", time: "18:00 - 20:00", location: "NBO Central" },
  { date: "JUN 18", title: "Creative Vent & Paint", time: "14:00 - 17:00", location: "The Warehouse" },
  { date: "JUN 25", title: "Silent Walk", time: "06:00 - 08:00", location: "City Forest Trails" },
];

export function CommunityPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen text-mtaani-bone flex flex-col gap-24">
      
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="font-display text-5xl md:text-8xl mb-4">Our <span className="text-mtaani-olive">Community.</span></h1>
        <p className="text-mtaani-bone/60 max-w-xl text-lg mb-16">Find your people. Healing circles, creative workshops, and safe spaces across the city.</p>
        
        <div className="aspect-[21/9] bg-mtaani-gray relative overflow-hidden group">
           <div className="absolute inset-0 bg-mtaani-black/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
           <img src={IMAGES.gathering} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out" alt="Community" referrerPolicy="no-referrer" />
           <div className="absolute bottom-8 left-8 z-20">
             <span className="bg-mtaani-olive text-mtaani-bone text-[10px] uppercase tracking-widest px-3 py-1 font-bold mb-3 inline-block">Active Chapter</span>
             <h2 className="font-display text-4xl text-mtaani-bone">Nairobi Central</h2>
           </div>
        </div>
      </motion.div>

      {/* Events */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12"
      >
        <div className="lg:col-span-4">
          <h2 className="font-display text-5xl mb-6">Upcoming <br/> Spaces.</h2>
          <p className="text-mtaani-bone/60 text-sm leading-relaxed mb-8">
            Our events are intimate, intentional, and entirely safe. Come as you are. No expectations, no pressure.
          </p>
          <div className="flex gap-4">
            <button className="bg-mtaani-bone text-mtaani-black px-6 py-3 font-sans uppercase tracking-widest text-[10px] font-bold hover:bg-mtaani-terracotta transition-colors">
              Host A Space
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4">
          {EVENTS.map((evt, idx) => (
            <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between border border-mtaani-bone/10 p-6 md:p-8 hover:bg-mtaani-bone/5 transition-colors group">
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 mb-6 md:mb-0">
                <div className="font-display text-3xl text-mtaani-olive w-20">{evt.date}</div>
                <div>
                  <h3 className="font-display text-2xl mb-1 group-hover:text-mtaani-bone/80 transition-colors">{evt.title}</h3>
                  <div className="font-sans text-[10px] uppercase tracking-widest text-mtaani-bone/50 flex gap-4">
                    <span>{evt.time}</span>
                    <span className="text-mtaani-bone/20">|</span>
                    <span>{evt.location}</span>
                  </div>
                </div>
              </div>
              <button className="border-b border-mtaani-bone pb-1 text-[10px] uppercase tracking-widest font-bold self-start md:self-auto hover:text-mtaani-terracotta hover:border-mtaani-terracotta transition-colors whitespace-nowrap">
                RSVP Now
              </button>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
}
