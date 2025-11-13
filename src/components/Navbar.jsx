import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      title: 'Beranda',
      path: '/',
    },
    {
      title: 'Tentang Kami',
      dropdown: [
        { title: 'Profil Perusahaan', path: '/profil' },
        { title: 'Visi & Misi', path: '/visi-misi' },
        { title: 'Sejarah', path: '/sejarah' },
        { title: 'Struktur Organisasi', path: '/struktur' },
      ],
    },
    {
      title: 'Layanan',
      dropdown: [
        { title: 'Formulir Pelayanan', path: '/formulir' },
        { title: 'Formulir Pajak', path: '/formulir-pajak' },
        { title: 'Pengaduan', path: '/pengaduan' },
        { title: 'FAQ', path: '/faq' },
      ],
    },
    {
      title: 'Publikasi',
      path: '/publikasi',
    },
    {
      title: 'Kontak',
      path: '/kontak',
    },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-asabri-gold flex items-center justify-center group-hover:bg-asabri-navy transition-colors">
              <span className="asabri-navy font-bold text-xl">A</span>
            </div>
            <div>
              <span className={`block font-bold text-lg tracking-tight ${
                isScrolled ? 'text-slate-900' : 'asabri-navy'
              }`}>
                PT ASABRI
              </span>
              <span className={`block text-xs ${
                isScrolled ? 'text-gray-600' : 'text-gray-300'
              }`}>
                (Persero)
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.path ? (
                  <Link
                    to={item.path}
                    className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                      isScrolled
                        ? 'text-slate-900 hover:text-asabri-gold'
                        : 'asabri-navy hover:text-asabri-gold'
                    } ${
                      location.pathname === item.path ? 'text-asabri-gold' : ''
                    }`}
                  >
                    {item.title}
                  </Link>
                ) : (
                  <button
                    className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors flex items-center space-x-1 ${
                      isScrolled
                        ? 'text-slate-900 hover:text-asabri-gold'
                        : 'asabri-navy hover:text-asabri-gold'
                    }`}
                  >
                    <span>{item.title}</span>
                    <FaChevronDown className="text-xs" />
                  </button>
                )}

                {/* Dropdown */}
                {item.dropdown && activeDropdown === index && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-white shadow-2xl border-t-4 border-asabri-gold"
                  >
                    {item.dropdown.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        to={subItem.path}
                        className="block px-6 py-3 text-sm text-slate-900 hover:bg-asabri-light hover:text-asabri-gold transition-colors border-b border-gray-100 last:border-b-0"
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/pengaduan"
              className="bg-asabri-gold text-slate-900 px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-yellow-500 transition-colors"
            >
              Hubungi Kami
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 ${
              isScrolled ? 'text-slate-900' : 'asabri-navy'
            }`}
          >
            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-2">
              {menuItems.map((item, index) => (
                <div key={index}>
                  {item.path ? (
                    <Link
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-asabri-light hover:text-asabri-gold transition-colors uppercase tracking-wider"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <>
                      <button
                        onClick={() =>
                          setActiveDropdown(activeDropdown === index ? null : index)
                        }
                        className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-asabri-light uppercase tracking-wider"
                      >
                        <span>{item.title}</span>
                        <FaChevronDown
                          className={`text-xs transition-transform ${
                            activeDropdown === index ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {activeDropdown === index && item.dropdown && (
                        <div className="pl-4 space-y-1">
                          {item.dropdown.map((subItem, subIndex) => (
                            <Link
                              key={subIndex}
                              to={subItem.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block px-4 py-2 text-sm text-gray-700 hover:text-asabri-gold"
                            >
                              {subItem.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
              <Link
                to="/pengaduan"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block bg-asabri-gold text-slate-900 px-4 py-3 text-sm font-bold text-center uppercase tracking-wider"
              >
                Hubungi Kami
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;