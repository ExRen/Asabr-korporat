import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaQuestionCircle, FaChevronDown, FaArrowRight, FaSearch, FaPhone } from 'react-icons/fa';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      category: 'Umum',
      questions: [
        {
          question: 'Apa itu PT ASABRI (Persero)?',
          answer: 'PT ASABRI (Persero) adalah Badan Usaha Milik Negara yang mengelola program asuransi sosial dan dana pensiun bagi prajurit TNI, anggota Polri, dan PNS Kementerian Pertahanan serta Polri.',
        },
        {
          question: 'Siapa saja yang menjadi peserta ASABRI?',
          answer: 'Peserta ASABRI meliputi prajurit TNI (AD, AL, AU), anggota Polri, PNS Kemhan dan Polri, serta veteran yang memenuhi ketentuan kepesertaan.',
        },
        {
          question: 'Bagaimana cara menjadi peserta ASABRI?',
          answer: 'Kepesertaan ASABRI bersifat otomatis bagi prajurit TNI dan anggota Polri aktif. Pendaftaran dilakukan melalui satuan kerja masing-masing dengan melengkapi dokumen yang diperlukan.',
        },
      ],
    },
    {
      category: 'Iuran & Pembayaran',
      questions: [
        {
          question: 'Berapa besar iuran yang harus dibayarkan?',
          answer: 'Besaran iuran ditentukan berdasarkan peraturan yang berlaku dan dipotong langsung dari gaji. Untuk informasi detail, silakan hubungi kantor cabang terdekat.',
        },
        {
          question: 'Bagaimana cara pembayaran iuran?',
          answer: 'Pembayaran iuran dilakukan melalui pemotongan gaji secara otomatis oleh bendahara satuan kerja dan disetor ke rekening ASABRI.',
        },
        {
          question: 'Apakah ada denda jika terlambat membayar iuran?',
          answer: 'Keterlambatan pembayaran iuran dapat dikenakan sanksi sesuai peraturan yang berlaku. Pastikan pembayaran dilakukan tepat waktu.',
        },
      ],
    },
    {
      category: 'Klaim & Manfaat',
      questions: [
        {
          question: 'Apa saja jenis manfaat yang diberikan ASABRI?',
          answer: 'ASABRI memberikan berbagai manfaat termasuk pensiun bulanan, santunan kematian, uang duka, biaya pemakaman, dan manfaat lainnya sesuai ketentuan.',
        },
        {
          question: 'Bagaimana cara mengajukan klaim?',
          answer: 'Pengajuan klaim dilakukan dengan melengkapi formulir dan dokumen pendukung, kemudian diajukan ke kantor cabang ASABRI terdekat atau melalui sistem online.',
        },
        {
          question: 'Berapa lama proses pencairan klaim?',
          answer: 'Proses pencairan klaim memerlukan waktu 14-30 hari kerja setelah dokumen lengkap diterima dan diverifikasi, tergantung jenis klaim.',
        },
        {
          question: 'Siapa yang berhak menerima manfaat pensiun?',
          answer: 'Manfaat pensiun diberikan kepada peserta yang telah memenuhi masa iuran minimal dan usia pensiun sesuai ketentuan, atau ahli waris jika peserta meninggal dunia.',
        },
      ],
    },
    {
      category: 'Layanan Digital',
      questions: [
        {
          question: 'Apakah ASABRI memiliki aplikasi mobile?',
          answer: 'Ya, ASABRI menyediakan aplikasi mobile resmi yang dapat diunduh di Google Play Store dan Apple App Store untuk memudahkan akses layanan.',
        },
        {
          question: 'Layanan apa saja yang tersedia secara online?',
          answer: 'Layanan online meliputi pengecekan saldo, riwayat transaksi, pengajuan klaim, unduh formulir, dan layanan informasi lainnya.',
        },
        {
          question: 'Bagaimana cara reset password akun online?',
          answer: 'Reset password dapat dilakukan melalui menu "Lupa Password" di halaman login, kemudian ikuti instruksi yang dikirim ke email terdaftar.',
        },
      ],
    },
  ];

  const allQuestions = faqCategories.flatMap((cat, catIndex) =>
    cat.questions.map((q, qIndex) => ({
      ...q,
      category: cat.category,
      index: `${catIndex}-${qIndex}`,
    }))
  );

  const filteredQuestions = searchTerm
    ? allQuestions.filter(
        q =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allQuestions;

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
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
              <span>Layanan</span>
              <FaArrowRight className="text-xs" />
              <span className="text-asabri-gold">FAQ</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-white mb-4">
              Pertanyaan yang <span className="font-bold text-asabri-gold">Sering Diajukan</span>
            </h1>
            <div className="w-24 h-1 bg-asabri-gold mb-6"></div>
            <p className="text-gray-300 text-lg max-w-3xl">
              Temukan jawaban atas pertanyaan umum seputar layanan, program, dan prosedur di PT ASABRI (Persero).
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Search Box */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <label className="block text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider flex items-center space-x-2">
                <FaSearch />
                <span>Cari Pertanyaan</span>
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ketik kata kunci..."
                className="w-full px-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Categories */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wider">Kategori</h3>
              <ul className="space-y-2">
                {faqCategories.map((cat, index) => (
                  <li key={index}>
                    <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-asabri-light hover:text-asabri-gold transition-colors flex items-center justify-between group">
                      <span>{cat.category}</span>
                      <span className="text-xs bg-gray-200 group-hover:bg-asabri-gold group-hover:text-white px-2 py-1 rounded-full transition-colors">
                        {cat.questions.length}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Card */}
            <div className="bg-slate-900 text-white p-6">
              <div className="w-12 h-12 bg-asabri-gold flex items-center justify-center mb-4">
                <FaPhone className="text-slate-900 text-xl" />
              </div>
              <h3 className="text-lg font-bold mb-2">Butuh Bantuan Lebih?</h3>
              <p className="text-sm text-gray-400 mb-4">
                Hubungi call center kami untuk mendapatkan bantuan langsung.
              </p>
              <p className="text-2xl font-bold text-asabri-gold mb-2">15000-43</p>
              <p className="text-xs text-gray-400">Layanan 24/7</p>
            </div>
          </motion.div>

          {/* FAQ List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {searchTerm && (
              <div className="mb-6">
                <p className="text-gray-600">
                  Ditemukan <span className="font-bold text-slate-900">{filteredQuestions.length}</span> hasil pencarian
                </p>
              </div>
            )}

            <div className="space-y-4">
              {filteredQuestions.length > 0 ? (
                filteredQuestions.map((item) => (
                  <motion.div
                    key={item.index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border-2 border-gray-200 hover:border-asabri-gold transition-colors"
                  >
                    <button
                      onClick={() => toggleAccordion(item.index)}
                      className="w-full flex items-start justify-between p-6 text-left"
                    >
                      <div className="flex items-start space-x-4 flex-1">
                        <FaQuestionCircle className="text-asabri-gold text-xl mt-1 flex-shrink-0" />
                        <div className="flex-1">
                          <span className="text-xs text-gray-500 uppercase tracking-wider mb-1 block">
                            {item.category}
                          </span>
                          <h3 className="text-lg font-bold text-slate-900">{item.question}</h3>
                        </div>
                      </div>
                      <FaChevronDown
                        className={`text-gray-400 mt-1 flex-shrink-0 ml-4 transition-transform ${
                          activeIndex === item.index ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {activeIndex === item.index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-6 pb-6"
                      >
                        <div className="pl-9 border-l-4 border-asabri-gold py-4">
                          <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-16 bg-white border-2 border-gray-200">
                  <FaSearch className="text-5xl text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Tidak Ada Hasil</h3>
                  <p className="text-gray-600">Coba gunakan kata kunci lain</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;