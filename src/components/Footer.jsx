import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFax } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Tentang Kami': [
      { name: 'Profil Perusahaan', path: '/profil' },
      { name: 'Visi & Misi', path: '/visi-misi' },
      { name: 'Sejarah', path: '/sejarah' },
      { name: 'Struktur Organisasi', path: '/struktur' },
      { name: 'Tata Kelola', path: '/tata-kelola' },
    ],
    'Layanan': [
      { name: 'Formulir Pelayanan', path: '/formulir' },
      { name: 'Formulir Perpajakan', path: '/formulir-pajak' },
      { name: 'Pengaduan', path: '/pengaduan' },
      { name: 'FAQ', path: '/faq' },
      { name: 'Kantor Cabang', path: '/cabang' },
    ],
    'Informasi': [
      { name: 'Publikasi', path: '/publikasi' },
      { name: 'Berita', path: '/berita' },
      { name: 'Laporan Tahunan', path: '/laporan' },
      { name: 'Kebijakan Privasi', path: '/privasi' },
      { name: 'Syarat & Ketentuan', path: '/syarat' },
    ],
  };

  const socialMedia = [
    { name: 'Facebook', icon: <FaFacebook />, url: 'https://facebook.com/asabri', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: <FaTwitter />, url: 'https://twitter.com/asabri', color: 'hover:text-sky-500' },
    { name: 'Instagram', icon: <FaInstagram />, url: 'https://instagram.com/asabri', color: 'hover:text-pink-600' },
    { name: 'YouTube', icon: <FaYoutube />, url: 'https://youtube.com/asabri', color: 'hover:text-red-600' },
    { name: 'LinkedIn', icon: <FaLinkedin />, url: 'https://linkedin.com/company/asabri', color: 'hover:text-blue-700' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-16 h-16 bg-asabri-gold flex items-center justify-center">
                <span className="text-slate-900 font-bold text-2xl">A</span>
              </div>
              <div>
                <span className="block font-bold text-xl">PT ASABRI</span>
                <span className="block text-sm text-gray-400">(Persero)</span>
              </div>
            </div>
            
            <p className="text-gray-400 mb-6 leading-relaxed">
              Memberikan jaminan perlindungan dan kesejahteraan yang berkelanjutan bagi keluarga besar TNI dan Polri Republik Indonesia.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-asabri-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Kantor Pusat</p>
                  <p className="text-sm text-gray-400">Jl. Mayjen Sutoyo No.11, Cililitan</p>
                  <p className="text-sm text-gray-400">Jakarta Timur 13630, Indonesia</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaPhone className="text-asabri-gold" />
                <div>
                  <p className="text-sm font-semibold">Call Center</p>
                  <p className="text-sm text-gray-400">15000-43 (24/7)</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaFax className="text-asabri-gold" />
                <div>
                  <p className="text-sm font-semibold">Fax</p>
                  <p className="text-sm text-gray-400">(021) 809-6239</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-asabri-gold" />
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="text-sm text-gray-400">info@asabri.co.id</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-lg font-bold mb-6 text-asabri-gold uppercase tracking-wider">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.name}>
                    <Link 
                      to={link.path} 
                      className="text-sm text-gray-400 hover:text-asabri-gold transition-colors flex items-center space-x-2 group"
                    >
                      <span className="w-0 h-0.5 bg-asabri-gold group-hover:w-4 transition-all duration-300"></span>
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Media */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400 uppercase tracking-wider">Ikuti Kami:</span>
              {socialMedia.map(social => (
                <a
                  key={social.name}
                  href={social.url}
                  className={`text-white text-xl ${social.color} transition-colors`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Certifications */}
            <div className="flex items-center space-x-4">
              <div className="border-2 border-asabri-gold px-4 py-2">
                <p className="text-xs font-bold text-asabri-gold">ISO 9001:2015</p>
              </div>
              <div className="border-2 border-asabri-gold px-4 py-2">
                <p className="text-xs font-bold text-asabri-gold">BUMN TERPERCAYA</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 space-y-2 md:space-y-0">
            <p>
              &copy; {currentYear} PT ASABRI (Persero). All Rights Reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link to="/privasi" className="hover:text-asabri-gold transition-colors">
                Kebijakan Privasi
              </Link>
              <span className="text-gray-600">|</span>
              <Link to="/syarat" className="hover:text-asabri-gold transition-colors">
                Syarat & Ketentuan
              </Link>
              <span className="text-gray-600">|</span>
              <Link to="/sitemap" className="hover:text-asabri-gold transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;