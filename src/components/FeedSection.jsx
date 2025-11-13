import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';

const FeedSection = () => {
  const feeds = [
    {
      platform: 'Facebook',
      icon: <FaFacebook className="text-3xl" />,
      handle: '@PTAsabriOfficial',
      followers: '50K',
      color: 'border-blue-600',
    },
    {
      platform: 'Twitter',
      icon: <FaTwitter className="text-3xl" />,
      handle: '@asabri_official',
      followers: '30K',
      color: 'border-sky-500',
    },
    {
      platform: 'Instagram',
      icon: <FaInstagram className="text-3xl" />,
      handle: '@asabri.official',
      followers: '75K',
      color: 'border-pink-600',
    },
    {
      platform: 'YouTube',
      icon: <FaYoutube className="text-3xl" />,
      handle: 'ASABRI Official',
      followers: '25K',
      color: 'border-red-600',
    },
    {
      platform: 'LinkedIn',
      icon: <FaLinkedin className="text-3xl" />,
      handle: 'PT ASABRI',
      followers: '15K',
      color: 'border-blue-700',
    },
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
          <p className="text-asabri-gold font-semibold text-sm tracking-widest uppercase mb-2">MEDIA SOSIAL</p>
          <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-4">
            Terhubung <span className="font-bold">Dengan Kami</span>
          </h2>
          <div className="w-24 h-1 bg-asabri-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ikuti media sosial kami untuk mendapatkan informasi terkini, update layanan, dan berita korporat.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {feeds.map((feed, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`bg-white border-b-4 ${feed.color} p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="text-slate-900 mb-4 group-hover:scale-110 transition-transform">
                  {feed.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{feed.platform}</h3>
                <p className="text-sm text-gray-600 mb-3">{feed.handle}</p>
                <div className="bg-slate-900 text-asabri-gold px-4 py-1 text-xs font-bold uppercase tracking-wider">
                  {feed.followers} Followers
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeedSection;