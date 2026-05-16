import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';

const collections = [
  { id: 1, name: "Custom Indian Dress", category: "Indo-Western", image: "/collections/indiandress-tailoring.jpg" },
  { id: 2, name: "Designer Lehenga", category: "Lehenga", image: "/collections/1008243435355903830.jpg" },
  { id: 3, name: "Elegant Anarkali", category: "Anarkali", image: "/collections/1121466744722621688.jpg" },
  { id: 4, name: "Festive Kurta Set", category: "Kurta Set", image: "/collections/1122803750834362363.jpg" },
  { id: 5, name: "Classic Silk Saree", category: "Saree", image: "/collections/1129770256543752302.jpg" },
  { id: 6, name: "Royal Wedding Gown", category: "Gown", image: "/collections/13651605116088752.jpg" },
  { id: 7, name: "Embroidered Lehenga", category: "Lehenga", image: "/collections/3166662233667944.jpg" },
  { id: 8, name: "Traditional Silk Saree", category: "Saree", image: "/collections/813251645256785350.jpg" },
  { id: 9, name: "Beautiful Georgette Saree", category: "Saree", image: "/collections/beautiful-saree.jpg" },
  { id: 10, name: "Stylish Occasion Gown", category: "Gown", image: "/collections/best-graduation-look-ideas-2025-stylish-dresses-gowns-outfits-for-university-photoshoots.jpg" },
  { id: 11, name: "Dark Teal Luxury Saree", category: "Saree", image: "/collections/dark-teal-luxury-saree-premium-festive-look.jpg" },
  { id: 12, name: "Dreamy Blue Gradient Saree", category: "Saree", image: "/collections/dreamy-blue-gradient-saree-look-elegant-party-wear-saree-for-wedding-festive-style.jpg" },
  { id: 13, name: "Classic Indian Saree", category: "Saree", image: "/collections/indian-saaree.jpg" },
  { id: 14, name: "Katan Silk Saree", category: "Saree", image: "/collections/katan-silki-saree.jpg" },
  { id: 15, name: "Magenta Pink Saree", category: "Saree", image: "/collections/magenta-pink-saree.jpg" },
  { id: 16, name: "Chocolate Brown Mirror Lehenga", category: "Lehenga", image: "/collections/make-a-statement-in-this-stunning-chocolate-brown-lehenga-choli-featuring-intricate-all-over-mirror.jpg" },
  { id: 17, name: "Pastel Pink Lehenga", category: "Lehenga", image: "/collections/pastel-lehenga.jpg" },
  { id: 18, name: "Custom Designer Piece", category: "Indo-Western", image: "/collections/whatsapp-on-9496803123-to-customise-your.jpg" }
];

const categories = ["All", "Lehenga", "Gown", "Saree", "Anarkali", "Indo-Western", "Kurta Set"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Collections() {
  const [filter, setFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState<typeof collections[0] | null>(null);

  const filtered = filter === "All" ? collections : collections.filter(c => c.category === filter);

  const handleOrder = (item: typeof collections[0]) => {
    const text = `Hi STAR DESIGNS! I am interested in customizing the *${item.name}* (${item.category}). Can you share more details?`;
    window.open(`https://wa.me/919585079032?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="collections" className="pt-16 pb-12 md:pt-28 md:pb-12 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy mb-4 font-playfair">Our Signature Collections</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-black/70 max-w-2xl mx-auto text-lg">
            Explore our handcrafted designs exclusively for women. Every piece can be customized to your exact measurements, color preferences, and style.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border transition-all ${
                filter === cat 
                  ? 'bg-burgundy border-burgundy text-cream' 
                  : 'bg-transparent border-burgundy/30 text-burgundy hover:border-burgundy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map(item => (
              <motion.div
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-4 bg-gray-200 border-2 border-transparent group-hover:border-gold/50 transition-colors duration-500">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-gold text-black px-6 py-3 font-semibold uppercase tracking-wider rounded-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      View Details
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-playfair font-semibold text-black group-hover:text-burgundy transition-colors">{item.name}</h3>
                <p className="text-burgundy/80 text-sm uppercase tracking-wider">{item.category}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-cream rounded-sm max-w-4xl w-full flex flex-col md:flex-row overflow-y-auto max-h-[90vh]"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <motion.img 
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  src={selectedItem.image} 
                  alt={selectedItem.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 text-black/50 hover:text-black transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <p className="text-gold uppercase tracking-[0.2em] text-sm mb-2 font-semibold">{selectedItem.category}</p>
                <h3 className="text-3xl md:text-4xl font-playfair font-bold text-burgundy mb-6">{selectedItem.name}</h3>
                <p className="text-black/70 mb-8 leading-relaxed">
                  Every dress at Star Designs is made to order. We customize the fit, fabric, and hand-embroidery specifically for your special day. Click below to start the conversation with our master designer on WhatsApp.
                </p>
                
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOrder(selectedItem)}
                  className="w-full bg-[#25D366] text-white px-8 py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-[#20b858] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Customize & Order
                </motion.button>
                
                <p className="text-center text-sm text-black/50 mt-4 italic">
                  No payment required to inquire.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
