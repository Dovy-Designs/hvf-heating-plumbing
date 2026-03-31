import { useState, useEffect } from 'react';
import { Phone, Menu, X, Droplets, ShieldCheck, Clock, CheckCircle2, Star, ArrowRight, Instagram, Facebook, Twitter, Mail, MapPin, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Droplets className="text-white w-6 h-6" />
            </div>
            <span className={`text-2xl font-display font-bold ${isScrolled ? 'text-accent' : 'text-white'}`}>
              ELITE<span className="text-primary">FLOW</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Services', 'Gallery', 'Blog', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`font-medium transition-colors hover:text-primary ${isScrolled ? 'text-accent' : 'text-white'}`}
              >
                {item}
              </a>
            ))}
            <div className="flex items-center gap-4">
              <a href="tel:0800123456" className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all">
                <Phone size={18} />
                <span>0800 123 456</span>
              </a>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className={isScrolled ? 'text-accent' : 'text-white'} /> : <Menu className={isScrolled ? 'text-accent' : 'text-white'} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {['Home', 'Services', 'Gallery', 'Blog', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-accent text-lg font-display font-medium border-b border-gray-100 pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a href="tel:0800123456" className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg font-bold">
                <Phone size={20} />
                <span>EMERGENCY 24/7</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000"
          alt="Plumbing Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 px-3 py-1 rounded-full mb-6">
            <ShieldCheck className="text-secondary w-5 h-5" />
            <span className="text-secondary font-bold text-sm tracking-wider uppercase">Gas Safe Registered & Insured</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl text-white font-bold leading-tight mb-6">
            EXPERT PLUMBING <br />
            <span className="text-primary">SOLUTIONS</span> YOU CAN TRUST
          </h1>
          
          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            From emergency leaks to full bathroom renovations, Elite Flow provides reliable, 
            24/7 professional plumbing services across the region.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 group">
              GET A FREE QUOTE
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all">
              OUR SERVICES
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-white text-3xl font-bold font-display">15+</span>
              <span className="text-gray-400 text-sm uppercase tracking-widest">Years Experience</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-white text-3xl font-bold font-display">24/7</span>
              <span className="text-gray-400 text-sm uppercase tracking-widest">Emergency Support</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Badge */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="bg-white p-6 rounded-2xl shadow-2xl flex items-center gap-4"
        >
          <div className="bg-green-100 p-3 rounded-full">
            <CheckCircle2 className="text-secondary w-8 h-8" />
          </div>
          <div>
            <p className="text-accent font-bold text-lg">Rated 4.9/5</p>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Emergency Repairs",
      desc: "Burst pipes, major leaks, and urgent repairs handled 24/7 by our rapid response team.",
      icon: <Clock className="w-10 h-10" />,
      color: "bg-red-50 text-red-600"
    },
    {
      title: "Boiler Services",
      desc: "Installation, maintenance, and repairs for all major boiler brands by Gas Safe engineers.",
      icon: <ShieldCheck className="w-10 h-10" />,
      color: "bg-blue-50 text-primary"
    },
    {
      title: "Bathroom Fitting",
      desc: "Complete bathroom design and installation services to create your dream space.",
      icon: <Droplets className="w-10 h-10" />,
      color: "bg-green-50 text-secondary"
    },
    {
      title: "Drainage Solutions",
      desc: "Professional drain unblocking and CCTV surveys to identify and fix persistent issues.",
      icon: <Droplets className="w-10 h-10" />,
      color: "bg-gray-50 text-accent"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-widest mb-2">OUR EXPERTISE</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-accent mb-4">COMPREHENSIVE PLUMBING SERVICES</h3>
          <div className="w-20 h-1.5 bg-secondary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100"
            >
              <div className={`${s.color} p-4 rounded-xl inline-block mb-6`}>
                {s.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{s.title}</h4>
              <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
              <a href="#" className="text-primary font-bold flex items-center gap-2 group">
                Learn More <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-primary font-bold tracking-widest mb-2">OUR WORK</h2>
            <h3 className="text-4xl font-bold text-accent">RECENT PROJECTS & BEFORE/AFTER</h3>
          </div>
          <button className="bg-accent text-white px-6 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all">
            VIEW ALL PROJECTS
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
            >
              <img
                src={img}
                alt={`Project ${i}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl border-2 border-white px-4 py-2">VIEW PROJECT</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "James Wilson",
      date: "March 15, 2024",
      text: "Elite Flow saved us during a midnight pipe burst. They were here in 20 minutes and fixed everything professionally. Highly recommended!",
      rating: 5
    },
    {
      name: "Sarah Thompson",
      date: "February 28, 2024",
      text: "Had a new boiler installed. The team was clean, efficient, and the price was very competitive. Great communication throughout.",
      rating: 5
    },
    {
      name: "Michael Chen",
      date: "January 12, 2024",
      text: "Excellent bathroom renovation. The attention to detail in the tiling and fitting was superb. Transformed our old space completely.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-accent text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-bold tracking-widest mb-2">TESTIMONIALS</h2>
          <h3 className="text-4xl font-bold mb-4">WHAT OUR CUSTOMERS SAY</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl">
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">"{r.text}"</p>
              <div>
                <p className="font-bold text-lg">{r.name}</p>
                <p className="text-gray-500 text-sm">{r.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    {
      title: "5 Signs Your Boiler Needs a Service",
      category: "Maintenance",
      date: "March 20, 2024",
      img: "https://images.unsplash.com/photo-1585129777188-94600bc7b4b3?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "How to Prevent Frozen Pipes This Winter",
      category: "Tips & Tricks",
      date: "March 10, 2024",
      img: "https://images.unsplash.com/photo-1543674892-7d64d45df18b?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Choosing the Right Shower for Your Bathroom",
      category: "Design",
      date: "February 25, 2024",
      img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="blog" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-primary font-bold tracking-widest mb-2">PLUMBING TIPS</h2>
            <h3 className="text-4xl font-bold text-accent">LATEST FROM OUR BLOG</h3>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline">
            View All Posts <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="h-56 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <span className="text-secondary text-xs font-bold uppercase tracking-widest">{p.category}</span>
                <h4 className="text-xl font-bold mt-2 mb-4 group-hover:text-primary transition-colors">{p.title}</h4>
                <div className="flex justify-between items-center text-gray-500 text-sm">
                  <span>{p.date}</span>
                  <span className="flex items-center gap-1">Read More <ChevronRight size={14} /></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-accent text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Droplets className="text-primary w-8 h-8" />
              <span className="text-2xl font-display font-bold">ELITE<span className="text-primary">FLOW</span></span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your local plumbing experts providing reliable, professional, and affordable services. 
              Available 24/7 for all your emergency needs.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">QUICK LINKS</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Project Gallery</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">Plumbing Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">CONTACT US</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                <span>123 Plumber Lane, Water City, WC1 2AB</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <span>0800 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span>info@eliteflowplumbing.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">NEWSLETTER</h4>
            <p className="text-gray-400 mb-4">Get plumbing tips and exclusive offers.</p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              />
              <button className="bg-primary text-white py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© 2024 Elite Flow Plumbing. All rights reserved.</p>
          <div className="flex gap-6">
            <img src="https://via.placeholder.com/100x40?text=Gas+Safe" alt="Gas Safe" className="opacity-50 grayscale hover:grayscale-0 transition-all" />
            <img src="https://via.placeholder.com/100x40?text=Checkatrade" alt="Checkatrade" className="opacity-50 grayscale hover:grayscale-0 transition-all" />
            <img src="https://via.placeholder.com/100x40?text=Which%3F+Trusted" alt="Which? Trusted" className="opacity-50 grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans text-accent bg-white selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      
      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
          <div className="text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-bold mb-2">NEED AN EMERGENCY PLUMBER?</h3>
            <p className="text-blue-100 text-lg">We're available 24 hours a day, 7 days a week for urgent repairs.</p>
          </div>
          <a href="tel:0800123456" className="bg-white text-primary px-10 py-4 rounded-full font-bold text-xl hover:bg-gray-100 transition-all flex items-center gap-3 shadow-xl">
            <Phone className="animate-pulse" />
            CALL 0800 123 456
          </a>
        </div>
      </section>

      <Gallery />
      <Testimonials />
      <Blog />
      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 w-full md:hidden z-40 bg-white border-t border-gray-200 p-3 flex gap-3">
        <a href="tel:0800123456" className="flex-1 bg-primary text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2">
          <Phone size={18} /> CALL NOW
        </a>
        <button className="flex-1 bg-secondary text-white py-3 rounded-lg font-bold">
          GET QUOTE
        </button>
      </div>
    </div>
  );
}
