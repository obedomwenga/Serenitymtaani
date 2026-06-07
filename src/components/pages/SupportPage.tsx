import { motion } from "motion/react";

export function SupportPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen text-mtaani-bone">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="font-display text-5xl md:text-8xl mb-4">Seek <span className="text-mtaani-olive">Support.</span></h1>
        <p className="text-mtaani-bone/60 max-w-xl text-lg mb-16">
          You don't have to carry it alone. Accessible emotional support resources, crisis contacts, and wellness guides for the community.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Urgent / Crisis Contacts */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="bg-mtaani-terracotta text-mtaani-black p-8">
              <h2 className="font-display text-3xl mb-2">Immediate Help</h2>
              <p className="text-sm font-medium opacity-80 mb-6">If you or someone else is in immediate danger, please reach out to local emergency services.</p>
              
              <div className="flex flex-col gap-4">
                <div className="border-t border-mtaani-black/20 pt-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold block mb-1">National Crisis Hotline</span>
                  <a href="tel:1190" className="text-2xl font-display hover:opacity-70 transition-opacity">1190</a>
                </div>
                <div className="border-t border-mtaani-black/20 pt-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold block mb-1">Nyeri / NBO Mental Health Desk</span>
                  <a href="tel:0800723253" className="text-2xl font-display hover:opacity-70 transition-opacity">0800 723 253</a>
                </div>
              </div>
            </div>

            <div className="border border-mtaani-bone/20 p-8">
               <h3 className="font-display text-2xl text-mtaani-bone mb-4">Therapy Fund</h3>
               <p className="text-sm text-mtaani-bone/70 mb-6">We provide subsidized therapy slots for youth who cannot afford professional help.</p>
               <button className="border-b border-mtaani-bone pb-1 text-xs uppercase tracking-widest hover:text-mtaani-olive hover:border-mtaani-olive transition-colors">Apply for Support</button>
            </div>
          </div>

          {/* Wellness Guides */}
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl mb-8 border-b border-mtaani-bone/20 pb-4">Wellness Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "Grounding Techniques for Urban Anxiety", type: "Reading Time: 5 Min" },
                { title: "How to Hold Space for a Grieving Friend", type: "Community Guide" },
                { title: "Unplugging: Digital Detox in the Modern Age", type: "Action Plan" },
                { title: "Recognizing Burnout Before You Crash", type: "Checklist" },
              ].map((guide, i) => (
                <a href="#" key={i} className="group block bg-mtaani-bone/5 hover:bg-mtaani-bone/10 transition-colors p-8 border border-mtaani-bone/10">
                  <span className="text-[10px] uppercase tracking-widest text-mtaani-olive font-bold block mb-3">{guide.type}</span>
                  <h3 className="font-display text-2xl text-mtaani-bone group-hover:text-mtaani-terracotta transition-colors mb-4">{guide.title}</h3>
                  <div className="text-xs uppercase tracking-widest text-mtaani-bone/50 group-hover:text-mtaani-bone transition-colors">Read Guide -{">"}</div>
                </a>
              ))}
            </div>
          </div>

        </div>
        
      </motion.div>
    </div>
  );
}
