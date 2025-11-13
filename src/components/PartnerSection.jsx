import { motion } from 'framer-motion';
import { FaUniversity, FaHospital, FaBuilding, FaHandshake } from 'react-icons/fa';

const PartnerSection = () => {
  const partners = [
    { name: 'Bank Mandiri', icon: <FaUniversity />, category: 'Perbankan' },
    { name: 'Bank BRI', icon: <FaUniversity />, category: 'Perbankan' },
    { name: 'Bank BNI', icon: <FaUniversity />, category: 'Perbankan' },
    { name: 'Bank BTN', icon: <FaUniversity />, category: 'Perbankan' },
    { name: 'RS Pusat TNI', icon: <FaHospital />, category: 'Kesehatan' },
    { name: 'RS Polri', icon: <FaHospital />, category: 'Kesehatan' },
    { name: 'Asuransi Jiwa', icon: <FaBuilding />, category: 'Asuransi' },
    { name: 'Vendor IT', icon: <FaBuilding />, category: 'Teknologi' },
    { name: 'Konsultan Hukum', icon: <FaHandshake />, category: 'Konsultan' },
    { name: 'Auditor Eksternal', icon: <FaHandshake />, category: 'Konsultan' },
    { name: 'Property Developer', icon: <FaBuilding />, category: 'Properti' },
    { name: 'Media Partner', icon: <FaHandshake />, category: 'Media' },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">MITRA KERJA</p>
          <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-4">
            Jaringan <span className="font-bold">Kemitraan</span>
          </h2>
          <div className="w-24 h-1 bg-asabri-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kolaborasi dengan institusi terpercaya untuk mendukung operasional dan layanan prima.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-gray-200 hover:border-asabri-gold p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="text-4xl text-slate-900 group-hover:text-asabri-gold mb-3 transition-colors">
                {partner.icon}
              </div>
              <p className="text-xs font-bold text-slate-900 mb-1">{partner.name}</p>
              <span className="text-xs text-gray-500 uppercase tracking-wider">{partner.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;