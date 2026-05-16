import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Upload, X, Check, Sparkles } from 'lucide-react';

type FormData = {
  dressType: string;
  occasion: string;
  colors: string[];
  fabric: string;
  instructions: string;
  fullName: string;
  whatsapp: string;
  email: string;
  city: string;
  address: string;
  pincode: string;
  language: string;
};

const dressTypes = ["Lehenga", "Gown", "Saree", "Anarkali", "Indo-Western", "Kurta Set"];
const occasions = ["Wedding", "Reception", "Party", "Festival", "Casual", "Engagement"];
const colorOptions = [
  { name: "Burgundy", hex: "#800020" }, { name: "Red", hex: "#FF0000" }, 
  { name: "Emerald", hex: "#50C878" }, { name: "Navy Blue", hex: "#000080" },
  { name: "Pastel Pink", hex: "#FFD1DC" }, { name: "Lavender", hex: "#E6E6FA" },
  { name: "Gold", hex: "#D4AF37" }, { name: "Silver", hex: "#C0C0C0" },
  { name: "Ivory", hex: "#FFFFF0" }, { name: "Black", hex: "#000000" },
  { name: "Teal", hex: "#008080" }, { name: "Mustard", hex: "#FFDB58" }
];
const fabrics = ["Silk", "Velvet", "Organza", "Georgette", "Net", "Cotton", "Satin", "Unsure - Please Suggest"];

