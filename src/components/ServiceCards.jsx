import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaFileAlt, FaFileInvoice, FaBell, FaQuestionCircle, FaArrowRight } from 'react-icons/fa';

const ServiceCards = () => {
  const services = [
    {
      icon: <FaFileAlt className="text-5xl" />,
      title: 'Formulir Pelayanan',
      description: 'Unduh formulir untuk berbagai keperluan administrasi dan pengajuan klaim manfaat.',
      link: '/formulir',
      color: 'from-blue-600 to-blue-700',
      stats: '12+ Formulir',
    },
    {
      icon: <FaFileInvoice className="text-5xl" />,
      title: 'Formulir Perpajakan',
      description: 'Akses formulir perpajakan sesuai ketentuan peraturan perundang-undangan.',
      link: '/formulir-pajak',
      color: 'from-green-600 to-green-700',
      stats: '6+ Formulir',
    },
    {
      icon: <FaBell className="text-5xl" />,
      title: 'Pengaduan Pelanggan',
      description: 'Sampaikan keluhan, saran, atau masukan untuk meningkatkan kualitas layanan kami.',
      link: '/pengaduan',
      color: 'from-red-600 to-red-700',
      stats: 'Respon 2x24 Jam',
    },
    {
      icon: <FaQuestionCircle className="text-5xl" />,
      title: 'FAQ',
      description: 'Temukan jawaban atas pertanyaan yang sering diajukan seputar layanan ASABRI.',
      link: '/faq',
      color: 'from-purple-600 to-purple-700',
      stats: '50+ Pertanyaan',
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(0,0,0,0.1) 50px, rgba(0,0,0,0.1) 51px)`
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">LAYANAN KAMI</p>
          <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-4">
            Akses <span className="font-bold">Layanan Digital</span>
          </h2>
          <div className="w-24 h-1 bg-asabri-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Nikmati kemudahan akses berbagai layanan digital untuk memenuhi kebutuhan administrasi Anda.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <Link to={service.link}>
                {/* Card Background with Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Card Content */}
                <div className="relative bg-white border-2 border-gray-200 group-hover:border-transparent p-8 h-full flex flex-col transition-all duration-300">
                  {/* Icon */}
                  <div className="text-slate-900 group-hover:text-white mb-6 transition-colors duration-300">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-white mb-3 uppercase tracking-wide transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 group-hover:text-white/90 text-sm mb-6 flex-grow transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Stats Badge */}
                  <div className="bg-slate-900 group-hover:bg-white/20 text-asabri-gold group-hover:text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-4 inline-block transition-colors duration-300">
                    {service.stats}
                  </div>

                  {/* Link */}
                  <div className="flex items-center space-x-2 text-slate-900 group-hover:text-white font-semibold uppercase text-sm tracking-wider transition-colors duration-300">
                    <span>Akses Layanan</span>
                    <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Butuh bantuan lebih lanjut? Tim customer service kami siap membantu Anda.
          </p>
          <Link
            to="/pengaduan"
            className="inline-block bg-slate-900 text-asabri-gold px-10 py-4 font-bold uppercase tracking-wider hover:bg-asabri-gold hover:text-slate-900 transition-colors"
          >
            Hubungi Kami
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCards;