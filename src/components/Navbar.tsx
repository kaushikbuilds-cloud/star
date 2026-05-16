import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Collections', href: '#collections' },
    { name: 'Custom Design', href: '#custom-design' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-black/95 backdrop-blur-xl shadow-2xl shadow-black/20 border-b border-gold/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <motion.a 
            href="#" 
            className="flex-shrink-0 flex items-center group -ml-2"
            whileHover={{ scale: 1.02 }}
          >
            <img src="/logo.png" alt="Star Designs Logo" className="h-14 md:h-20 w-auto object-contain py-1 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]" />
          </motion.a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {links.map((link, idx) => (
              <motion.a 
                key={link.name} 
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className={`text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-300 relative group ${
                  scrolled ? 'text-white/80 hover:text-gold' : 'text-white/90 hover:text-gold'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
            <motion.a 
              href="https://wa.me/919585079032"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-gold text-black px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gold-light transition-all duration-300 shadow-lg shadow-gold/30"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Order Now
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button 
            onClick={() => setIsOpen(!isOpen)} 
            whileTap={{ scale: 0.9 }}
            className={`md:hidden p-2 rounded-sm transition-colors ${scrolled ? 'text-white' : 'text-white'}`}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/98 backdrop-blur-xl border-t border-gold/20"
          >
            <div className="px-6 pt-4 pb-8 space-y-1">
              {links.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-4 text-white/80 hover:text-gold border-b border-white/5 text-sm font-medium uppercase tracking-widest transition-colors"
                >
                  {link.name}
                  <span className="text-gold/50">→</span>
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                href="https://wa.me/919585079032"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 mt-6 bg-gold text-black py-4 font-bold uppercase tracking-widest text-sm"
              >
                <Sparkles className="w-4 h-4" />
                Chat on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
