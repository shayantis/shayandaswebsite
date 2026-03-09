import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import { useEffect } from 'react';

export default function BlogList() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-32 bg-paper min-h-screen">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Selected Works</span>
          <h1 className="text-5xl md:text-6xl font-serif text-ink">
            All <span className="italic font-light text-gold">Writings</span>
          </h1>
          <div className="w-24 h-[1px] bg-gold mt-8"></div>
        </motion.div>

        <div className="space-y-12">
          {posts.map((essay, index) => (
            <motion.article 
              key={essay.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border-b border-ink/10 pb-12 last:border-0"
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
                    <h2 className="text-3xl md:text-4xl font-serif text-ink mb-4 group-hover:text-gold transition-colors duration-300">
                      {essay.title}
                    </h2>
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: posts.length * 0.1 }}
          className="mt-20 text-center"
        >
          <a 
            href="https://allpoetry.com/shayandas" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block font-serif text-xl md:text-2xl text-ink/70 hover:text-gold transition-colors duration-300 group"
          >
            <span className="italic">A fuller archive of poems may be found on</span> <span className="underline decoration-gold/30 underline-offset-4 group-hover:decoration-gold transition-colors">AllPoetry</span>.
          </a>
        </motion.div>
      </div>
    </main>
  );
}
