import { motion } from 'framer-motion';
import { FaArrowRight, FaAward, FaUsers, FaChartLine, FaShieldAlt } from 'react-icons/fa';

const ProfilPerusahaan = () => {
  const milestones = [
    { year: '1971', event: 'Pendirian PT ASABRI (Persero)' },
    { year: '1987', event: 'Perluasan layanan ke seluruh Indonesia' },
    { year: '2000', event: 'Transformasi sistem digital' },
    { year: '2010', event: 'Sertifikasi ISO 9001:2008' },
    { year: '2020', event: 'Modernisasi infrastruktur IT' },
    { year: '2024', event: 'Penghargaan BUMN Terbaik' },
  ];

  const values = [
    {
      icon: <FaShieldAlt className="text-4xl" />,
      title: 'Integritas',
      description: 'Berkomitmen pada kejujuran dan transparansi dalam setiap tindakan',
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: 'Profesionalisme',
      description: 'Memberikan layanan terbaik dengan standar profesional tertinggi',
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: 'Inovasi',
      description: 'Terus berinovasi untuk meningkatkan kualitas layanan',
    },
    {
      icon: <FaAward className="text-4xl" />,
      title: 'Excellence',
      description: 'Mengutamakan keunggulan dalam setiap aspek operasional',
    },
  ];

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
              <span>Tentang Kami</span>
              <FaArrowRight className="text-xs" />
              <span className="text-asabri-gold">Profil Perusahaan</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-white mb-4">
              Profil <span className="font-bold text-asabri-gold">Perusahaan</span>
            </h1>
            <div className="w-24 h-1 bg-asabri-gold"></div>
          </motion.div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 aspect-[4/3] flex items-center justify-center relative">
              <div className="absolute -inset-4 border-2 border-asabri-gold/30"></div>
              <div className="text-center p-8">
                <div className="w-32 h-32 mx-auto mb-6 bg-asabri-gold/20 flex items-center justify-center">
                  <FaShieldAlt className="text-6xl text-asabri-gold" />
                </div>
                <p className="text-white font-light text-2xl tracking-wide">50+ Tahun</p>
                <p className="text-gray-400 text-sm mt-2">Mengabdi untuk Bangsa</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-4">TENTANG KAMI</p>
            <h2 className="text-3xl md:text-4xl font-light text-slate-900 mb-4">
              Komitmen untuk <span className="font-bold">Kesejahteraan</span>
            </h2>
            <div className="w-24 h-1 bg-asabri-gold mb-6"></div>
            <p className="text-gray-600 mb-4 leading-relaxed">
              PT ASABRI (Persero) adalah Badan Usaha Milik Negara yang bergerak di bidang asuransi sosial dan dana pensiun, 
              khusus melayani prajurit TNI, anggota Polri, dan PNS Kementerian Pertahanan serta Polri.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Dengan pengalaman lebih dari 50 tahun, kami berkomitmen memberikan perlindungan dan jaminan kesejahteraan 
              yang berkelanjutan bagi para pengabdi negara dan keluarganya.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-asabri-gold mb-1">1.2M+</p>
                <p className="text-xs text-gray-600 uppercase tracking-wider">Peserta Aktif</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-asabri-gold mb-1">50+</p>
                <p className="text-xs text-gray-600 uppercase tracking-wider">Kantor Cabang</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-asabri-gold mb-1">AAA</p>
                <p className="text-xs text-gray-600 uppercase tracking-wider">Rating Korporat</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="bg-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 p-8 border-l-4 border-asabri-gold"
            >
              <h3 className="text-2xl font-bold text-asabri-gold mb-4 uppercase tracking-wider">Visi</h3>
              <p className="text-white leading-relaxed">
                Menjadi lembaga pengelola dana pensiun dan asuransi sosial yang terpercaya, profesional, 
                dan berkelanjutan untuk kesejahteraan prajurit TNI, anggota Polri, dan keluarganya.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900 p-8 border-l-4 border-asabri-gold"
            >
              <h3 className="text-2xl font-bold text-asabri-gold mb-4 uppercase tracking-wider">Misi</h3>
              <ul className="text-white space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-asabri-gold mt-1">•</span>
                  <span>Memberikan perlindungan dan jaminan kesejahteraan yang optimal</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-asabri-gold mt-1">•</span>
                  <span>Mengelola dana dengan prinsip kehati-hatian dan transparansi</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-asabri-gold mt-1">•</span>
                  <span>Meningkatkan kualitas layanan berbasis teknologi</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">NILAI-NILAI KAMI</p>
          <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-4">
            Fondasi <span className="font-bold">Korporat</span>
          </h2>
          <div className="w-24 h-1 bg-asabri-gold mx-auto"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-gray-200 hover:border-asabri-gold p-6 text-center transition-all duration-300 group"
            >
              <div className="text-slate-900 group-hover:text-asabri-gold mb-4 flex justify-center transition-colors">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 uppercase tracking-wide">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">SEJARAH</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Perjalanan <span className="font-bold text-asabri-gold">Kami</span>
            </h2>
            <div className="w-24 h-1 bg-asabri-gold mx-auto"></div>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 border-l-4 border-asabri-gold p-6 hover:bg-white/10 transition-colors"
              >
                <p className="text-4xl font-bold text-asabri-gold mb-3">{milestone.year}</p>
                <p className="text-white">{milestone.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilPerusahaan;