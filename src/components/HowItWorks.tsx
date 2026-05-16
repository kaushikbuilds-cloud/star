import { PenTool, Ruler, Scissors, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: PenTool,
    step: "01",
    title: "Design Consultation",
    desc: "Submit your request via WhatsApp. We discuss fabrics, embroidery, colors and bring your vision to life."
  },
  {
    icon: Ruler,
    step: "02",
    title: "Precise Measurements",
    desc: "We guide you to take your measurements at home with our easy step-by-step instructions."
  },
  {
    icon: Scissors,
    step: "03",
    title: "Handcrafted Creation",
    desc: "Our master tailors and artisans craft your outfit with premium materials and handwork."
  },
  {
    icon: Truck,
    step: "04",
    title: "Doorstep Delivery",
    desc: "Your custom dress is carefully packed and shipped securely to your home across India."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-black relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-burgundy-deep/30 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold/50" />
            <span className="text-gold text-xs uppercase tracking-[0.35em] font-semibold">Our Process</span>
            <div className="h-px w-12 bg-gold/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">How It Works</h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg font-light">
            From imagination to your doorstep — a seamless, fully online custom tailoring experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative group"
            >
              <div className="glass-dark p-8 rounded-2xl h-full hover:border-gold/40 transition-all duration-500 hover:-translate-y-2 border border-white/5 relative z-10">
                {/* Step number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <step.icon className="w-6 h-6 text-gold" />
                    </div>
                  </div>
                  <span className="text-5xl font-bold text-white/5 font-playfair select-none">{step.step}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
