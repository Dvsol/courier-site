import React, { useState } from 'react';
import { 
  Truck, 
  Package, 
  Globe, 
  Clock, 
  Search, 
  CheckCircle, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Menu, 
  X,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [trackingId, setTrackingId] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [trackingResult, setTrackingResult] = useState<string | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    setIsTracking(true);
    setTimeout(() => {
      setIsTracking(false);
      setTrackingResult(`Package ${trackingId} is currently in transit to London Hub.`);
    }, 1500);
  };

  const services = [
    {
      title: "Same-Day Delivery",
      description: "Urgent shipments delivered within hours across the city. Perfect for documents and time-sensitive parcels.",
      icon: <Clock className="w-8 h-8 text-orange" />,
      tag: "Fastest"
    },
    {
      title: "Express Courier",
      description: "Next-day delivery guaranteed. Reliable and secure handling for your valuable items.",
      icon: <Zap className="w-8 h-8 text-orange" />,
      tag: "Popular"
    },
    {
      title: "Bulk Shipping",
      description: "Cost-effective solutions for large volumes and heavy freight. Specialized logistics for businesses.",
      icon: <Package className="w-8 h-8 text-orange" />,
      tag: "Business"
    },
    {
      title: "International Delivery",
      description: "Global reach with local expertise. Seamless customs clearance and door-to-door service worldwide.",
      icon: <Globe className="w-8 h-8 text-orange" />,
      tag: "Global"
    }
  ];

  const steps = [
    { title: "Book", description: "Schedule your pickup online or via our app in seconds.", icon: <Search className="w-12 h-12" /> },
    { title: "Pick Up", description: "Our professional courier arrives at your doorstep on time.", icon: <Truck className="w-12 h-12" /> },
    { title: "Delivered", description: "Real-time tracking until your package reaches its destination.", icon: <CheckCircle className="w-12 h-12" /> }
  ];

  const pricing = [
    { name: "Basic", price: "£4.99", features: ["Standard 3-5 day delivery", "Basic tracking", "Up to 2kg", "Email support"], recommended: false },
    { name: "Standard", price: "£12.99", features: ["Next-day delivery", "Real-time GPS tracking", "Up to 10kg", "Priority support", "Insurance up to £50"], recommended: true },
    { name: "Express", price: "£24.99", features: ["Same-day delivery", "Instant notifications", "Up to 25kg", "24/7 Dedicated support", "Full insurance coverage"], recommended: false }
  ];

  const testimonials = [
    { name: "Sarah Jenkins", role: "E-commerce Owner", content: "SwiftRoute changed how we handle our local deliveries. Their same-day service is incredibly reliable and our customers love the tracking feature.", rating: 5 },
    { name: "Mark Thompson", role: "Legal Consultant", content: "I often have urgent documents that need to be across town in an hour. SwiftRoute has never missed a deadline. Professional and fast.", rating: 5 },
    { name: "Elena Rodriguez", role: "Individual Shipper", content: "Sent a fragile gift to my family abroad. It arrived perfectly intact and much faster than I expected. Great international rates too!", rating: 4 }
  ];

  return (
    <div className="min-h-screen font-sans bg-white text-navy">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-navy/90 backdrop-blur-md text-white py-4 px-6 md:px-12 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="bg-orange p-2 rounded-lg">
            <Truck className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tighter">SWIFT<span className="text-orange">ROUTE</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-widest">
          <a href="#services" className="hover:text-orange transition-colors">Services</a>
          <a href="#how-it-works" className="hover:text-orange transition-colors">How it Works</a>
          <a href="#tracking" className="hover:text-orange transition-colors">Tracking</a>
          <a href="#pricing" className="hover:text-orange transition-colors">Pricing</a>
          <a href="#contact" className="bg-orange hover:bg-orange-hover px-6 py-2 rounded-full transition-all transform hover:scale-105">Book Now</a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-navy pt-24 px-6 flex flex-col gap-6 text-2xl font-bold text-white md:hidden"
          >
            <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it Works</a>
            <a href="#tracking" onClick={() => setIsMenuOpen(false)}>Tracking</a>
            <a href="#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <a href="#contact" className="text-orange" onClick={() => setIsMenuOpen(false)}>Book Now</a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 bg-navy overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange/5 skew-x-12 transform translate-x-1/4" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-orange/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-orange/20 text-orange text-xs font-bold uppercase tracking-widest mb-6">
              Fastest Delivery in the UK
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[0.9] mb-6 tracking-tighter">
              Reliable, Same-Day Delivery, <span className="text-orange">Locally and Beyond.</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
              SwiftRoute provides premium courier solutions with real-time tracking and guaranteed delivery windows. Your package, our priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-orange hover:bg-orange-hover text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all group text-center">
                Book a Delivery <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#tracking" className="border border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all text-center">
                Track Package
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1586769852044-692d6e692453?auto=format&fit=crop&q=80&w=1000" 
                alt="Courier Delivery" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-2xl flex items-center gap-4">
                <div className="bg-orange p-3 rounded-xl">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold">Secure Handling</p>
                  <p className="text-white/60 text-xs">Full insurance on every parcel</p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 border-t-4 border-r-4 border-orange rounded-tr-3xl" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-4 border-l-4 border-orange rounded-bl-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-navy text-4xl md:text-5xl font-black mb-4 tracking-tight">Our Premium Services</h2>
            <p className="text-navy/60 max-w-2xl mx-auto text-lg">
              Tailored logistics solutions designed to meet the demands of modern businesses and individuals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-white border border-navy/5 shadow-xl shadow-navy/5 flex flex-col h-full"
              >
                <div className="mb-6 bg-orange/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </div>
                <span className="text-orange text-[10px] font-black uppercase tracking-[0.2em] mb-2">{service.tag}</span>
                <h3 className="text-navy text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-navy/60 leading-relaxed mb-6 flex-grow">{service.description}</p>
                <a href="#contact" className="text-navy font-bold flex items-center gap-2 group">
                  Learn More <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 md:px-12 bg-navy text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">How It Works</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Three simple steps to get your package from A to B with zero stress.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-orange/30 to-transparent -translate-y-1/2 z-0" />
            
            {steps.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-orange flex items-center justify-center mb-8 shadow-2xl shadow-orange/20 border-4 border-navy">
                  <span className="text-white">{step.icon}</span>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-8xl font-black text-white/5 pointer-events-none">
                  0{idx + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-white/60 leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracking Section */}
      <section id="tracking" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-navy rounded-[2.5rem] p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full" />
              <div className="absolute bottom-10 right-10 w-64 h-64 border border-white rounded-full" />
            </div>

            <h2 className="text-white text-3xl md:text-4xl font-black mb-8 relative z-10">Track Your Package</h2>
            <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4 relative z-10">
              <div className="flex-grow relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Enter Tracking ID (e.g. SR-12345)" 
                  className="w-full bg-white/10 border border-white/20 rounded-full py-4 pl-12 pr-6 text-white placeholder:text-white/40 focus:outline-none focus:border-orange transition-colors"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                />
              </div>
              <button 
                type="submit" 
                disabled={isTracking}
                className="bg-orange hover:bg-orange-hover text-white px-10 py-4 rounded-full font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isTracking ? 'Searching...' : 'Track Now'}
              </button>
            </form>

            <AnimatePresence>
              {trackingResult && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-6 bg-white/5 border border-white/10 rounded-2xl text-white text-left flex items-start gap-4"
                >
                  <div className="bg-green-500/20 p-2 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Status Found</p>
                    <p className="text-white/70">{trackingResult}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-navy text-4xl md:text-5xl font-black mb-4 tracking-tight">Simple, Transparent Pricing</h2>
            <p className="text-navy/60 max-w-2xl mx-auto text-lg">
              No hidden fees. Choose the plan that fits your delivery needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, idx) => (
              <div 
                key={idx} 
                className={`p-10 rounded-[2rem] bg-white border ${plan.recommended ? 'border-orange shadow-2xl shadow-orange/10 scale-105 z-10' : 'border-navy/5 shadow-xl shadow-navy/5'} flex flex-col`}
              >
                {plan.recommended && (
                  <span className="bg-orange text-white text-[10px] font-black uppercase tracking-widest py-1 px-3 rounded-full self-start mb-6">
                    Recommended
                  </span>
                )}
                <h3 className="text-navy text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black text-navy">{plan.price}</span>
                  <span className="text-navy/40 text-sm">/ delivery</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-navy/70">
                      <CheckCircle className="w-5 h-5 text-orange shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-full font-bold transition-all ${plan.recommended ? 'bg-orange text-white hover:bg-orange-hover' : 'bg-navy text-white hover:bg-navy/90'}`}>
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-navy text-4xl md:text-5xl font-black mb-4 tracking-tight">Trusted by Thousands</h2>
            <p className="text-navy/60 max-w-2xl mx-auto text-lg">
              Don't just take our word for it. Here's what our customers have to say.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-gray-50 border border-navy/5 relative">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-orange fill-orange' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-navy/80 italic mb-8 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy/10 flex items-center justify-center font-bold text-navy">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-navy">{t.name}</p>
                    <p className="text-navy/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Booking Form */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-navy relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-80 h-80 bg-orange rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-orange rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 relative z-10">
          <div>
            <h2 className="text-white text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to Ship? <br /><span className="text-orange">Let's Get Started.</span></h2>
            <p className="text-white/60 text-lg mb-12 max-w-md">
              Fill out the form to book a delivery or request a custom quote for your business needs.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Phone className="w-6 h-6 text-orange" />
                </div>
                <div>
                  <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Call Us</p>
                  <p className="text-white text-xl font-bold">+44 (0) 20 7946 0123</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Mail className="w-6 h-6 text-orange" />
                </div>
                <div>
                  <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Email Us</p>
                  <p className="text-white text-xl font-bold">hello@swiftroute.co.uk</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <MapPin className="w-6 h-6 text-orange" />
                </div>
                <div>
                  <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Visit Us</p>
                  <p className="text-white text-xl font-bold">123 Logistics Way, London, EC1A 1BB</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-navy/60 text-xs font-bold uppercase tracking-widest">Full Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-navy/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-orange transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-navy/60 text-xs font-bold uppercase tracking-widest">Phone Number</label>
                  <input type="tel" className="w-full bg-gray-50 border border-navy/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-orange transition-colors" placeholder="+44 7700 900123" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-navy/60 text-xs font-bold uppercase tracking-widest">Pickup Address</label>
                <input type="text" className="w-full bg-gray-50 border border-navy/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-orange transition-colors" placeholder="Street, City, Postcode" />
              </div>
              <div className="space-y-2">
                <label className="text-navy/60 text-xs font-bold uppercase tracking-widest">Delivery Address</label>
                <input type="text" className="w-full bg-gray-50 border border-navy/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-orange transition-colors" placeholder="Street, City, Postcode" />
              </div>
              <div className="space-y-2">
                <label className="text-navy/60 text-xs font-bold uppercase tracking-widest">Package Size</label>
                <select className="w-full bg-gray-50 border border-navy/5 rounded-2xl py-4 px-6 focus:outline-none focus:border-orange transition-colors appearance-none">
                  <option>Small (Up to 2kg)</option>
                  <option>Medium (2kg - 10kg)</option>
                  <option>Large (10kg - 25kg)</option>
                  <option>Extra Large (25kg+)</option>
                </select>
              </div>
              <button className="w-full bg-orange hover:bg-orange-hover text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                Schedule Pickup
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy pt-20 pb-10 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-orange p-2 rounded-lg">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-extrabold tracking-tighter text-white">SWIFT<span className="text-orange">ROUTE</span></span>
              </div>
              <p className="text-white/40 leading-relaxed">
                Premium logistics and courier services for the modern world. Reliable, fast, and secure delivery solutions locally and globally.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-orange transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Services</h4>
              <ul className="space-y-4 text-white/40">
                <li><a href="#" className="hover:text-orange transition-colors">Same-Day Delivery</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Express Courier</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Bulk Shipping</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">International Delivery</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Company</h4>
              <ul className="space-y-4 text-white/40">
                <li><a href="#" className="hover:text-orange transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Our Fleet</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Sustainability</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Support</h4>
              <ul className="space-y-4 text-white/40">
                <li><a href="#" className="hover:text-orange transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Tracking FAQ</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-sm">
            <p>© 2026 SwiftRoute Logistics Ltd. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
