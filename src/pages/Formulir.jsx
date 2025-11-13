import { motion } from 'framer-motion';
import { FaFileAlt, FaDownload, FaArrowRight } from 'react-icons/fa';

const Formulir = () => {
  const forms = [
    { 
      name: 'Formulir Pengajuan Klaim', 
      code: 'F-001',
      description: 'Formulir untuk pengajuan klaim manfaat',
      size: '250 KB',
      format: 'PDF'
    },
    { 
      name: 'Keterangan Kejandaan', 
      code: 'F-002',
      description: 'Surat keterangan status kejandaan',
      size: '180 KB',
      format: 'PDF'
    },
    { 
      name: 'Riwayat Hidup Singkat', 
      code: 'F-003',
      description: 'Formulir data riwayat hidup peserta',
      size: '200 KB',
      format: 'PDF'
    },
    { 
      name: 'Formulir Biaya Pengangkutan', 
      code: 'F-004',
      description: 'Klaim biaya transportasi pemakaman',
      size: '220 KB',
      format: 'PDF'
    },
    { 
      name: 'Keterangan Anak Tidak/Belum Menikah', 
      code: 'F-005',
      description: 'Surat keterangan status anak',
      size: '190 KB',
      format: 'PDF'
    },
    { 
      name: 'Keterangan Ahli Waris', 
      code: 'F-006',
      description: 'Formulir penetapan ahli waris',
      size: '210 KB',
      format: 'PDF'
    },
    { 
      name: 'Laporan Kecelakaan Kerja', 
      code: 'F-007',
      description: 'Formulir pelaporan kecelakaan kerja',
      size: '240 KB',
      format: 'PDF'
    },
    { 
      name: 'Keterangan Medis', 
      code: 'F-008',
      description: 'Formulir keterangan kesehatan',
      size: '230 KB',
      format: 'PDF'
    },
    { 
      name: 'Formulir Perubahan Data', 
      code: 'F-009',
      description: 'Permohonan perubahan data peserta',
      size: '195 KB',
      format: 'PDF'
    },
    { 
      name: 'Surat Kuasa', 
      code: 'F-010',
      description: 'Formulir pemberian kuasa',
      size: '175 KB',
      format: 'PDF'
    },
    { 
      name: 'Formulir Pengajuan Pensiun', 
      code: 'F-011',
      description: 'Pengajuan manfaat pensiun',
      size: '260 KB',
      format: 'PDF'
    },
    { 
      name: 'Formulir Verifikasi Data', 
      code: 'F-012',
      description: 'Verifikasi data peserta aktif',
      size: '185 KB',
      format: 'PDF'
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
              <span className="text-asabri-gold">Formulir Pelayanan</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-white mb-4">
              Formulir <span className="font-bold text-asabri-gold">Pelayanan</span>
            </h1>
            <div className="w-24 h-1 bg-asabri-gold mb-6"></div>
            <p className="text-gray-300 text-lg max-w-3xl">
              Unduh formulir yang Anda butuhkan untuk keperluan administrasi dan pengajuan layanan. 
              Semua formulir tersedia dalam format PDF yang dapat diunduh dan dicetak.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Forms Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-8"
        >
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-600 flex items-center justify-center">
                <FaFileAlt className="text-white text-xl" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Informasi Penting</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Pastikan formulir diisi dengan lengkap dan benar</li>
                <li>• Gunakan tinta hitam atau biru untuk pengisian manual</li>
                <li>• Lampirkan dokumen pendukung yang diperlukan</li>
                <li>• Hubungi call center 15000-43 untuk informasi lebih lanjut</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form, index) => (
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
                    <FaFileAlt className="text-white text-2xl" />
                  </div>
                  <span className="bg-slate-900 text-asabri-gold px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {form.code}
                  </span>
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
                <button className="w-full bg-slate-900 hover:bg-asabri-gold text-white py-3 font-semibold uppercase tracking-wider text-sm flex items-center justify-center space-x-2 transition-colors group">
                  <FaDownload />
                  <span>Unduh Formulir</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white border-2 border-gray-200 p-8"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Butuh Bantuan?</h3>
            <p className="text-gray-600 mb-6">
              Tim customer service kami siap membantu Anda dalam pengisian formulir dan proses pengajuan.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-asabri-gold text-slate-900 px-8 py-3 font-semibold uppercase tracking-wider hover:bg-yellow-500 transition-colors">
                Hubungi Call Center
              </button>
              <button className="border-2 border-slate-900 text-slate-900 px-8 py-3 font-semibold uppercase tracking-wider hover:bg-slate-900 hover:text-white transition-colors">
                Live Chat
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Formulir;