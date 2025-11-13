import { motion } from 'framer-motion';
import { FaNewspaper, FaCalendarAlt, FaArrowRight, FaTag } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import React from 'react';

const NewsSection = () => {
  const news = [
    {
      id: 1,
      title: 'ASABRI Raih Penghargaan BUMN Terbaik 2024',
      category: 'Penghargaan',
      date: '20 Oktober 2024',
      excerpt: 'PT ASABRI (Persero) berhasil meraih penghargaan sebagai BUMN terbaik dalam kategori pelayanan publik tahun 2024 dari Kementerian BUMN.',
      image: 'bg-gradient-to-br from-blue-600 to-blue-800',
      featured: true,
    },
    {
      id: 2,
      title: 'Peluncuran Aplikasi Mobile ASABRI',
      category: 'Teknologi',
      date: '15 Oktober 2024',
      excerpt: 'Aplikasi mobile resmi ASABRI kini tersedia di Google Play Store dan Apple App Store untuk memudahkan akses layanan peserta.',
      image: 'bg-gradient-to-br from-green-600 to-green-800',
      featured: false,
    },
    {
      id: 3,
      title: 'Kerjasama Strategis dengan Bank BUMN',
      category: 'Kemitraan',
      date: '10 Oktober 2024',
      excerpt: 'ASABRI menjalin kerjasama dengan bank BUMN untuk meningkatkan layanan pembayaran dan kemudahan transaksi bagi peserta.',
      image: 'bg-gradient-to-br from-purple-600 to-purple-800',
      featured: false,
    },
    {
      id: 4,
      title: 'Program Edukasi Keuangan untuk Peserta',
      category: 'Program',
      date: '5 Oktober 2024',
      excerpt: 'ASABRI meluncurkan program edukasi keuangan untuk meningkatkan literasi finansial peserta dan keluarga.',
      image: 'bg-gradient-to-br from-orange-600 to-orange-800',
      featured: false,
    },
    {
      id: 5,
      title: 'Laporan Keuangan Q3 2024 Terpublikasi',
      category: 'Laporan',
      date: '1 Oktober 2024',
      excerpt: 'Laporan keuangan kuartal III tahun 2024 menunjukkan kinerja positif dengan pertumbuhan aset yang signifikan.',
      image: 'bg-gradient-to-br from-red-600 to-red-800',
      featured: false,
    },
  ];

  // Get the featured news item
  const featuredNews = news.find(item => item.featured) || news[0];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-50 to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
        >
          <div>
            <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">BERITA TERKINI</p>
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-4">
              Informasi & <span className="font-bold">Berita Terbaru</span>
            </h2>
            <div className="w-24 h-1 bg-asabri-gold"></div>
          </div>
          <Link
            to="/publikasi"
            className="mt-6 md:mt-0 group flex items-center space-x-2 text-slate-900 hover:text-asabri-gold font-semibold uppercase text-sm tracking-wider transition-colors"
          >
            <span>Lihat Semua Berita</span>
            <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>

        {/* News Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured News */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:row-span-2"
          >
            <Link to={`/publikasi/${featuredNews.id}`} className="group block h-full">
              <div className="relative h-full border-2 border-gray-200 hover:border-asabri-gold transition-all duration-300 overflow-hidden">
                {/* Image */}
                <div className={`${featuredNews.image} h-96 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"></div>
                  
                  {/* Featured Badge */}
                  <div className="absolute top-6 left-6 bg-asabri-gold text-slate-900 px-4 py-2 font-bold text-xs uppercase tracking-wider">
                    Featured
                  </div>

                  {/* Category & Date */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center space-x-4 text-white/80 text-sm mb-3">
                      <div className="flex items-center space-x-2">
                        <FaTag />
                        <span>{featuredNews.category}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FaCalendarAlt />
                        <span>{featuredNews.date}</span>
                      </div>
                    </div>
                    <h3 className="text-white text-2xl md:text-3xl font-bold mb-3 group-hover:text-asabri-gold transition-colors">
                      {featuredNews.title}
                    </h3>
                    <p className="text-white/90 text-sm line-clamp-2">
                      {featuredNews.excerpt}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Regular News */}
          <div className="space-y-6">
            {news.slice(1).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/publikasi/${item.id}`} className="group block">
                  <div className="flex gap-4 border-2 border-gray-200 hover:border-asabri-gold p-4 transition-all duration-300 hover:shadow-lg">
                    {/* Image */}
                    <div className={`${item.image} w-32 h-32 flex-shrink-0 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <FaNewspaper className="text-white text-3xl" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 text-xs text-gray-500 mb-2">
                        <span className="bg-slate-900 text-asabri-gold px-2 py-1 font-bold uppercase tracking-wider">
                          {item.category}
                        </span>
                        <div className="flex items-center space-x-1">
                          <FaCalendarAlt />
                          <span>{item.date}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-asabri-gold mb-2 line-clamp-2 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '500+', label: 'Berita Dipublikasi' },
            { value: '50+', label: 'Laporan Tahunan' },
            { value: '100+', label: 'Artikel' },
            { value: '24/7', label: 'Update Informasi' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-slate-50 border-l-4 border-asabri-gold">
              <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{stat.value}</p>
              <p className="text-gray-600 text-sm uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsSection;