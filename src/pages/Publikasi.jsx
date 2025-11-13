import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaNewspaper, FaFileAlt, FaCalendarAlt, FaArrowRight, FaFilter, FaSearch } from 'react-icons/fa';

const Publikasi = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'Semua' },
    { id: 'news', name: 'Berita' },
    { id: 'report', name: 'Laporan' },
    { id: 'announcement', name: 'Pengumuman' },
    { id: 'article', name: 'Artikel' },
  ];

  const publications = [
    {
      id: 1,
      title: 'ASABRI Raih Penghargaan BUMN Terbaik 2024',
      category: 'news',
      date: '20 Oktober 2024',
      excerpt: 'PT ASABRI (Persero) meraih penghargaan sebagai BUMN terbaik dalam kategori pelayanan publik tahun 2024.',
      image: 'news',
    },
    {
      id: 2,
      title: 'Laporan Keuangan Tahunan 2023',
      category: 'report',
      date: '15 Oktober 2024',
      excerpt: 'Laporan keuangan audited tahun 2023 menunjukkan pertumbuhan aset sebesar 12% year-on-year.',
      image: 'report',
    },
    {
      id: 3,
      title: 'Pengumuman Perubahan Jadwal Layanan',
      category: 'announcement',
      date: '10 Oktober 2024',
      excerpt: 'Pemberitahuan perubahan jadwal operasional layanan pada periode libur nasional.',
      image: 'announcement',
    },
    {
      id: 4,
      title: 'Transformasi Digital dalam Layanan Pensiun',
      category: 'article',
      date: '5 Oktober 2024',
      excerpt: 'Artikel mendalam tentang implementasi teknologi digital untuk meningkatkan efisiensi layanan.',
      image: 'article',
    },
    {
      id: 5,
      title: 'Peluncuran Aplikasi Mobile ASABRI',
      category: 'news',
      date: '1 Oktober 2024',
      excerpt: 'Aplikasi mobile resmi ASABRI kini tersedia untuk memudahkan akses layanan peserta.',
      image: 'news',
    },
    {
      id: 6,
      title: 'Laporan Keberlanjutan 2023',
      category: 'report',
      date: '25 September 2024',
      excerpt: 'Komitmen ASABRI dalam implementasi praktik bisnis berkelanjutan dan tanggung jawab sosial.',
      image: 'report',
    },
    {
      id: 7,
      title: 'Pengumuman Rekrutmen Pegawai 2024',
      category: 'announcement',
      date: '20 September 2024',
      excerpt: 'Pembukaan lowongan kerja untuk berbagai posisi di kantor pusat dan cabang.',
      image: 'announcement',
    },
    {
      id: 8,
      title: 'Strategi Investasi di Era Digital',
      category: 'article',
      date: '15 September 2024',
      excerpt: 'Analisis strategi investasi ASABRI dalam menghadapi tantangan ekonomi digital.',
      image: 'article',
    },
    {
      id: 9,
      title: 'Kerjasama Strategis dengan Bank BUMN',
      category: 'news',
      date: '10 September 2024',
      excerpt: 'ASABRI menjalin kerjasama dengan bank BUMN untuk meningkatkan layanan pembayaran.',
      image: 'news',
    },
  ];

  const filteredPublications = publications.filter(pub => {
    const matchCategory = activeCategory === 'all' || pub.category === activeCategory;
    const matchSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       pub.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'news': return <FaNewspaper />;
      case 'report': return <FaFileAlt />;
      case 'announcement': return <FaCalendarAlt />;
      case 'article': return <FaFileAlt />;
      default: return <FaNewspaper />;
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case 'news': return 'bg-blue-600';
      case 'report': return 'bg-green-600';
      case 'announcement': return 'bg-red-600';
      case 'article': return 'bg-purple-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 text-sm text-gray-400 mb-4">
              <span>Beranda</span>
              <FaArrowRight className="text-xs" />
              <span className="text-asabri-gold">Publikasi</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-white mb-4">
              Publikasi & <span className="font-bold text-asabri-gold">Informasi</span>
            </h1>
            <div className="w-24 h-1 bg-asabri-gold mb-6"></div>
            <p className="text-gray-300 text-lg max-w-3xl">
              Akses berita terkini, laporan keuangan, pengumuman resmi, dan artikel informatif dari PT ASABRI (Persero).
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter & Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-white border-2 border-gray-200 p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Search */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider flex items-center space-x-2">
                <FaSearch />
                <span>Cari Publikasi</span>
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Masukkan kata kunci..."
                className="w-full px-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider flex items-center space-x-2">
                <FaFilter />
                <span>Filter Kategori</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                      activeCategory === cat.id
                        ? 'bg-asabri-gold text-slate-900'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Publications Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <p className="text-gray-600">
            Menampilkan <span className="font-bold text-slate-900">{filteredPublications.length}</span> publikasi
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPublications.map((pub, index) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-gray-200 hover:border-asabri-gold hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className={`h-48 ${getCategoryColor(pub.category)} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
                <div className="relative z-10 text-white text-5xl">
                  {getCategoryIcon(pub.category)}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    {categories.find(c => c.id === pub.category)?.name}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-2 text-gray-500 text-xs uppercase tracking-wider mb-3">
                  <FaCalendarAlt />
                  <span>{pub.date}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-asabri-gold transition-colors">
                  {pub.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {pub.excerpt}
                </p>

                <div className="flex items-center space-x-2 text-slate-900 group-hover:text-asabri-gold font-semibold text-sm uppercase tracking-wider transition-colors">
                  <span>Baca Selengkapnya</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredPublications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaSearch className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Tidak Ada Hasil</h3>
            <p className="text-gray-600">Coba ubah kata kunci atau filter kategori Anda</p>
          </motion.div>
        )}

        {/* Pagination */}
        {filteredPublications.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 flex justify-center"
          >
            <div className="flex items-center space-x-2">
              <button className="px-4 py-2 border-2 border-gray-300 text-gray-600 hover:border-asabri-gold hover:text-asabri-gold transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-asabri-gold text-slate-900 font-bold">1</button>
              <button className="px-4 py-2 border-2 border-gray-300 text-gray-600 hover:border-asabri-gold hover:text-asabri-gold transition-colors">
                2
              </button>
              <button className="px-4 py-2 border-2 border-gray-300 text-gray-600 hover:border-asabri-gold hover:text-asabri-gold transition-colors">
                3
              </button>
              <button className="px-4 py-2 border-2 border-gray-300 text-gray-600 hover:border-asabri-gold hover:text-asabri-gold transition-colors">
                Next
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Publikasi;