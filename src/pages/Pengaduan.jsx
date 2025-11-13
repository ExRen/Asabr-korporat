import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaBell, FaUser, FaEnvelope, FaPhone, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

const Pengaduan = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    'Pelayanan',
    'Klaim',
    'Administrasi',
    'Sistem/Aplikasi',
    'Informasi',
    'Lainnya',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulasi pengiriman
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: '',
        subject: '',
        message: '',
      });
    }, 3000);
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
              <span className="text-asabri-gold">Pengaduan Pelanggan</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-light text-white mb-4">
              Pengaduan <span className="font-bold text-asabri-gold">Pelanggan</span>
            </h1>
            <div className="w-24 h-1 bg-asabri-gold mb-6"></div>
            <p className="text-gray-300 text-lg max-w-3xl">
              Kami mendengarkan setiap masukan dan keluhan Anda. Sampaikan aspirasi Anda untuk membantu kami meningkatkan kualitas layanan.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Info Card */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <div className="w-16 h-16 bg-asabri-gold flex items-center justify-center mb-4">
                <FaBell className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Komitmen Kami</h3>
              <p className="text-gray-600 text-sm mb-4">
                Setiap pengaduan akan ditindaklanjuti dengan profesional dan transparan untuk kepuasan Anda.
              </p>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-start space-x-2">
                  <FaCheckCircle className="text-asabri-gold mt-1 flex-shrink-0" />
                  <span>Respon maksimal 2x24 jam</span>
                </li>
                <li className="flex items-start space-x-2">
                  <FaCheckCircle className="text-asabri-gold mt-1 flex-shrink-0" />
                  <span>Penanganan profesional</span>
                </li>
                <li className="flex items-start space-x-2">
                  <FaCheckCircle className="text-asabri-gold mt-1 flex-shrink-0" />
                  <span>Kerahasiaan terjamin</span>
                </li>
                <li className="flex items-start space-x-2">
                  <FaCheckCircle className="text-asabri-gold mt-1 flex-shrink-0" />
                  <span>Update status berkala</span>
                </li>
              </ul>
            </div>

            {/* Contact Alternative */}
            <div className="bg-slate-900 text-white p-6">
              <h3 className="text-lg font-bold mb-4">Kontak Alternatif</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Call Center</p>
                  <p className="text-asabri-gold font-bold text-xl">15000-43</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-sm">pengaduan@asabri.co.id</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">WhatsApp</p>
                  <p className="text-sm">0812-8237-1516</p>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Statistik Pengaduan</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Terselesaikan</span>
                    <span className="font-bold text-green-600">94%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2">
                    <div className="bg-green-600 h-2" style={{ width: '94%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Dalam Proses</span>
                    <span className="font-bold text-yellow-600">5%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2">
                    <div className="bg-yellow-600 h-2" style={{ width: '5%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Pending</span>
                    <span className="font-bold text-red-600">1%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2">
                    <div className="bg-red-600 h-2" style={{ width: '1%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white border-2 border-gray-200 p-8">
              {!isSubmitted ? (
                <>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Formulir Pengaduan</h2>
                  <p className="text-gray-600 mb-8">
                    Lengkapi formulir di bawah ini dengan data yang benar dan jelas.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">
                        Nama Lengkap *
                      </label>
                      <div className="relative">
                        <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors"
                          placeholder="Masukkan nama lengkap"
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">
                          Email *
                        </label>
                        <div className="relative">
                          <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors"
                            placeholder="email@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">
                          No. Telepon *
                        </label>
                        <div className="relative">
                          <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors"
                            placeholder="08xx-xxxx-xxxx"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">
                        Kategori Pengaduan *
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors"
                      >
                        <option value="">Pilih Kategori</option>
                        {categories.map((cat, index) => (
                          <option key={index} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">
                        Judul Pengaduan *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors"
                        placeholder="Ringkasan singkat pengaduan Anda"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wider">
                        Detail Pengaduan *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="6"
                        className="w-full px-4 py-3 border-2 border-gray-300 focus:border-asabri-gold focus:outline-none transition-colors resize-none"
                        placeholder="Jelaskan detail pengaduan Anda dengan lengkap..."
                      ></textarea>
                    </div>

                    {/* Agreement */}
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="agreement"
                        required
                        className="mt-1 w-4 h-4 accent-asabri-gold"
                      />
                      <label htmlFor="agreement" className="text-sm text-gray-600">
                        Saya menyetujui bahwa data yang saya berikan adalah benar dan dapat digunakan oleh PT ASABRI untuk keperluan penanganan pengaduan sesuai dengan{' '}
                        <a href="#" className="text-asabri-gold hover:underline">
                          kebijakan privasi
                        </a>
                        .
                      </label>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-4">
                      <button
                        type="submit"
                        className="flex-1 bg-asabri-gold text-slate-900 py-4 font-bold uppercase tracking-wider hover:bg-yellow-500 transition-colors flex items-center justify-center space-x-2"
                      >
                        <span>Kirim Pengaduan</span>
                        <FaArrowRight />
                      </button>
                      <button
                        type="reset"
                        className="border-2 border-slate-900 text-slate-900 px-8 py-4 font-bold uppercase tracking-wider hover:bg-slate-900 hover:text-white transition-colors"
                      >
                        Reset
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaCheckCircle className="text-5xl text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">Pengaduan Terkirim!</h3>
                  <p className="text-gray-600 mb-2">
                    Terima kasih telah menyampaikan pengaduan Anda.
                  </p>
                  <p className="text-gray-600 mb-6">
                    Tim kami akan menindaklanjuti dalam waktu 2x24 jam.
                  </p>
                  <div className="bg-slate-900 text-white p-6 inline-block">
                    <p className="text-sm text-gray-400 mb-2">Nomor Tiket Pengaduan</p>
                    <p className="text-2xl font-bold text-asabri-gold">TKT-{Date.now().toString().slice(-8)}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Pengaduan;