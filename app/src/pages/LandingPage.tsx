import { motion } from 'framer-motion';
import { Flame, BookOpen, ChevronDown } from 'lucide-react';

interface LandingPageProps {
  onStartStory: () => void;
}

export default function LandingPage({ onStartStory }: LandingPageProps) {
  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/backgrounds/bg_landing.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Dragon Eye Glow Effect */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(230,57,70,0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center"
        >
          <motion.div
            className="flex items-center justify-center mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3, type: 'spring' }}
          >
            <Flame className="w-12 h-12 text-[#e63946] mr-3" />
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-wider">
            <span className="bg-gradient-to-r from-[#e63946] via-[#d4af37] to-[#e63946] bg-clip-text text-transparent">
              DRACONIS
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xl md:text-2xl text-[#f1faee]/80 mb-2 font-light tracking-wide"
          >
            Cinta Terlarang di Kerajaan Naga
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-sm md:text-base text-[#f1faee]/50 max-w-xl mx-auto"
          >
            Sebuah visual novel epik dengan 12 bab, 40+ pilihan, dan 2 ending berbeda
          </motion.p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 mt-12"
        >
          <motion.button
            onClick={onStartStory}
            className="group relative px-8 py-4 bg-gradient-to-r from-[#e63946] to-[#9d0208] rounded-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#e63946] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center justify-center space-x-2 font-bold text-lg">
              <BookOpen className="w-5 h-5" />
              <span>MULAI PERJALANAN</span>
            </span>
          </motion.button>

          <motion.a
            href="#features"
            className="px-8 py-4 border border-[#e63946]/50 rounded-lg hover:bg-[#e63946]/10 transition-colors flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>PELAJARI LEBIH LANJUT</span>
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="flex items-center space-x-8 mt-16 text-center"
        >
          <div>
            <p className="text-3xl font-bold text-[#e63946]">12</p>
            <p className="text-sm text-[#f1faee]/60">Bab Epik</p>
          </div>
          <div className="w-px h-10 bg-[#f1faee]/20" />
          <div>
            <p className="text-3xl font-bold text-[#d4af37]">40+</p>
            <p className="text-sm text-[#f1faee]/60">Pilihan</p>
          </div>
          <div className="w-px h-10 bg-[#f1faee]/20" />
          <div>
            <p className="text-3xl font-bold text-[#6a0dad]">15</p>
            <p className="text-sm text-[#f1faee]/60">Karakter</p>
          </div>
          <div className="w-px h-10 bg-[#f1faee]/20" />
          <div>
            <p className="text-3xl font-bold text-[#e63946]">2</p>
            <p className="text-sm text-[#f1faee]/60">Ending</p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-[#f1faee]/40" />
          </motion.div>
        </motion.div>
      </div>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 px-4 bg-gradient-to-b from-transparent to-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16"
          >
            <span className="bg-gradient-to-r from-[#e63946] to-[#d4af37] bg-clip-text text-transparent">
              Fitur Utama
            </span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Cerita Epik',
                description: '12 bab penuh dengan narasi sinematik, dialog mendalam, dan konsekuensi nyata dari setiap pilihanmu.',
                icon: '📖',
              },
              {
                title: 'Sistem Affection',
                description: 'Bangun hubungan dengan karakter. Pilihanmu mempengaruhi perasaan mereka terhadapmu.',
                icon: '❤️',
              },
              {
                title: 'Dragon Transformation',
                description: 'Kembangkan kekuatan naga Rifky dari Half Dragon hingga Dragon Lord sejati.',
                icon: '🐉',
              },
              {
                title: 'Multiple Endings',
                description: '2 ending berbeda berdasarkan pilihanmu sepanjang cerita. Apakah kau menjadi Raja Naga atau Naga Kiamat?',
                icon: '🏆',
              },
              {
                title: 'CG Gallery',
                description: 'Kumpulkan 10+ scene CG yang indah saat kau progres melalui cerita.',
                icon: '🖼️',
              },
              {
                title: 'Save/Load System',
                description: 'Simpan progressmu kapan saja dan muat kembali untuk mencoba pilihan berbeda.',
                icon: '💾',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#e63946]/20 rounded-xl hover:border-[#e63946]/50 transition-colors"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-[#d4af37]">{feature.title}</h3>
                <p className="text-[#f1faee]/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-[#e63946]/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#f1faee]/40 text-sm">
            DRACONIS: Cinta Terlarang di Kerajaan Naga - Visual Novel Interactive
          </p>
        </div>
      </footer>
    </div>
  );
}
