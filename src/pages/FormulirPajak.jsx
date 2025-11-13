import { motion } from 'framer-motion';
import { FaFileInvoice, FaDownload, FaArrowRight, FaExclamationTriangle } from 'react-icons/fa';

const FormulirPajak = () => {
  const taxForms = [
    { 
      name: 'Formulir SPT Tahunan PPh 21', 
      code: 'T-001',
      description: 'Formulir pelaporan pajak penghasilan tahunan',
      size: '320 KB',
      format: 'PDF',
      year: '2024'
    },
    { 
      name: 'Bukti Potong PPh 21', 
      code: 'T-002',
      description: 'Bukti pemotongan pajak penghasilan',
      size: '280 KB',
      format: 'PDF',
      year: '2024'
    },
    { 
      name: 'Formulir 1721-A1', 
      code: 'T-003',
      description: 'Bukti pemotongan pajak atas penghasilan',
      size: '290 KB',
      format: 'PDF',
      year: '2024'
    },
    { 
      name: 'Formulir 1721-A2', 
      code: 'T-004',
      description: 'Bukti pemotongan pajak pensiun',
      size: '285 KB',
      format: 'PDF',
      year: '2024'
    },
    { 
      name: 'Surat Keterangan Penghasilan', 
      code: 'T-005',
      description: 'Keterangan penghasilan untuk keperluan pajak',
      size: '240 KB',
      format: 'PDF',
      year: '2024'
    },
    { 
      name: 'Formulir Permohonan NPWP', 
      code: 'T-006',
      description: 'Permohonan nomor pokok wajib pajak',
      size: '260 KB',
      format: 'PDF',
      year: '2024'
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
              <span>Layanan</span>
              <FaArrowRight className="text-xs" />
              <span className="text-asabri-gold">Formulir Perpajakan</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-white mb-4">
              Formulir <span className="font-bold text-asabri-gold">Perpajakan</span>
            </h1>
            <div className="w-24 h-1 bg-asabri-gold mb-6"></div>
            <p className="text-gray-300 text-lg max-w-3xl">
              Unduh formulir perpajakan sesuai dengan ketentuan peraturan perundang-undangan yang berlaku.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Warning Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-50 border-l-4 border-yellow-600 p-6 mb-8"
        >
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-yellow-600 flex items-center justify-center">
                <FaExclamationTriangle className="text-white text-xl" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Perhatian Penting</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Pastikan data yang diisi sesuai dengan dokumen resmi</li>
                <li>• Periksa kembali perhitungan pajak sebelum pengajuan</li>
                <li>• Simpan salinan formulir yang telah diisi untuk arsip pribadi</li>
                <li>• Batas waktu pelaporan SPT Tahunan: 31 Maret setiap tahun</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {taxForms.map((form, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-gray-200 hover:border-asabri-gold hover:shadow-xl transition-all duration-300 group"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-slate-900 group-hover:bg-asabri-gold flex items-center justify-center transition-colors">
                    <FaFileInvoice className="text-white text-2xl" />
                  </div>
                  <div className="text-right">
                    <span className="block bg-slate-900 text-asabri-gold px-3 py-1 text-xs font-bold uppercase tracking-wider mb-1">
                      {form.code}
                    </span>
                    <span className="block text-xs text-gray-500">Tahun {form.year}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-asabri-gold transition-colors">
                  {form.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {form.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pb-4 border-b border-gray-200">
                  <span className="font-semibold">{form.format}</span>
                  <span>{form.size}</span>
                </div>

                {/* Download Button */}
                <button className="w-full bg-slate-900 hover:bg-asabri-gold text-white py-3 font-semibold uppercase tracking-wider text-sm flex items-center justify-center space-x-2 transition-colors">
                  <FaDownload />
                  <span>Unduh Formulir</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <div className="bg-white border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Panduan Perpajakan</h3>
            <p className="text-gray-600 mb-4">
              Dapatkan panduan lengkap mengenai kewajiban perpajakan dan cara pengisian formulir.
            </p>
            <button className="text-asabri-gold font-semibold uppercase text-sm flex items-center space-x-2 hover:translate-x-2 transition-transform">
              <span>Unduh Panduan</span>
              <FaArrowRight />
            </button>
          </div>

          <div className="bg-white border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Konsultasi Pajak</h3>
            <p className="text-gray-600 mb-4">
              Hubungi tim konsultan pajak kami untuk mendapatkan bantuan profesional.
            </p>
            <button className="text-asabri-gold font-semibold uppercase text-sm flex items-center space-x-2 hover:translate-x-2 transition-transform">
              <span>Hubungi Konsultan</span>
              <FaArrowRight />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FormulirPajak;