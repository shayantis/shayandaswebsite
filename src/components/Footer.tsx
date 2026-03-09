import { motion, AnimatePresence } from 'motion/react';
import { Mail, Twitter, Instagram, X } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer id="contact" className="bg-leather text-paper relative overflow-hidden pt-32 pb-12">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
        <img 
          src="https://images.unsplash.com/photo-1601662528567-526cd06f6582?q=80&w=2000&auto=format&fit=crop" 
          alt="Texture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-serif text-gold mb-6">
              Shayan <span className="italic font-light text-paper">Das</span>
            </h2>
            <p className="font-eb italic font-light text-lg text-paper/50 leading-relaxed max-w-md mb-8">
              “What makes a poet different?” the girl enquired, and the boy smiled. “You can spend an eternity staring at the ceiling, doing nothing, and still call it living.”
            </p>
            <div className="flex gap-6 items-center">
              <a href="https://instagram.com/shdpoems" target="_blank" rel="noopener noreferrer" className="text-paper/60 hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://x.com/shdpoems" target="_blank" rel="noopener noreferrer" className="text-paper/60 hover:text-gold transition-colors" aria-label="X (Twitter)">
                <Twitter size={20} />
              </a>
              <a href="https://pinterest.com/shdpoems/" target="_blank" rel="noopener noreferrer" className="text-paper/60 hover:text-gold transition-colors" aria-label="Pinterest">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.281.082.099.094.188.069.286-.078.315-.253 1.028-.287 1.164-.046.182-.151.224-.34.136-1.268-.592-2.062-2.452-2.062-3.95 0-3.216 2.338-6.173 6.74-6.173 3.535 0 6.284 2.518 6.284 5.86 0 3.513-2.213 6.34-5.286 6.34-1.033 0-2.006-.537-2.34-1.173l-.64 2.435c-.231.882-.854 1.984-1.273 2.656A9.973 9.973 0 0 0 12 22c5.523 0 10-4.477 10-10s-4.477-10-10-10z"/>
                </svg>
              </a>
              <a href="https://shayandas.tumblr.com/" target="_blank" rel="noopener noreferrer" className="text-paper/60 hover:text-gold transition-colors" aria-label="Tumblr">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.563 24c-5.093 0-7.031-3.756-7.031-6.411V9.747H5.116V6.648c3.63-1.313 4.512-4.596 4.71-6.469C9.84.051 9.941 0 9.999 0h3.517v6.114h4.801v3.633h-4.82v7.47c.016 1.001.375 2.371 2.207 2.371h.09c.631-.02 1.486-.205 1.936-.419l1.156 3.425c-.436.636-2.4 1.364-4.323 1.406z"/>
                </svg>
              </a>
              <a href="mailto:shdpoems@outlook.in" className="text-paper/60 hover:text-gold transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-6">Navigation</h3>
            <ul className="space-y-4 font-serif text-lg text-paper/70">
              <li><a href="/#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="/#about" className="hover:text-gold transition-colors">Biography</a></li>
              <li><a href="/#books" className="hover:text-gold transition-colors">Books</a></li>
              <li><a href="/writings" className="hover:text-gold transition-colors">Selected Works</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="font-serif text-paper/70 mb-6">
              Subscribe to receive occasional letters containing musings, updates, and early access to new works.
            </p>
            <form 
              action="https://theshayandas.substack.com/subscribe" 
              method="get" 
              target="_blank"
              className="flex flex-col gap-4"
            >
              <input 
                type="email" 
                name="email"
                placeholder="Your email address" 
                className="bg-transparent border-b border-paper/30 pb-2 text-paper font-serif placeholder:text-paper/30 focus:outline-none focus:border-gold transition-colors"
                required
              />
              <button 
                type="submit"
                className="self-start font-sans text-xs tracking-widest uppercase text-gold hover:text-paper transition-colors pt-2"
              >
                Subscribe &rarr;
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-paper/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs tracking-widest uppercase text-paper/40">
            &copy; {new Date().getFullYear()} Shayan Das. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-xs tracking-widest uppercase text-paper/40">
            <button onClick={() => setActiveModal('privacy')} className="hover:text-paper transition-colors uppercase tracking-widest">Privacy</button>
            <button onClick={() => setActiveModal('terms')} className="hover:text-paper transition-colors uppercase tracking-widest">Terms</button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full max-w-md bg-paper text-ink p-8 shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-ink/50 hover:text-ink transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              
              <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-6">
                {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
              </h3>
              
              <p className="font-serif text-lg text-ink/80 leading-relaxed">
                {activeModal === 'privacy' 
                  ? "Your information is used solely to send updates, writings, and occasional announcements. We do not sell or share your personal data with third parties."
                  : "All content on this website, including articles, poems, and original works, is the intellectual property of Shayan Das unless otherwise stated. Reproduction or redistribution without permission is prohibited."
                }
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
