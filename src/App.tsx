import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Coffee, MapPin, Thermometer, Package, Wind, Users, ShoppingBag, ChevronDown } from 'lucide-react';
import { ThreeScene } from './components/ThreeScene';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Section = ({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={cn("min-h-screen flex flex-col justify-center px-6 md:px-20 py-20 relative z-10", className)}>
    {children}
  </section>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState(0);
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setActiveSection(Math.floor(latest * 6));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToSection = (index: number) => {
    const element = document.getElementById(`section-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const products = [
    { 
      id: 1, 
      name: 'Ethiopian Yirgacheffe', 
      notes: 'Jasmine, Lemon, Peach', 
      price: '$24', 
      image: 'https://picsum.photos/seed/ethiopia-coffee/600/800',
      description: 'Grown in the Gedeo Zone of southern Ethiopia, this coffee is known for its sweet flavor and aroma with a light to medium body.' 
    },
    { 
      id: 2, 
      name: 'Colombian Supremo', 
      notes: 'Caramel, Chocolate, Nutty', 
      price: '$22', 
      image: 'https://picsum.photos/seed/colombia-coffee/600/800',
      description: 'Supplied from the high-altitude regions of the Andes, this coffee offers a balanced body with bright acidity and sweet notes.' 
    },
    { 
      id: 3, 
      name: 'Sumatra Mandheling', 
      notes: 'Earthy, Spicy, Cedar', 
      price: '$26', 
      image: 'https://picsum.photos/seed/sumatra-coffee/600/800',
      description: 'A full-bodied coffee with low acidity, Mandheling is known for its smooth, heavy texture and complex herbal notes.' 
    }
  ];

  return (
    <div className="relative bg-[#1a0f0a] text-[#f5ebe0] font-sans overflow-x-hidden">
      {/* 3D Background */}
      <ThreeScene />

      {/* Navigation Overlay */}
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection(0)}>
          <Coffee className="w-8 h-8" />
          <span className="font-serif text-2xl font-bold tracking-tighter">BEAN & BREW</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
          {['Farm', 'Process', 'Roast', 'Shop', 'Brew'].map((item, i) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(i + 1)}
              className={cn("hover:text-[#8b5e3c] transition-colors cursor-pointer", activeSection === i + 1 && "text-[#8b5e3c]")}
            >
              {item}
            </button>
          ))}
        </div>
        <button 
          onClick={() => setIsShopModalOpen(true)}
          className="bg-[#8b5e3c] text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-[#a67c52] transition-all"
        >
          SHOP NOW
        </button>
      </nav>

      {/* Shop Modal */}
      <AnimatePresence>
        {isShopModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#1a0f0a] border border-white/10 p-12 rounded-[40px] max-w-4xl w-full relative overflow-hidden"
            >
              <button 
                onClick={() => setIsShopModalOpen(false)}
                className="absolute top-8 right-8 p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <ChevronDown className="w-6 h-6 rotate-180" />
              </button>
              <h2 className="text-4xl font-serif font-bold mb-8">The Coffee Shop</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="glass p-6 rounded-3xl flex flex-col gap-4">
                    <div className="aspect-square bg-white/5 rounded-2xl overflow-hidden flex items-center justify-center">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">{product.name}</h3>
                      <p className="text-xs opacity-50 mb-4">{product.price}</p>
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="w-full py-2 bg-[#8b5e3c] rounded-xl text-xs font-bold hover:bg-[#a67c52] transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, x: 50 }}
              animate={{ scale: 1, x: 0 }}
              exit={{ scale: 0.9, x: 50 }}
              className="bg-[#1a0f0a] border border-white/10 p-12 rounded-[40px] max-w-2xl w-full relative"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-8 right-8 p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <ChevronDown className="w-6 h-6 rotate-180" />
              </button>
              <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/2 aspect-square bg-[#8b5e3c]/20 rounded-3xl overflow-hidden flex items-center justify-center">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col gap-6 flex-1">
                  <h2 className="text-4xl font-serif font-bold">{selectedProduct.name}</h2>
                  <div className="flex gap-4">
                    <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-bold uppercase tracking-widest text-[#8b5e3c]">
                      {selectedProduct.price}
                    </span>
                    <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-bold uppercase tracking-widest opacity-50">
                      Whole Bean
                    </span>
                  </div>
                  <p className="opacity-70 leading-relaxed">
                    {selectedProduct.description}
                  </p>
                  <div className="flex gap-4 mt-auto">
                    <button className="flex-1 py-4 bg-[#8b5e3c] rounded-2xl font-bold hover:bg-[#a67c52] transition-colors">
                      Confirm Order
                    </button>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="px-8 py-4 border border-white/10 rounded-2xl font-bold hover:bg-white/5 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator */}
      <motion.div 
        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 opacity-50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll Journey</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>

      {/* Content Sections */}
      <main className="relative">
        {/* Section 0: Hero */}
        <Section id="section-0" className="items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl"
          >
            <h1 className="text-7xl md:text-9xl font-serif font-bold leading-none mb-6">
              From Farm <br />
              <span className="italic text-[#8b5e3c]">To Your Cup</span>
            </h1>
            <p className="text-lg md:text-xl opacity-80 mb-8 max-w-lg leading-relaxed">
              Experience the immersive journey of our premium beans. Every sip tells a story of dedication, craft, and the perfect roast.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => scrollToSection(1)}
                className="px-8 py-4 bg-[#8b5e3c] rounded-full font-bold hover:scale-105 transition-transform"
              >
                Start Journey
              </button>
              <button 
                onClick={() => scrollToSection(5)}
                className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/5 transition-colors"
              >
                Our Story
              </button>
            </div>
          </motion.div>
        </Section>

        {/* Section 1: Farm */}
        <Section id="section-1" className="items-end text-right">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-xl"
          >
            <div className="flex items-center justify-end gap-3 mb-4 text-[#8b5e3c]">
              <MapPin className="w-6 h-6" />
              <span className="uppercase tracking-widest font-bold">The Origin</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">High Altitude <br /> Sanctuary</h2>
            <p className="text-lg opacity-80 leading-relaxed">
              Our journey begins 1,800 meters above sea level in the volcanic soils of Ethiopia. Here, the cherries ripen slowly, absorbing the rich minerals of the earth.
            </p>
          </motion.div>
        </Section>

        {/* Section 2: Process */}
        <Section id="section-2">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="glass p-12 rounded-3xl"
            >
              <Wind className="w-12 h-12 mb-6 text-[#8b5e3c]" />
              <h2 className="text-4xl font-serif font-bold mb-4">Washed & Sun-Dried</h2>
              <p className="opacity-70 leading-relaxed mb-6">
                We use a traditional wet-processing method to ensure clarity of flavor. The beans are then dried on raised beds under the African sun for 14 days.
              </p>
              <ul className="space-y-4">
                {['Hand-picked at peak ripeness', 'Pure mountain water washing', 'Natural sun-drying process'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#8b5e3c]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Section>

        {/* Section 3: Roasting */}
        <Section id="section-3" className="items-center text-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-3xl"
          >
            <Thermometer className="w-12 h-12 mx-auto mb-6 text-[#8b5e3c]" />
            <h2 className="text-6xl font-serif font-bold mb-8">The Art of the Roast</h2>
            <div className="grid grid-cols-3 gap-8 mb-12">
              {[
                { label: 'Light', color: '#8b5e3c', desc: 'Floral & Bright' },
                { label: 'Medium', color: '#3d2b1f', desc: 'Balanced & Nutty' },
                { label: 'Dark', color: '#1a0f0a', desc: 'Bold & Smoky' }
              ].map((roast) => (
                <div key={roast.label} className="group cursor-pointer">
                  <div className="w-full aspect-square rounded-2xl mb-4 transition-transform group-hover:scale-105" style={{ backgroundColor: roast.color }} />
                  <h3 className="font-bold uppercase tracking-widest text-sm mb-1">{roast.label}</h3>
                  <p className="text-xs opacity-50">{roast.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* Section 4: Showcase */}
        <Section id="section-4">
          <div className="flex flex-col gap-12">
            <div className="flex justify-between items-end">
              <h2 className="text-5xl font-serif font-bold">Curated <br /> Collections</h2>
              <button 
                onClick={() => setIsShopModalOpen(true)}
                className="text-[#8b5e3c] font-bold flex items-center gap-2 hover:gap-4 transition-all"
              >
                VIEW ALL <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((product) => (
                <motion.div 
                  key={product.name}
                  whileHover={{ y: -10 }}
                  className="glass p-8 rounded-3xl flex flex-col gap-4 cursor-pointer group"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="w-full aspect-[3/4] bg-gradient-to-b from-white/5 to-transparent rounded-2xl overflow-hidden flex items-center justify-center">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                    <p className="text-sm opacity-50 mb-4">{product.notes}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-serif font-bold">{product.price}</span>
                      <button className="p-3 rounded-full bg-white/5 hover:bg-[#8b5e3c] transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* Section 5: Community */}
        <Section id="section-5" className="items-center text-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-4xl"
          >
            <Users className="w-12 h-12 mx-auto mb-6 text-[#8b5e3c]" />
            <h2 className="text-5xl font-serif font-bold mb-6">Join the Ritual</h2>
            <p className="text-lg opacity-70 mb-12 max-w-2xl mx-auto">
              Share your brewing moments with #BeanAndBrew. Join a community of coffee enthusiasts dedicated to the perfect cup.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-white/5">
                  <img 
                    src={`https://picsum.photos/seed/coffee-${i}/400/400`} 
                    alt="Community" 
                    className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* Footer */}
        <footer className="relative z-10 py-20 px-6 md:px-20 border-t border-white/10 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => scrollToSection(0)}>
              <Coffee className="w-8 h-8" />
              <span className="font-serif text-2xl font-bold tracking-tighter">BEAN & BREW</span>
            </div>
            <p className="opacity-50 text-sm leading-relaxed">
              Crafting exceptional coffee experiences since 2024. We believe in transparency, sustainability, and the art of the perfect brew.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Shop</h4>
              <ul className="space-y-4 text-sm opacity-50">
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => setIsShopModalOpen(true)}>Single Origin</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => setIsShopModalOpen(true)}>Blends</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => setIsShopModalOpen(true)}>Equipment</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => setIsShopModalOpen(true)}>Subscriptions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Learn</h4>
              <ul className="space-y-4 text-sm opacity-50">
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => scrollToSection(1)}>Brewing Guides</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => scrollToSection(5)}>Our Story</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => scrollToSection(1)}>Sustainability</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]" onClick={() => scrollToSection(5)}>Journal</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Social</h4>
              <ul className="space-y-4 text-sm opacity-50">
                <li className="cursor-pointer hover:text-[#8b5e3c]">Instagram</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]">Twitter</li>
                <li className="cursor-pointer hover:text-[#8b5e3c]">YouTube</li>
              </ul>
            </div>
          </div>
        </footer>
      </main>

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 h-1 bg-[#8b5e3c] z-[100]"
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
      />
    </div>
  );
}
