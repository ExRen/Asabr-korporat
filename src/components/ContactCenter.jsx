import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFax, FaClock } from 'react-icons/fa';

const ContactCenter = () => {
  const contactMethods = [
    {
      icon: <FaPhone className="text-4xl" />,
      title: 'Call Center',
      detail: '15000-43',
      subdetail: 'Layanan 24/7',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: <FaWhatsapp className="text-4xl" />,
      title: 'WhatsApp',
      detail: '0812-8237-1516',
      subdetail: 'Chat dengan kami',
      color: 'from-green-600 to-green-700',
    },
    {
      icon: <FaEnvelope className="text-4xl" />,
      title: 'Email',
      detail: 'info@asabri.co.id',
      subdetail: 'Respon 1x24 jam',
      color: 'from-red-600 to-red-700',
    },
    {
      icon: <FaFax className="text-4xl" />,
      title: 'Fax',
      detail: '(021) 809-6239',
      subdetail: 'Senin - Jumat',
      color: 'from-purple-600 to-purple-700',
    },
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(212, 175, 55, 0.3) 35px, rgba(212, 175, 55, 0.3) 70px)`
        }}></div>
      </div>

      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-20 w-96 h-96 bg-asabri-gold rounded-full blur-3xl"
      ></motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">HUBUNGI KAMI</p>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Pusat <span className="font-bold text-asabri-gold">Layanan Pelanggan</span>
          </h2>
          <div className="w-24 h-1 bg-asabri-gold mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Tim customer service kami siap membantu Anda dengan layanan terbaik dan profesional.
          </p>
        </motion.div>

        {/* Contact Methods Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="relative h-full">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Card Content */}
                <div className="relative bg-white/5 backdrop-blur-sm border-2 border-white/10 group-hover:border-transparent p-8 h-full flex flex-col items-center text-center transition-all duration-300">
                  {/* Icon */}
                  <div className="text-asabri-gold group-hover:text-white mb-4 transition-colors duration-300">
                    {method.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-white text-lg font-bold uppercase tracking-wide mb-3">
                    {method.title}
                  </h3>

                  {/* Detail */}
                  <p className="text-asabri-gold group-hover:text-white text-xl font-bold mb-2 transition-colors duration-300">
                    {method.detail}
                  </p>

                  {/* Subdetail */}
                  <p className="text-gray-400 group-hover:text-white/80 text-sm transition-colors duration-300">
                    {method.subdetail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Office Location & Hours */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Office Location */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border-2 border-white/10 p-8"
          >
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-16 h-16 bg-asabri-gold flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-slate-900 text-2xl" />
              </div>
              <div>
                <h3 className="text-white text-2xl font-bold mb-2 uppercase tracking-wide">Kantor Pusat</h3>
                <p className="text-gray-400 text-sm uppercase tracking-wider">PT ASABRI (Persero)</p>
              </div>
            </div>
            
            <div className="space-y-3 text-gray-300">
              <p className="leading-relaxed">
                <span className="font-semibold text-white">Alamat:</span><br />
                Jl. Mayjen Sutoyo No.11, Cililitan<br />
                Jakarta Timur 13630<br />
                DKI Jakarta, Indonesia
              </p>
              
              <div className="pt-4 border-t border-white/10">
                <p className="text-sm text-gray-400 mb-2">Koordinat GPS:</p>
                <p className="text-asabri-gold font-mono text-sm">-6.2854° S, 106.8707° E</p>
              </div>
            </div>

            <button className="mt-6 w-full bg-asabri-gold hover:bg-yellow-500 text-slate-900 py-3 font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-2">
              <FaMapMarkerAlt />
              <span>Lihat di Peta</span>
            </button>
          </motion.div>

          {/* Operating Hours */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border-2 border-white/10 p-8"
          >
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-16 h-16 bg-asabri-gold flex items-center justify-center flex-shrink-0">
                <FaClock className="text-slate-900 text-2xl" />
              </div>
              <div>
                <h3 className="text-white text-2xl font-bold mb-2 uppercase tracking-wide">Jam Operasional</h3>
                <p className="text-gray-400 text-sm uppercase tracking-wider">Layanan Pelanggan</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Weekdays */}
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <span className="text-white font-semibold">Senin - Kamis</span>
                <span className="text-asabri-gold font-bold">08:00 - 16:00 WIB</span>
              </div>

              {/* Friday */}
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <span className="text-white font-semibold">Jumat</span>
                <span className="text-asabri-gold font-bold">08:00 - 16:30 WIB</span>
              </div>

              {/* Weekend */}
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <span className="text-white font-semibold">Sabtu - Minggu</span>
                <span className="text-red-400 font-bold">Tutup</span>
              </div>

              {/* Call Center */}
              <div className="bg-white/5 p-4 mt-4">
                <p className="text-sm text-gray-400 mb-2">Call Center:</p>
                <p className="text-asabri-gold text-2xl font-bold mb-1">15000-43</p>
                <p className="text-green-400 text-sm font-semibold flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span>Aktif 24 Jam / 7 Hari</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">
            Atau kunjungi kantor cabang terdekat untuk mendapatkan layanan langsung
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white/10 hover:bg-asabri-gold hover:text-slate-900 text-white border-2 border-white/20 hover:border-asabri-gold px-8 py-3 font-semibold uppercase tracking-wider transition-all">
              Lokasi Kantor Cabang
            </button>
            <button className="bg-asabri-gold hover:bg-yellow-500 text-slate-900 px-8 py-3 font-semibold uppercase tracking-wider transition-colors">
              Buat Janji Temu
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCenter;