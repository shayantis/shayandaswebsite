import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image / Texture */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/d/1CCYCyN-2DvMIyPnn_4hm4RLPTBIZIGER"
          alt="Background"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/80 via-paper/50 to-paper"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="font-sans text-sm md:text-base tracking-[0.3em] uppercase text-gold/80 mb-6">
            Poet &bull; Writer &bull; Romanticist
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-ink tracking-tighter leading-none mb-8">
            Shayan <span className="italic font-light">Das</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl lg:text-3xl text-ink/70 font-eb italic leading-relaxed text-balance mb-12">
            a realist who writes love poems at night
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="/#selected-works"
              className="px-8 py-4 bg-ink text-paper font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300 w-full sm:w-auto"
            >
              Explore Works
            </a>
            <a
              href="/#about"
              className="px-8 py-4 border border-ink text-ink font-sans text-sm tracking-widest uppercase hover:bg-ink hover:text-paper transition-colors duration-300 w-full sm:w-auto"
            >
              Read Biography
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
