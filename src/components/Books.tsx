import { motion } from 'motion/react';

const books = [
  {
    title: "Golden Blossoms",
    subtitle: "A Teen's Definition of Life",
    year: "2020",
    description: "‘Golden Blossoms’ is a unique compilation of forty-five classical poems woven by a young poet while going through different enigmatic phases of teen life. It is an ideal read for a calm and solitary evening, when you simply want to let yourself free for mingling with the ultimate bliss and tranquility of this beautiful world. The book covers a wide variety of poems that will take you on an ethereal journey of hope, love, pains, parting, healing, self acceptance and embracing precious moments. So, turn the cover, flip the pages and relish the exotic scents of these gilded flowers.",
    cover: "https://lh3.googleusercontent.com/d/1Mhg9ZsW4euGyLM3b8RdfBudoWimu32XO",
    link: "https://www.amazon.in/Golden-Blossoms-Teens-Definition-Life/dp/1649835914"
  }
];

export default function Books() {
  return (
    <section id="books" className="py-32 bg-ink text-paper relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
        <img 
          src="https://images.unsplash.com/photo-1601662528567-526cd06f6582?q=80&w=2000&auto=format&fit=crop" 
          alt="Texture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Books</span>
            <h2 className="text-5xl md:text-6xl font-serif text-paper">
              Literary <span className="italic font-light text-gold">Endeavors</span>
            </h2>
            <div className="w-24 h-[1px] bg-gold mx-auto mt-8"></div>
          </motion.div>
        </div>

        <div className="space-y-32">
          {books.map((book, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
            >
              {/* Book Cover */}
              <div className="w-full lg:w-1/2 flex justify-center">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <div className="vintage-border aspect-[2/3] w-64 md:w-80 relative z-10 bg-leather shadow-2xl transform transition-transform duration-500 group-hover:-translate-y-2">
                    <img 
                      src={book.cover} 
                      alt={book.title} 
                      className="w-full h-full object-cover sepia-[0.3] contrast-125"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* Book Details */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4">{book.year}</span>
                <h3 className="text-4xl md:text-5xl font-serif mb-2 text-paper">{book.title}</h3>
                <h4 className="text-xl font-serif italic text-paper/70 mb-8">{book.subtitle}</h4>
                <p className="font-serif text-lg text-paper/80 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                  {book.description}
                </p>
                
                <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                  <a 
                    href={book.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 border border-gold text-gold font-sans text-xs tracking-widest uppercase hover:bg-gold hover:text-ink transition-colors duration-300 w-full sm:w-auto text-center mx-auto lg:mx-0"
                  >
                    Purchase Copy
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