export function CustomDesignStudio() {
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<string[]>([]);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: { colors: [], dressType: '', occasion: '', fabric: '' }
  });

  const formData = watch();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && images.length < 5) {
      const newImages = Array.from(e.target.files).map(file => URL.createObjectURL(file));
      setImages(prev => [...prev, ...newImages].slice(0, 5));
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const onSubmit = (data: FormData) => {
    const message = `
*✨ NEW CUSTOM DESIGN REQUEST ✨*

*1. Style Preferences*
• Dress Type: ${data.dressType}
• Occasion: ${data.occasion}
• Colors: ${data.colors.join(', ')}
• Fabric: ${data.fabric}

*2. Special Instructions*
${data.instructions || 'None'}

*3. Customer Details*
• Name: ${data.fullName}
• WhatsApp: ${data.whatsapp}
• Email: ${data.email || 'N/A'}
• Language: ${data.language}

*4. Delivery Address*
• City: ${data.city}
• Address: ${data.address}
• Pincode: ${data.pincode}

*(User has attached ${images.length} reference images to be sent separately)*
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919585079032?text=${encodedMessage}`, '_blank');
    setStep(6); // Success step
  };

  const nextStep = () => {
    // Basic validation before moving next
    if (step === 1 && (!formData.dressType || !formData.occasion)) {
      alert("Please select a dress type and occasion.");
      return;
    }
    if (step === 2 && formData.colors.length === 0) {
      alert("Please select at least one color.");
      return;
    }
    if (step === 4 && (!formData.fullName || !formData.whatsapp || !formData.city || !formData.pincode)) {
      // Allow hook form to handle these validations on submit
    }
    setStep(prev => prev + 1);
  };

  const toggleColor = (color: string) => {
    const current = formData.colors;
    if (current.includes(color)) setValue('colors', current.filter(c => c !== color));
    else setValue('colors', [...current, color]);
  };

  return (
    <section id="custom-design" className="pt-12 pb-16 md:pb-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {step < 6 && (
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-playfair text-burgundy mb-4">Custom Design Studio</h2>
            <div className="flex items-center justify-center gap-2 mb-8">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? 'w-12 bg-gold' : 'w-4 bg-gray-200'}`} />
              ))}
            </div>
            <p className="text-burgundy/60 uppercase tracking-widest text-sm font-semibold">Step {step} of 5</p>
          </div>
        )}

        <div className="bg-cream border border-gold/20 rounded-sm shadow-xl p-8 md:p-12 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Sparkles className="w-32 h-32" />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-2xl font-playfair font-bold text-burgundy mb-6">Choose Your Style</h3>
                
                <div className="mb-8">
                  <label className="block text-sm font-semibold uppercase tracking-wider text-black/70 mb-4">What style of women's dress are we designing?</label>
                  <div className="flex flex-wrap gap-3">
                    {dressTypes.map(type => (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        key={type}
                        onClick={() => setValue('dressType', type)}
                        className={`px-5 py-3 border rounded-sm transition-all ${formData.dressType === type ? 'border-gold bg-gold/10 text-burgundy font-medium shadow-sm' : 'border-gray-200 text-gray-600 hover:border-gold hover:shadow-sm'}`}
                      >
                        {type}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider text-black/70 mb-4">For which occasion?</label>
                  <div className="flex flex-wrap gap-3">
                    {occasions.map(occ => (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        key={occ}
                        onClick={() => setValue('occasion', occ)}
                        className={`px-5 py-3 border rounded-sm transition-all ${formData.occasion === occ ? 'border-gold bg-gold/10 text-burgundy font-medium shadow-sm' : 'border-gray-200 text-gray-600 hover:border-gold hover:shadow-sm'}`}
                      >
                        {occ}
                      </motion.button>
                    ))}
                  </div>
                </div>
                
                <div className="mt-12 flex justify-end">
                  <button onClick={nextStep} className="bg-gold text-black px-8 py-3 rounded-sm uppercase tracking-wider font-bold hover:bg-gold-light hover:-translate-y-1 transition-all shadow-md">Next Step</button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-2xl font-playfair font-bold text-burgundy mb-6">Style Details</h3>
                
                <div className="mb-8">
                  <label className="block text-sm font-semibold uppercase tracking-wider text-black/70 mb-4">Color Preferences (Select multiple)</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                    {colorOptions.map(color => {
                      const isSelected = formData.colors.includes(color.name);
                      return (
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} key={color.name} onClick={() => toggleColor(color.name)} className={`cursor-pointer group flex flex-col items-center gap-2 p-2 rounded-lg border ${isSelected ? 'border-gold bg-gold/5 shadow-sm' : 'border-transparent hover:bg-gray-50'}`}>
                          <div className={`w-10 h-10 rounded-full shadow-inner relative flex items-center justify-center`} style={{ backgroundColor: color.hex }}>
                            {isSelected && <Check className={`w-5 h-5 ${color.hex === '#FFFFF0' ? 'text-black' : 'text-white'}`} />}
                          </div>
                          <span className="text-xs text-center font-medium text-gray-700">{color.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-semibold uppercase tracking-wider text-black/70 mb-4">Fabric Preference</label>
                  <select {...register('fabric')} className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors text-lg">
                    <option value="">Select Fabric</option>
                    {fabrics.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold uppercase tracking-wider text-black/70 mb-4">Special Instructions / Ideas</label>
                  <textarea 
                    {...register('instructions')} 
                    rows={4} 
                    placeholder="Tell us about the sleeve length, neckline, embroidery style, or any specific ideas you have..."
                    className="w-full border-2 border-gray-200 rounded-sm p-4 bg-transparent focus:outline-none focus:border-gold transition-colors"
                  ></textarea>
                </div>
                
                <div className="mt-12 flex justify-between">
                  <button onClick={() => setStep(1)} className="text-black/50 hover:text-black uppercase tracking-wider font-semibold">Back</button>
                  <button onClick={nextStep} className="bg-gold text-black px-8 py-3 rounded-sm uppercase tracking-wider font-bold hover:bg-gold-light hover:-translate-y-1 transition-all shadow-md">Next Step</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-2xl font-playfair font-bold text-burgundy mb-2">Reference Images</h3>
                <p className="text-black/60 mb-8">Upload images of dresses you like. We will request these directly via WhatsApp later.</p>
                
                <div className="border-2 border-dashed border-gold/50 rounded-sm p-12 text-center hover:bg-gold/5 transition-colors relative">
                  <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <Upload className="w-12 h-12 mx-auto text-gold mb-4" />
                  <p className="text-black font-medium text-lg">Drag & drop or click to upload</p>
                  <p className="text-black/50 text-sm mt-2">Up to 5 images (JPG, PNG)</p>
                </div>

                {images.length > 0 && (
                  <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {images.map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-sm overflow-hidden border border-gray-200 shadow-sm">
                        <img src={img} alt="preview" className="w-full h-full object-cover" />
                        <button onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full hover:bg-red-500">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="mt-12 flex justify-between">
                  <button onClick={() => setStep(2)} className="text-black/50 hover:text-black uppercase tracking-wider font-semibold">Back</button>
                  <button onClick={nextStep} className="bg-gold text-black px-8 py-3 rounded-sm uppercase tracking-wider font-bold hover:bg-gold-light hover:-translate-y-1 transition-all shadow-md">Next Step</button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-2xl font-playfair font-bold text-burgundy mb-6">Your Details</h3>
                
                <form id="detailsForm" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-black/70 mb-2">Full Name *</label>
                    <input {...register('fullName', { required: true })} className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors" placeholder="e.g. Priya Sharma" />
                    {errors.fullName && <span className="text-red-500 text-xs mt-1">Required</span>}
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-black/70 mb-2">WhatsApp Number *</label>
                    <div className="flex">
                      <span className="border-b-2 border-gray-200 py-3 pr-2 text-black/50">+91</span>
                      <input {...register('whatsapp', { required: true })} type="tel" className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors" placeholder="98765 43210" />
                    </div>
                    {errors.whatsapp && <span className="text-red-500 text-xs mt-1">Required</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-black/70 mb-2">Email Address (Optional)</label>
                    <input {...register('email')} type="email" className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors" placeholder="priya@example.com" />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-black/70 mb-2">City / Area *</label>
                    <input {...register('city', { required: true })} className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors" placeholder="e.g. Chennai" />
                    {errors.city && <span className="text-red-500 text-xs mt-1">Required</span>}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-black/70 mb-2">Full Delivery Address *</label>
                    <textarea {...register('address', { required: true })} rows={2} className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors" placeholder="Street, Apartment, Landmark"></textarea>
                    {errors.address && <span className="text-red-500 text-xs mt-1">Required</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-black/70 mb-2">Pincode *</label>
                    <input {...register('pincode', { required: true })} className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors" placeholder="600001" />
                    {errors.pincode && <span className="text-red-500 text-xs mt-1">Required</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-black/70 mb-2">Preferred Language</label>
                    <select {...register('language')} className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:outline-none focus:border-gold transition-colors">
                      <option value="English">English</option>
                      <option value="Tamil">தமிழ்</option>
                    </select>
                  </div>
                </form>

                <div className="mt-12 flex justify-between">
                  <button onClick={() => setStep(3)} className="text-black/50 hover:text-black uppercase tracking-wider font-semibold">Back</button>
                  <button onClick={handleSubmit(nextStep)} className="bg-gold text-black px-8 py-3 rounded-sm uppercase tracking-wider font-bold hover:bg-gold-light hover:-translate-y-1 transition-all shadow-md">Review Request</button>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-2xl font-playfair font-bold text-burgundy mb-6 text-center">Review Your Design Request</h3>
                
                <div className="bg-white border border-gray-100 p-6 rounded-sm shadow-sm mb-8 space-y-4 text-sm">
                  <div className="grid grid-cols-2 border-b pb-4">
                    <span className="text-black/50 uppercase tracking-wider font-semibold text-xs">Style</span>
                    <span className="font-medium">{formData.dressType} for {formData.occasion}</span>
                  </div>
                  <div className="grid grid-cols-2 border-b pb-4">
                    <span className="text-black/50 uppercase tracking-wider font-semibold text-xs">Colors & Fabric</span>
                    <span className="font-medium">{formData.colors.join(', ')} • {formData.fabric}</span>
                  </div>
                  <div className="grid grid-cols-2 border-b pb-4">
                    <span className="text-black/50 uppercase tracking-wider font-semibold text-xs">Customer</span>
                    <span className="font-medium">{formData.fullName} (+91 {formData.whatsapp})</span>
                  </div>
                  <div className="grid grid-cols-2">
                    <span className="text-black/50 uppercase tracking-wider font-semibold text-xs">Delivery To</span>
                    <span className="font-medium">{formData.city} - {formData.pincode}</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                  <button onClick={() => setStep(4)} className="text-black/50 hover:text-black uppercase tracking-wider font-semibold order-2 md:order-1">Edit Details</button>
                  <button onClick={handleSubmit(onSubmit)} className="w-full md:w-auto bg-gold text-black px-10 py-4 rounded-sm uppercase tracking-widest font-bold hover:bg-black hover:text-gold transition-all shadow-xl flex items-center justify-center gap-3 order-1 md:order-2">
                    <Sparkles className="w-5 h-5" />
                    Send Request to WhatsApp
                  </button>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div key="step6" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-3xl font-playfair font-bold text-burgundy mb-4">Request Sent Successfully!</h3>
                <p className="text-black/70 text-lg mb-8 max-w-lg mx-auto">
                  Thank you! Your request has been formatted and opened in WhatsApp. Our master designer will review it and reply within 10-15 minutes.
                </p>
                <p className="text-black/50 italic mb-8">
                  (Please hit "Send" in WhatsApp if you haven't already, and attach your reference images there.)
                </p>
                <button onClick={() => { setStep(1); setImages([]); }} className="border border-gold text-gold px-8 py-3 rounded-sm uppercase tracking-wider font-semibold hover:bg-gold hover:text-black transition-colors">
                  Start a New Design
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
