import { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  Info, 
  ShoppingBag, 
  Printer, 
  Mail, 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Clock, 
  Star,
  CheckCircle,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

type Page = 'home' | 'about' | 'products' | 'xerox' | 'contact';

// Scroll Reveal Hook
function useScrollReveal(threshold = 0.1) {
  const [isVisible, setIsVisible] = useState(false);
  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const current = targetRef.current;
    if (!current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold }
    );

    observer.observe(current);
    return () => observer.disconnect();
  }, [threshold]);

  return [targetRef, isVisible] as [React.RefObject<HTMLDivElement>, boolean];
}

// Scroll Reveal Component
function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Navigation Component
function Navigation({ currentPage, setCurrentPage }: { currentPage: Page; setCurrentPage: (page: Page) => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pages = [
    { id: 'home' as Page, label: 'Home', icon: Home },
    { id: 'about' as Page, label: 'About Us', icon: Info },
    { id: 'products' as Page, label: 'Products', icon: ShoppingBag, hasDropdown: true },
    { id: 'xerox' as Page, label: 'Xerox Services', icon: Printer },
    { id: 'contact' as Page, label: 'Contact', icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            <ShoppingBag className="h-8 w-8 text-blue-600" />
            <div className="ml-2">
              <h1 className="text-sm font-bold text-blue-600">SATHAPPAN</h1>
              <p className="text-xs text-gray-500">Stationery Store</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {pages.map((page) => (
              <div key={page.id} className="relative group">
                <button
                  onClick={() => setCurrentPage(page.id)}
                  className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                    currentPage === page.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <page.icon className="h-4 w-4 mr-2" />
                  {page.label}
                  {page.hasDropdown && <ChevronDown className="h-4 w-4 ml-1" />}
                </button>

                {/* Dropdown for Products */}
                {page.id === 'products' && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                    <div className="py-2">
                      <button onClick={() => setCurrentPage('products')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        School Supplies
                      </button>
                      <button onClick={() => setCurrentPage('products')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        Office Supplies
                      </button>
                      <button onClick={() => setCurrentPage('products')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        Art Materials
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-blue-50 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => {
                  setCurrentPage(page.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-300 ${
                  currentPage === page.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-blue-50'
                }`}
              >
                <page.icon className="h-5 w-5 mr-3" />
                {page.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

// Footer Component
function Footer({ setCurrentPage }: { setCurrentPage: (page: Page) => void }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <ShoppingBag className="h-8 w-8 text-blue-400" />
              <div className="ml-2">
                <h3 className="font-bold text-blue-400">SATHAPPAN</h3>
                <p className="text-xs text-gray-400">Stationery Store</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted partner for all stationery and printing needs since 1995.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setCurrentPage('home')} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('about')} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('products')} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Products
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('xerox')} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Xerox Services
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('contact')} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Black & White Xerox</li>
              <li>• Color Xerox</li>
              <li>• Printing Services</li>
              <li>• Lamination</li>
              <li>• Spiral Binding</li>
              <li>• Photo Copies</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-1 text-blue-400" />
                <span>123 Main Street, City Center, Tamil Nadu, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-blue-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-blue-400" />
                <span>Mon - Sat: 9AM - 8PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Sathappan Stationery Store. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// WhatsApp Button Component
function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110 hover:shadow-green-500/50 animate-pulse"
      title="Chat on WhatsApp"
    >
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

// Hero Section
function Hero({ setCurrentPage }: { setCurrentPage: (page: Page) => void }) {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <ScrollReveal>
            <div className="inline-flex items-center justify-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl mb-8">
              <ShoppingBag className="h-16 w-16" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Sathappan Stationery Store
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Your One-Stop Stationery & Xerox Solution
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setCurrentPage('products')}
                className="group bg-white text-blue-600 px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center"
              >
                Explore Products
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setCurrentPage('contact')}
                className="group bg-transparent border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center"
              >
                Contact Us
                <Phone className="ml-2 h-5 w-5" />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-300" />
                <span>Quality Products</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-300" />
                <span>Competitive Prices</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-300" />
                <span>Fast Services</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-300" />
                <span>25+ Years Experience</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}

// Featured Products Section
function FeaturedProducts({ setCurrentPage }: { setCurrentPage: (page: Page) => void }) {
  const products = [
    { name: 'Premium Pens', price: '₹25 - ₹500', icon: '🖊️', category: 'Writing' },
    { name: 'Notebooks', price: '₹30 - ₹300', icon: '📓', category: 'Paper' },
    { name: 'School Supplies', price: '₹10 - ₹500', icon: '🎒', category: 'Education' },
    { name: 'Office Essentials', price: '₹50 - ₹1000', icon: '📁', category: 'Office' },
    { name: 'Art Materials', price: '₹20 - ₹800', icon: '🎨', category: 'Art' },
    { name: 'Files & Folders', price: '₹15 - ₹200', icon: '📂', category: 'Organization' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our wide range of quality stationery products for all your needs
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ScrollReveal key={product.name} delay={index * 100}>
              <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-blue-50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 border border-gray-100 hover:border-blue-200">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {product.icon}
                </div>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full mb-3">
                  {product.category}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-blue-600 font-semibold">{product.price}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('products')}
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// Services Highlight Section
function ServicesHighlight({ setCurrentPage }: { setCurrentPage: (page: Page) => void }) {
  const services = [
    { name: 'Black & White Xerox', description: 'High-quality B&W copies at competitive rates', icon: Printer },
    { name: 'Color Xerox', description: 'Vibrant color copies for all your needs', icon: Printer },
    { name: 'Printing Services', description: 'Professional printing for documents & photos', icon: Printer },
    { name: 'Lamination', description: 'Protect your documents with lamination', icon: Printer },
    { name: 'Spiral Binding', description: 'Professional binding for reports & books', icon: Printer },
    { name: 'Photo Copies', description: 'Quick & affordable photo copying', icon: Printer },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Xerox & Printing Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Fast, reliable, and affordable printing services for all your needs
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.name} delay={index * 100}>
              <div className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 hover:border-blue-300 flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                  <service.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{service.name}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('xerox')}
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View Pricing & Details
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    {
      name: 'Rama Krishnan',
      role: 'School Teacher',
      rating: 5,
      text: 'Best stationery store in town! They have everything I need for my class at very reasonable prices.',
    },
    {
      name: 'Priya Lakshmi',
      role: 'College Student',
      rating: 5,
      text: 'Their xerox and printing services are excellent. Fast service and great quality every time!',
    },
    {
      name: 'Siva Kumar',
      role: 'Business Owner',
      rating: 5,
      text: 'I\'ve been their customer for 10 years. Reliable service and always very helpful staff.',
    },
  ];

  return (
    <section className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Trusted by thousands of customers over 25+ years
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 100}>
              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-blue-600">{testimonial.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection({ setCurrentPage }: { setCurrentPage: (page: Page) => void }) {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Visit Our Store?
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Come visit us for all your stationery and printing needs. We're here to help you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setCurrentPage('contact')}
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Get Directions
              </button>
              <a
                href="tel:+919876543210"
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// Home Page
function HomePage({ setCurrentPage }: { setCurrentPage: (page: Page) => void }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero setCurrentPage={setCurrentPage} />
      <FeaturedProducts setCurrentPage={setCurrentPage} />
      <ServicesHighlight setCurrentPage={setCurrentPage} />
      <Testimonials />
      <CTASection setCurrentPage={setCurrentPage} />
    </>
  );
}

// About Page
function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl text-blue-100">Serving our community with quality stationery since 1995</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                <p className="text-gray-600 mb-4">
                  Sathappan Stationery Store was established in 1995 with a simple mission: to provide quality stationery products at affordable prices to our community.
                </p>
                <p className="text-gray-600 mb-4">
                  What started as a small shop has grown into a trusted destination for students, teachers, office workers, and businesses alike. Over the years, we've expanded our offerings to include comprehensive printing and xerox services.
                </p>
                <p className="text-gray-600 mb-4">
                  Our commitment to quality, competitive pricing, and excellent customer service has made us one of the most preferred stationery stores in the region.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <ShoppingBag className="h-24 w-24 text-blue-600 mx-auto mb-4" />
                  <p className="text-2xl font-bold text-gray-900">25+ Years</p>
                  <p className="text-gray-600">Of Trusted Service</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600">
                  To provide high-quality stationery products and printing services at competitive prices while maintaining exceptional customer satisfaction. We aim to be the first choice for all stationery needs in our community.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Star className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600">
                  To continue growing as a trusted provider of stationery and printing solutions, adapting to changing customer needs while maintaining our core values of quality, affordability, and excellent service.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '25+', label: 'Years Experience' },
              { value: '10K+', label: 'Happy Customers' },
              { value: '500+', label: 'Products' },
              { value: '50+', label: 'Daily Visitors' },
            ].map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 100}>
                <div>
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="text-blue-100">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Here's what makes us different from the rest
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Quality Products', desc: 'We stock only genuine, high-quality products from trusted brands.' },
              { title: ' Competitive Prices', desc: 'Our prices are among the best in the market without compromising quality.' },
              { title: 'Fast Service', desc: 'Quick turnaround on all xerox and printing services.' },
              { title: 'Expert Staff', desc: 'Knowledgeable and friendly staff to help you find what you need.' },
              { title: 'Wide Range', desc: 'Extensive selection of stationery for all your needs.' },
              { title: 'Convenient Location', desc: 'Easy to find and accessible from all parts of the city.' },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 100}>
                <div className="flex items-start p-6 rounded-xl hover:bg-blue-50 transition-colors">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mr-4" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Products Page
function ProductsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    {
      name: 'School Supplies',
      products: [
        { name: 'Notebooks (200 pages)', price: 45, image: '📓' },
        { name: 'Pens (Box of 10)', price: 120, image: '🖊️' },
        { name: 'Pencils (Box of 12)', price: 60, image: '✏️' },
        { name: 'Erasers', price: 10, image: '🧹' },
        { name: 'Geometry Box', price: 150, image: '📐' },
        { name: 'School Bag', price: 450, image: '🎒' },
        { name: 'Water Bottle', price: 180, image: '🍶' },
        { name: 'Lunch Box', price: 200, image: '🥪' },
      ],
    },
    {
      name: 'Office Supplies',
      products: [
        { name: 'A4 Paper (Ream 500)', price: 350, image: '📄' },
        { name: 'File Folders', price: 35, image: '📁' },
        { name: 'Binders', price: 120, image: '📒' },
        { name: 'Stapler', price: 85, image: '📎' },
        { name: 'Calculator', price: 450, image: '🔢' },
        { name: 'Desk Organizer', price: 280, image: '🗂️' },
        { name: 'Marker Pens', price: 45, image: '🖍️' },
        { name: 'Whiteboard', price: 550, image: '📋' },
      ],
    },
    {
      name: 'Art Materials',
      products: [
        { name: 'Sketch Book', price: 180, image: '🎨' },
        { name: 'Color Pencils (Set of 24)', price: 250, image: '🖍️' },
        { name: 'Oil Pastels', price: 200, image: '🎨' },
        { name: 'Water Colors', price: 350, image: '🌈' },
        { name: 'Paint Brushes', price: 150, image: '🖌️' },
        { name: 'Canvas', price: 250, image: '🖼️' },
        { name: 'Craft Paper', price: 80, image: '🎯' },
        { name: 'Glue', price: 45, image: '🔗' },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
            <p className="text-xl text-blue-100">Quality stationery for every need</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Products */}
      {categories.map((category, catIndex) => (
        <section key={category.name} className={`py-16 ${catIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">{category.name}</h2>
                <div className="w-20 h-1 bg-blue-600 mt-2"></div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {category.products.map((product, prodIndex) => (
                <ScrollReveal key={product.name} delay={prodIndex * 50}>
                  <div className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {product.image}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-xl font-bold text-blue-600">₹{product.price}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

// Xerox Services Page
function XeroxServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    { name: 'Black & White Xerox', desc: 'Single Side: ₹1/page | Double Side: ₹2/page', icon: Printer },
    { name: 'Color Xerox', desc: 'A4 Size: ₹5/page | A3 Size: ₹10/page', icon: Printer },
    { name: 'Printing (B&W)', desc: 'A4: ₹2/page | Letter: ₹1.50/page', icon: Printer },
    { name: 'Printing (Color)', desc: 'A4: ₹10/page | Photo: ₹25/page', icon: Printer },
    { name: 'Lamination', desc: 'A4: ₹10 | A3: ₹15 | ID Card: ₹5', icon: Printer },
    { name: 'Spiral Binding', desc: 'Black Coil: ₹30 | Blue Coil: ₹35 | White: ₹40', icon: Printer },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Xerox & Printing Services</h1>
            <p className="text-xl text-blue-100">Fast, reliable, and affordable</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We offer a comprehensive range of printing and document services
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ScrollReveal key={service.name} delay={index * 100}>
                <div className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-200">
                  <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-700 transition-colors">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 text-lg font-semibold">{service.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Complete Price List</h2>
              <p className="text-gray-600">Transparent pricing with no hidden charges</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="py-4 px-6 text-left font-semibold">Service</th>
                    <th className="py-4 px-6 text-left font-semibold">Type</th>
                    <th className="py-4 px-6 text-right font-semibold">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { service: 'Black & White Xerox', type: 'A4 Single Side', price: '₹1/page' },
                    { service: 'Black & White Xerox', type: 'A4 Double Side', price: '₹2/page' },
                    { service: 'Color Xerox', type: 'A4 Size', price: '₹5/page' },
                    { service: 'Color Xerox', type: 'A3 Size', price: '₹10/page' },
                    { service: 'Printing (B&W)', type: 'A4 Page', price: '₹2/page' },
                    { service: 'Printing (B&W)', type: 'Letter Size', price: '₹1.50/page' },
                    { service: 'Printing (Color)', type: 'A4 Page', price: '₹10/page' },
                    { service: 'Printing (Color)', type: 'Photo Print', price: '₹25/page' },
                    { service: 'Lamination', type: 'A4 Size', price: '₹10' },
                    { service: 'Lamination', type: 'A3 Size', price: '₹15' },
                    { service: 'Lamination', type: 'ID Card', price: '₹5' },
                    { service: 'Spiral Binding', type: 'Black Coil', price: '₹30' },
                    { service: 'Spiral Binding', type: 'Blue Coil', price: '₹35' },
                    { service: 'Spiral Binding', type: 'White Coil', price: '₹40' },
                  ].map((item, index) => (
                    <tr key={index} className="hover:bg-blue-50 transition-colors">
                      <td className="py-4 px-6 text-gray-900">{item.service}</td>
                      <td className="py-4 px-6 text-gray-600">{item.type}</td>
                      <td className="py-4 px-6 text-right font-semibold text-blue-600">{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
              <p className="text-yellow-800 font-semibold">💡 Special Offer!</p>
              <p className="text-yellow-700">Get 20% discount on bulk orders (100+ pages). Contact us for corporate rates!</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Our Printing Services?</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'High Quality', desc: 'State-of-the-art equipment for crisp, clear prints every time.' },
              { title: 'Fast Turnaround', desc: 'Most orders completed within the same day.' },
              { title: 'Bulk Discounts', desc: 'Special rates for large orders and regular customers.' },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 100}>
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Contact Page
function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-blue-100">We'd love to hear from you</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <ScrollReveal>
              <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Visit Our Store</h3>
                <p className="text-gray-600">123 Main Street, City Center</p>
                <p className="text-gray-600">Tamil Nadu, India - 600001</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600">+91 98765 43210</p>
                <p className="text-gray-600">+91 98765 43211</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Working Hours</h3>
                <p className="text-gray-600">Monday - Saturday</p>
                <p className="text-gray-600">9:00 AM - 8:00 PM</p>
              </div>
            </ScrollReveal>
          </div>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 hover:shadow-lg flex items-center justify-center"
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    Send Message
                  </button>
                </form>

                <div className="mt-6">
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-green-500 text-white py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:shadow-lg flex items-center justify-center"
                  >
                    <svg className="h-6 w-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Find Us on Map</h2>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125337.56463683285!2d80.18238695603757!3d12.972443910929002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f6364359214d%3A0x9a4b8e0c9a2b6c3d!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1645000000000!5m2!1sen!2sin"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                <div className="mt-8 bg-blue-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">📍 Location</h3>
                  <p className="text-gray-600 mb-2">
                    We are conveniently located in the heart of the city center, easily accessible by public transport and with ample parking space nearby.
                  </p>
                  <p className="text-gray-600">
                    Look for our blue signage next to the main road. We're just 2 minutes from the Central Bus Stand!
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

// Main App
function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'products':
        return <ProductsPage />;
      case 'xerox':
        return <XeroxServicesPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
      <WhatsAppButton />
    </div>
  );
}

export default App;