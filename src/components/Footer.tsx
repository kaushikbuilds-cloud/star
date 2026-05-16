import { Mail, Phone, MapPin } from 'lucide-react';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-black border-t border-gold/15">
      {/* Top gold divider */}
      <div className="h-1 gold-shimmer" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-20 border-b border-white/5">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6 -ml-4">
              <img src="/logo.png" alt="Star Designs Logo" className="h-20 md:h-32 w-auto object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.2)]" />
            </div>
            <p className="text-white/40 mb-8 max-w-xs leading-relaxed text-sm">
              Tamil Nadu's premier custom fashion boutique. Crafting dream dresses with exquisite handwork and perfect fits — exclusively for women.
            </p>
            <div className="flex gap-3">
              {[
                { icon: InstagramIcon, href: '#' },
                { icon: FacebookIcon, href: '#' },
                { icon: WhatsAppIcon, href: 'https://wa.me/919585079032' }
              ].map((social, idx) => (
                <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-gold hover:text-black hover:border-gold transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.3em] font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: 'Collections', href: '#collections' },
                { name: 'Custom Design Studio', href: '#custom-design' },
                { name: 'How It Works', href: '#how-it-works' },
                { name: 'Client Reviews', href: '#reviews' },
              ].map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/40 hover:text-gold text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-4 h-px bg-white/20 group-hover:w-6 group-hover:bg-gold transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.3em] font-semibold mb-6">Get In Touch</h4>
            <ul className="space-y-4">
              <li>
                <a href="https://wa.me/919585079032" className="group flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white/70 text-sm group-hover:text-gold transition-colors font-medium">+91 95850 79032</p>
                    <p className="text-white/30 text-xs">WhatsApp preferred</p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-white/70 text-sm">Tamil Nadu, India</p>
                  <p className="text-white/30 text-xs">Ships pan-India</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-white/70 text-sm">Mon – Sat</p>
                  <p className="text-white/30 text-xs">10 AM – 8 PM IST</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/25">
          <p>&copy; {new Date().getFullYear()} Star Designs. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
