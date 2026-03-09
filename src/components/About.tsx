import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const carouselImages = [
  "https://lh3.googleusercontent.com/d/168PUdWtINdsxSK75esAVVsAnBMODJUZ5",
  "https://lh3.googleusercontent.com/d/1zumiTBY4ru-DSGyhCRCmRf9n_WZ_hsOE",
  "https://lh3.googleusercontent.com/d/1DrxKXJcOQa-D94WjHD7d1ae6aLkoYiqP",
  "https://lh3.googleusercontent.com/d/19vDZeTWFSg3DvhOWaGHmy9nQASVpGXXb",
  "https://lh3.googleusercontent.com/d/1IMcgyPQu4gcKYQZscRWfIsWEqNJBlh8U",
  "https://lh3.googleusercontent.com/d/11NswTbIoAUp_evkNslVlhV3dWE15ueAs"
];

export default function About() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <section id="about" className="py-32 bg-paper relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="vintage-border aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/d/1UmSQyaapbSqu_aei_uN1Go3r3BEht_mx"
                alt="Shayan Das"
                className="w-full h-full object-cover sepia-[0.4] contrast-125 grayscale-[0.2]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r border-b border-gold/50"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l border-t border-gold/50"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-gold"></div>
              <span className="font-sans text-xs tracking-[0.2em] uppercase text-gold">Biography</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-eb italic font-light text-gold leading-relaxed mb-8">
              "Neither she nor I could ever figure out whether poetry was an excuse to think more of her or she was an excuse to think more of poetry."
            </h2>
            
            <div className="space-y-6 font-serif text-xl md:text-2xl text-ink/80 leading-relaxed text-balance">
              <p>
                Shayan Das is a poet & writer based in Northeast India. He loves spending time in solitude and giving shape to his daydreams. 'Golden Blossoms' is his debut poetry collection.
              </p>
            </div>

            <div className="mt-12 relative w-full aspect-[4/3] md:aspect-[16/9] bg-ink/5 vintage-border overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={carouselImages[currentIndex]}
                  alt={`Gallery ${currentIndex + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full object-contain sepia-[0.2] group-hover:sepia-0 transition-all duration-700 p-4"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-paper/80 text-ink hover:bg-gold hover:text-paper transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-paper/80 text-ink hover:bg-gold hover:text-paper transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={20} />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-gold' : 'bg-ink/30 hover:bg-ink/50'}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
