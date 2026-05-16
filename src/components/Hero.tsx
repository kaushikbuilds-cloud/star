import { motion, type Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.4 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } }
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden pt-32 pb-16">
      {/* Background Image with Slow Zoom */}
      <motion.div 
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="/collections/make-a-statement-in-this-stunning-chocolate-brown-lehenga-choli-featuring-intricate-all-over-mirror.jpg" 
          alt="Star Designs Luxury Fashion" 
          className="w-full h-full object-cover"
        />
        {/* Multi-layer gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </motion.div>

      {/* Decorative gold orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full bg-burgundy/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Pre-title badge */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-semibold">
              Tamil Nadu's Premium Women's Boutique
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            variants={itemVariants} 
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-6"
          >
            Crafting
            <br />
            <span className="italic font-light text-gradient-gold">
              Your Dream
            </span>
            <br />
            Dress
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants} 
            className="text-white/70 text-lg md:text-xl mb-10 max-w-xl leading-relaxed font-light"
          >
            Exquisite custom designs tailored to your exact measurements. 
            Every stitch, every bead — crafted exclusively for you.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <motion.a 
              href="#custom-design"
              whileHover={{ scale: 1.03, boxShadow: '0 20px 60px rgba(212, 175, 55, 0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 bg-gold text-black w-full sm:w-auto px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] transition-all duration-300"
            >
              <span>✦</span>
              Start Custom Design
            </motion.a>
            <motion.a 
              href="#collections"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white w-full sm:w-auto px-8 py-4 text-sm font-medium uppercase tracking-[0.15em] hover:bg-white/10 hover:border-white/60 transition-all duration-300 backdrop-blur-sm"
            >
              View Collections
              <span className="text-gold">→</span>
            </motion.a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            variants={itemVariants} 
            className="flex items-center gap-8 mt-14 pt-10 border-t border-white/10"
          >
            {[
              { value: '500+', label: 'Happy Brides' },
              { value: '100%', label: 'Custom Fit' },
              { value: '15+', label: 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-gold text-2xl font-bold font-playfair">{stat.value}</p>
                <p className="text-white/50 text-xs uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent" />
      </motion.div>
    </section>
  );
}
