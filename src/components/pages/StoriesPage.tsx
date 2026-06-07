import { motion } from "motion/react";
import { useState } from "react";
import { IMAGES } from "../../constants.ts";
import { Quote } from "lucide-react";

const ARCHIVED_STORIES = [
  {
    id: 1,
    category: "Healing",
    title: "The Weight We Carry",
    excerpt: "I spent years hiding the anxiety because I thought grinding meant suffocating in silence. The rooftops gave me space to breathe.",
    author: "Anonymous",
    image: IMAGES.storyHealing,
  },
  {
    id: 2,
    category: "Identity",
    title: "Becoming Honest",
    excerpt: "Who are you when the noise stops? I had to unlearn the hustle to find my actual pulse. It's a slow process.",
    author: "K.M.",
    image: IMAGES.portraitUrban,
  },
  {
    id: 3,
    category: "Community",
    title: "Brothers & Burdens",
    excerpt: "We talk about winning, but holding space for a brother who is losing is the realest thing you can do. Let's talk about the lows.",
    author: "Anonymous",
    image: IMAGES.storyCommunity,
  },
  {
    id: 4,
    category: "Burnout",
    title: "Exhaustion isn't a Badge",
    excerpt: "I used to wear my sleep deprivation like a medal. Until my body forced me to stop. Rest is revolution.",
    author: "S. Lee",
    image: IMAGES.texture,
  }
];

export function StoriesPage() {
  const [activeTab, setActiveTab] = useState<"read" | "share">("read");

  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen text-mtaani-bone flex flex-col">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="font-display text-5xl md:text-8xl mb-4">The <span className="text-mtaani-terracotta">Stories.</span></h1>
        <p className="text-mtaani-bone/60 max-w-xl text-lg mb-12">
          An emotional archive of our battles, victories, and stillness. You are not alone.
        </p>
        
        {/* Navigation Tabs */}
        <div className="flex gap-8 border-b border-mtaani-bone/20 mb-12 font-sans uppercase tracking-widest text-sm font-bold">
          <button 
            onClick={() => setActiveTab("read")}
            className={`pb-4 transition-colors relative ${activeTab === "read" ? "text-mtaani-terracotta" : "text-mtaani-bone/50 hover:text-mtaani-bone"}`}
          >
            Read Archive
            {activeTab === "read" && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-mtaani-terracotta" />}
          </button>
          <button 
            onClick={() => setActiveTab("share")}
            className={`pb-4 transition-colors relative ${activeTab === "share" ? "text-mtaani-terracotta" : "text-mtaani-bone/50 hover:text-mtaani-bone"}`}
          >
            Share Your Story
            {activeTab === "share" && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-mtaani-terracotta" />}
          </button>
        </div>
      </motion.div>

      {/* READ ARCHIVE */}
      {activeTab === "read" && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
        >
          {ARCHIVED_STORIES.map((story) => (
            <article key={story.id} className="group relative flex flex-col gap-6">
              <div className="aspect-[4/3] w-full overflow-hidden bg-mtaani-gray relative">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-mtaani-bone text-mtaani-black text-[10px] uppercase tracking-widest px-3 py-1 font-bold">
                    {story.category}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-display text-4xl mb-4 group-hover:text-mtaani-terracotta transition-colors">{story.title}</h3>
                <div className="flex gap-4">
                  <Quote className="w-6 h-6 text-mtaani-olive flex-shrink-0" />
                  <p className="text-mtaani-bone/80 text-base leading-relaxed italic">
                    "{story.excerpt}"
                  </p>
                </div>
                <div className="mt-6 font-sans text-xs uppercase tracking-widest text-mtaani-bone/40">
                  — {story.author}
                </div>
                
                {/* Emotional Reactions */}
                <div className="flex gap-4 mt-8">
                  <button className="text-[10px] uppercase tracking-widest border border-mtaani-bone/20 px-3 py-2 hover:bg-mtaani-olive hover:border-mtaani-olive transition-colors text-mtaani-bone/70">
                    I relate
                  </button>
                  <button className="text-[10px] uppercase tracking-widest border border-mtaani-bone/20 px-3 py-2 hover:bg-mtaani-terracotta hover:border-mtaani-terracotta transition-colors text-mtaani-bone/70">
                    Thank you
                  </button>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      )}

      {/* SHARE YOUR STORY FLOW */}
      {activeTab === "share" && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto w-full bg-mtaani-bone/5 p-8 md:p-12 border border-mtaani-bone/10"
        >
          <div className="text-center mb-10">
            <h2 className="font-display text-4xl mb-4">Your Voice Is Safe Here.</h2>
            <p className="text-mtaani-bone/60 text-sm leading-relaxed">
              We don't need your real name. We just need your truth. Share what you've been carrying, anonymously or publicly.
            </p>
          </div>

          <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs uppercase tracking-widest text-mtaani-olive font-bold">Category / Mood</label>
              <select className="bg-transparent border-b border-mtaani-bone/30 py-3 text-mtaani-bone focus:outline-none focus:border-mtaani-terracotta transition-colors font-sans text-sm">
                <option value="healing" className="text-mtaani-black">Healing</option>
                <option value="anxiety" className="text-mtaani-black">Anxiety</option>
                <option value="identity" className="text-mtaani-black">Identity</option>
                <option value="burnout" className="text-mtaani-black">Burnout</option>
                <option value="grief" className="text-mtaani-black">Grief</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs uppercase tracking-widest text-mtaani-olive font-bold">Your Story</label>
              <textarea 
                rows={6}
                placeholder="Write without filtering..."
                className="bg-transparent border border-mtaani-bone/20 p-4 text-mtaani-bone focus:outline-none focus:border-mtaani-terracotta transition-colors font-sans text-sm resize-none placeholder:text-mtaani-bone/20 leading-relaxed"
              ></textarea>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs uppercase tracking-widest text-mtaani-olive font-bold">How should we sign it?</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="signature" defaultChecked className="accent-mtaani-terracotta w-4 h-4" />
                  <span className="text-sm font-sans">Anonymous</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="signature" className="accent-mtaani-terracotta w-4 h-4" />
                  <span className="text-sm font-sans">Use my alias</span>
                </label>
              </div>
            </div>

            <button 
              type="button"
              className="mt-4 bg-mtaani-bone text-mtaani-black px-8 py-4 font-sans uppercase tracking-widest text-xs font-bold hover:bg-mtaani-terracotta transition-colors text-center"
            >
              Submit Safely
            </button>
          </form>
        </motion.div>
      )}
    </div>
  );
}
