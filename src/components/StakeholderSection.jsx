import { motion } from 'framer-motion';
import { FaShieldAlt } from 'react-icons/fa';

const StakeholderSection = () => {
  const stakeholders = [
    { name: 'TNI AD', subtitle: 'Angkatan Darat' },
    { name: 'TNI AL', subtitle: 'Angkatan Laut' },
    { name: 'TNI AU', subtitle: 'Angkatan Udara' },
    { name: 'POLRI', subtitle: 'Kepolisian RI' },
    { name: 'KEMHAN', subtitle: 'Kementerian Pertahanan' },
    { name: 'KEMENHAN', subtitle: 'Kementerian Pertahanan' },
    { name: 'BIN', subtitle: 'Badan Intelijen Negara' },
    { name: 'VETERAN', subtitle: 'Veteran RI' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">STAKEHOLDER</p>
          <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-4">
            Mitra <span className="font-bold">Strategis</span>
          </h2>
          <div className="w-24 h-1 bg-asabri-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Bekerja sama dengan institusi strategis untuk memberikan layanan terbaik bagi keluarga besar TNI dan Polri.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {stakeholders.map((stakeholder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-gray-200 hover:border-asabri-gold p-6 flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer group aspect-square"
            >
              <FaShieldAlt className="text-4xl text-slate-900 group-hover:text-asabri-gold mb-3 transition-colors" />
              <p className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
                {stakeholder.name}
              </p>
              <p className="text-xs text-gray-600">{stakeholder.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StakeholderSection;