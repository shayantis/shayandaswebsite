import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import { useState } from 'react';

export default function Essays() {
  const [visibleCount, setVisibleCount] = useState(3);
  const recentPosts = posts.slice(0, visibleCount);

  return (
    <section id="selected-works" className="py-32 bg-paper relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Selected Works</span>
            <h2 className="text-4xl md:text-5xl font-serif text-ink">
              Recent <span className="italic font-light text-gold">Writings</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/writings"
              className="font-sans text-xs tracking-widest uppercase text-ink/60 hover:text-ink transition-colors pb-2 border-b border-ink/20 hover:border-ink"
            >
              View All Entries
            </Link>
          </motion.div>
        </div>

        <div className="space-y-12">
          {recentPosts.map((essay, index) => (
            <motion.article 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border-b border-ink/10 pb-12 last:border-0 last:pb-0"
            >
              <Link to={`/writings/${essay.id}`} className="block">
                <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center md:items-start">
                  {essay.imageUrl && (
                    <div className="w-full md:w-1/3 aspect-[4/3] overflow-hidden vintage-border shrink-0">
                      <img 
                        src={essay.imageUrl} 
                        alt={essay.title} 
                        className="w-full h-full object-cover sepia-[0.2] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700 ease-out"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                  <div className="w-full md:w-2/3 flex flex-col justify-center">
                    <span className="font-sans text-xs tracking-widest uppercase text-ink/50 mb-4 block">
                      {essay.date}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-serif text-ink mb-4 group-hover:text-gold transition-colors duration-300">
                      {essay.title}
                    </h3>
                    <p className="font-serif text-xl text-ink/70 leading-relaxed mb-6 line-clamp-2">
                      {essay.excerpt}
                    </p>
                    <div className="flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-gold group-hover:text-ink transition-colors duration-300">
                      <span>Read Poem</span>
                      <span className="group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {visibleCount < posts.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 flex justify-center"
          >
            <button
              onClick={() => setVisibleCount(prev => prev + 3)}
              className="group flex items-center gap-3 px-8 py-3 border border-ink/20 hover:border-gold font-sans text-xs tracking-[0.2em] uppercase text-ink/60 hover:text-gold transition-all duration-500 hover:bg-gold/5"
            >
              <span>Load More</span>
              <span className="text-base leading-none font-light group-hover:rotate-90 transition-transform duration-500">+</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
