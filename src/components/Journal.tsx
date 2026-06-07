import { motion } from "motion/react";
import { IMAGES } from "../constants.ts";

export function Journal() {
  return (
    <section className="py-24 md:py-32 bg-mtaani-bone text-mtaani-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-mtaani-black/20 pb-8 mb-12">
          <h2 className="font-display text-5xl md:text-7xl">The <br/> <span className="text-mtaani-rose">Journal.</span></h2>
          <button className="text-xs uppercase tracking-widest font-bold hover:text-mtaani-terracotta transition-colors mt-4 md:mt-0">
            Read All Entries -{">"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          <motion.article 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-8 group cursor-pointer"
          >
            <div className="aspect-[16/9] overflow-hidden mb-6 bg-mtaani-gray">
              <img 
                src={IMAGES.journalDoc} 
                alt="Documentary" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-mtaani-olive mb-3 block">Documentary / Film</span>
            <h3 className="font-display text-4xl lg:text-5xl mb-4 group-hover:text-mtaani-terracotta transition-colors">Finding Stillness in the Noise</h3>
            <p className="text-mtaani-black/70 max-w-2xl text-base leading-relaxed">
              A 15-minute short film exploring the intersection of youth culture, anxiety in the modern city, and the slow process of collective healing on the rooftops of Nairobi.
            </p>
          </motion.article>

          <div className="lg:col-span-4 flex flex-col gap-12 pt-0 lg:pt-12 border-t lg:border-t-0 border-mtaani-black/10">
            {[
              { category: "Reflection", title: "Why Grinding Shouldn't Cost Your Peace", id: 1 },
              { category: "Culture", title: "The Beautiful Resistance of Oversized Silhouettes", id: 2 },
              { category: "Community", title: "Recap: The August Healing Circles", id: 3 },
            ].map((article, i) => (
              <motion.article 
                key={article.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-mtaani-black/50 mb-2 block">{article.category}</span>
                <h4 className="font-display text-2xl leading-none group-hover:text-mtaani-terracotta transition-colors">{article.title}</h4>
              </motion.article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
