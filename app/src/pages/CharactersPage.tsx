import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User } from 'lucide-react';
import { characters } from '../data/story';

export default function CharactersPage() {
  const [selectedCharacter, setSelectedCharacter] = useState<typeof characters[0] | null>(null);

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
            Karakter
          </span>
        </h1>
        <p className="text-[#f1faee]/60 max-w-2xl mx-auto">
          Kenali para karakter yang akan menemanimu dalam perjalanan epik di Draconis Realm.
          Setiap karakter memiliki cerita, motivasi, dan rahasia mereka sendiri.
        </p>
      </motion.div>

      {/* Character Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {characters.map((character, index) => (
          <motion.div
            key={character.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setSelectedCharacter(character)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border border-[#e63946]/20 group-hover:border-[#e63946] transition-all">
              {/* Character Image */}
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              {/* Name */}
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-lg font-bold text-[#d4af37]">{character.name}</h3>
                <p className="text-xs text-[#f1faee]/60">{character.title}</p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-[#e63946]/20 to-transparent" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Character Detail Modal */}
      <AnimatePresence>
        {selectedCharacter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={() => setSelectedCharacter(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-2xl border border-[#e63946]/30 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCharacter(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full hover:bg-[#e63946] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col md:flex-row">
                {/* Character Image */}
                <div className="md:w-1/2 aspect-[2/3] md:aspect-auto">
                  <img
                    src={selectedCharacter.image}
                    alt={selectedCharacter.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Character Info */}
                <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                  <div className="mb-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#d4af37] mb-2">
                      {selectedCharacter.name}
                    </h2>
                    <p className="text-lg text-[#e63946]">{selectedCharacter.title}</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#f1faee]/40 uppercase tracking-wider mb-2">
                        Deskripsi
                      </h3>
                      <p className="text-[#f1faee]/80 leading-relaxed">
                        {selectedCharacter.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#e63946]/20">
                      <div className="flex items-center space-x-2 text-[#f1faee]/40">
                        <User className="w-4 h-4" />
                        <span className="text-sm">Karakter Utama</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
