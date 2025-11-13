import { motion } from 'framer-motion';
import { FaArrowRight, FaShieldAlt, FaUsers, FaChartLine } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  const stats = [
    { icon: <FaUsers />, value: '1.2M+', label: 'Peserta Aktif' },
    { icon: <FaShieldAlt />, value: '50+', label: 'Tahun Pengalaman' },
    { icon: <FaChartLine />, value: 'AAA', label: 'Rating Korporat' },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(212, 175, 55, 0.1) 35px, rgba(212, 175, 55, 0.1) 70px)`
        }}></div>
      </div>

      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-20 right-20 w-96 h-96 bg-asabri-gold/5 rounded-full blur-3xl"
      ></motion.div>

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-asabri-blue/5 rounded-full blur-3xl"
      ></motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-asabri-gold/30 px-4 py-2 mb-6"
            >
              <div className="w-2 h-2 bg-asabri-gold rounded-full animate-pulse"></div>
              <span className="text-asabri-gold text-sm font-semibold uppercase tracking-wider">
                BUMN Terpercaya
              </span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight">
              Jaminan <span className="font-bold text-asabri-gold">Kesejahteraan</span>
              <br />
              <span className="text-3xl md:text-4xl lg:text-5xl text-gray-300">
                untuk Keluarga TNI & Polri
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
              PT ASABRI (Persero) memberikan perlindungan dan kesejahteraan yang berkelanjutan 
              bagi para pengabdi negara dan keluarganya melalui program asuransi sosial dan dana pensiun.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/profil"
                className="group bg-asabri-gold text-slate-900 px-8 py-4 font-bold uppercase tracking-wider hover:bg-yellow-500 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Tentang Kami</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/formulir"
                className="group border-2 border-white text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-white hover:text-slate-900 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Layanan</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="text-asabri-gold text-3xl mb-2 flex justify-center lg:justify-start">
                    {stat.icon}
                  </div>
                  <p className="text-white text-2xl md:text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Main Card */}
            <div className="relative">
              {/* Background Card */}
              <div className="absolute -inset-4 bg-gradient-to-br from-asabri-gold/20 to-asabri-blue/20 backdrop-blur-sm border-2 border-white/10 transform rotate-3"></div>
              
              {/* Main Card */}
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border-2 border-white/20 p-8">
                <div className="space-y-6">
                  {/* Logo Area */}
                  <div className="flex items-center space-x-4 pb-6 border-b border-white/20">
                    <div className="w-20 h-20 bg-asabri-gold flex items-center justify-center">
                      <span className="text-slate-900 font-bold text-3xl">A</span>
                    </div>
                    <div>
                      <h3 className="text-white text-2xl font-bold">PT ASABRI</h3>
                      <p className="text-gray-400 text-sm">(Persero)</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4">
                    {[
                      { icon: '🛡️', text: 'Asuransi Sosial Terpercaya' },
                      { icon: '💰', text: 'Dana Pensiun Profesional' },
                      { icon: '🏆', text: 'Layanan Prima 24/7' },
                      { icon: '📱', text: 'Platform Digital Modern' },
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-center space-x-3 bg-white/5 p-4 hover:bg-white/10 transition-colors"
                      >
                        <span className="text-3xl">{feature.icon}</span>
                        <span className="text-white font-semibold">{feature.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Contact Info */}
                  <div className="pt-6 border-t border-white/20">
                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Call Center</p>
                    <p className="text-asabri-gold text-3xl font-bold">15000-43</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-8 -right-8 w-24 h-24 bg-asabri-gold/20 backdrop-blur-sm border-2 border-asabri-gold/30 flex items-center justify-center"
            >
              <FaShieldAlt className="text-4xl text-asabri-gold" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 backdrop-blur-sm border-2 border-white/20 flex items-center justify-center"
            >
              <span className="text-white text-4xl font-bold">50+</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 text-center"
      >
        <p className="text-xs uppercase tracking-wider mb-2">Scroll Down</p>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full mx-auto flex justify-center">
          <div className="w-1 h-3 bg-asabri-gold rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;