import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { posts } from '../data/posts';
import { useEffect } from 'react';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = posts.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <main className="pt-48 pb-32 bg-paper min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-serif text-ink mb-6">Entry Not Found</h1>
        <p className="font-serif text-lg text-ink/70 mb-8">The writing you are looking for does not exist or has been removed.</p>
        <Link to="/writings" className="font-sans text-xs tracking-widest uppercase text-gold hover:text-ink transition-colors pb-2 border-b border-gold/20 hover:border-ink">
          Return to All Writings
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-32 bg-paper min-h-screen">
      <article className="max-w-3xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <Link to="/writings" className="font-sans text-xs tracking-widest uppercase text-ink/50 hover:text-gold transition-colors mb-8 inline-block">
            &larr; Back to Writings
          </Link>
          <span className="font-sans text-xs tracking-widest uppercase text-gold mb-6 block">
            {post.date}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-ink leading-tight mb-8">
            {post.title}
          </h1>
          <div className="w-24 h-[1px] bg-gold mx-auto mb-16"></div>
          
          {post.imageUrl && (
            <div className="mb-16">
              <div className="w-full aspect-[4/3] overflow-hidden vintage-border mb-4">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover sepia-[0.2]"
                  referrerPolicy="no-referrer"
                />
              </div>
              {post.imageAttribution && (
                <p className="font-sans text-xs text-ink/50 tracking-wider uppercase text-center">
                  {post.imageAttribution}
                </p>
              )}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-ink/80 leading-relaxed font-serif text-lg md:text-xl"
        >
          {post.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="mb-8 whitespace-pre-wrap">
              {paragraph.trim()}
            </p>
          ))}
        </motion.div>
      </article>
    </main>
  );
}
