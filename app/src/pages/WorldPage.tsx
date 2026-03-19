import { motion } from 'framer-motion';
import { MapPin, Flame, Shield, Droplets, Wind, Skull } from 'lucide-react';
import { worldLore } from '../data/story';

const dragonRaces = [
  {
    name: 'Dragon Lords',
    icon: Flame,
    color: '#e63946',
    description: 'Penguasa tertinggi dunia naga dengan kekuatan api primordial.',
    abilities: ['Manipulasi Api Primordial', 'Transformasi Naga Sejati', 'Kontrol Cuaca']
  },
  {
    name: 'Ancient Dragons',
    icon: Shield,
    color: '#d4af37',
    description: 'Naga murni kuno dengan tubuh raksasa dan kekuatan destruktif.',
    abilities: ['Sisik Elemen', 'Sayap Raksasa', 'Mata Cahaya Purba']
  },
  {
    name: 'Dragonkin',
    icon: Wind,
    color: '#6a0dad',
    description: 'Makhluk setengah naga dan humanoid, tulang punggung kerajaan.',
    abilities: ['Tanduk Naga', 'Sisik Tubuh', 'Ekor/Sayap Kecil']
  },
  {
    name: 'Blood Mages',
    icon: Droplets,
    color: '#9d0208',
    description: 'Penyihir yang menggunakan darah naga sebagai sumber sihir.',
    abilities: ['Sihir Darah', 'Ritual Kuno', 'Kontrol Energi']
  },
  {
    name: 'Fallen Dragons',
    icon: Skull,
    color: '#495057',
    description: 'Naga terkutuk yang berubah menjadi monster kehancuran.',
    abilities: ['Kekuatan Terkutuk', 'Regenerasi', 'Aura Kehancuran']
  }
];

export default function WorldPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-[#e63946] to-[#d4af37] bg-clip-text text-transparent">
            Dunia Draconis
          </span>
        </h1>
        <p className="text-[#f1faee]/60 max-w-2xl mx-auto">
          Jelajahi Draconis Realm, dimensi purba tempat naga, manusia, dan entitas kuno
          hidup di bawah hukum kekuatan naga.
        </p>
      </motion.div>

      {/* World Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-5xl mx-auto mb-16"
      >
        <div className="relative rounded-2xl overflow-hidden border border-[#e63946]/30">
          <img
            src="/images/backgrounds/bg_map.jpg"
            alt="Draconis Realm Map"
            className="w-full aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center space-x-2 text-[#d4af37]">
              <MapPin className="w-5 h-5" />
              <span className="font-bold">Peta Draconis Realm</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Dragon Races */}
      <div className="max-w-6xl mx-auto mb-16">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-center mb-8 text-[#d4af37]"
        >
          Ras Makhluk Draconis
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dragonRaces.map((race, index) => (
            <motion.div
              key={race.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="p-6 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#e63946]/20 rounded-xl hover:border-[#e63946]/50 transition-all"
            >
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: `${race.color}20` }}
              >
                <race.icon className="w-6 h-6" style={{ color: race.color }} />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: race.color }}>
                {race.name}
              </h3>
              <p className="text-[#f1faee]/70 text-sm mb-4">{race.description}</p>
              <div className="space-y-1">
                {race.abilities.map((ability, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-[#f1faee]/50">
                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: race.color }} />
                    <span>{ability}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* World Lore */}
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-2xl font-bold text-center mb-8 text-[#d4af37]"
        >
          Sejarah & Lore
        </motion.h2>

        <div className="space-y-6">
          {worldLore.map((lore, index) => (
            <motion.div
              key={lore.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="p-6 bg-gradient-to-r from-[#1a1a1a] to-transparent border-l-4 border-[#e63946] rounded-r-xl"
            >
              <h3 className="text-lg font-bold text-[#d4af37] mb-2">{lore.title}</h3>
              <p className="text-[#f1faee]/70">{lore.content}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Locations */}
      <div className="max-w-6xl mx-auto mt-16">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-2xl font-bold text-center mb-8 text-[#d4af37]"
        >
          Lokasi Penting
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Gunung Berapi Purba', image: '/images/backgrounds/bg_volcano.jpg' },
            { name: 'Kota Bersisik', image: '/images/backgrounds/bg_city.jpg' },
            { name: 'Taman Rahasia', image: '/images/backgrounds/bg_garden.jpg' },
            { name: 'Ruang Tahta', image: '/images/backgrounds/bg_throne.jpg' },
          ].map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 + index * 0.1 }}
              className="group relative aspect-video rounded-xl overflow-hidden"
            >
              <img
                src={location.image}
                alt={location.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-3 left-3">
                <p className="font-bold text-sm">{location.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
