import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Check, Crown, Skull, RotateCcw } from 'lucide-react';
import { endings } from '../data/story';

interface EndingsPageProps {
  unlockedEndings: string[];
}

export default function EndingsPage({ unlockedEndings }: EndingsPageProps) {
  const [selectedEnding, setSelectedEnding] = useState<typeof endings[0] | null>(null);

  const unlockedCount = endings.filter(ending => unlockedEndings.includes(ending.id)).length;
  const totalCount = endings.length;

  const getEndingIcon = (id: string) => {
    if (id === 'ending_1') return Crown;
    if (id === 'ending_2') return Skull;
    return Crown;
  };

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
            Ending yang Ditemukan
          </span>
        </h1>
        <p className="text-[#f1faee]/60 max-w-2xl mx-auto">
          Setiap pilihan yang kamu buat membawamu ke takdir yang berbeda.
          Temukan semua ending untuk melihat segala kemungkinan di Draconis Realm.
        </p>

        {/* Stats */}
        <div className="flex items-center justify-center space-x-8 mt-8">
          <div className="text-center">
            <p className="text-3xl font-bold text-[#d4af37]">{unlockedCount}</p>
            <p className="text-sm text-[#f1faee]/40">Unlocked</p>
          </div>
          <div className="w-px h-12 bg-[#f1faee]/20" />
          <div className="text-center">
            <p className="text-3xl font-bold text-[#e63946]">{totalCount}</p>
            <p className="text-sm text-[#f1faee]/40">Total</p>
          </div>
        </div>
      </motion.div>

      {/* Endings Grid */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {endings.map((ending, index) => {
          const isUnlocked = unlockedEndings.includes(ending.id);
          const Icon = getEndingIcon(ending.id);
          
          return (
            <motion.div
              key={ending.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => isUnlocked && setSelectedEnding(ending)}
              className={`group relative rounded-2xl overflow-hidden border-2 transition-all ${
                isUnlocked
                  ? 'border-[#e63946]/50 hover:border-[#e63946] cursor-pointer'
                  : 'border-[#f1faee]/10 cursor-not-allowed'
              }`}
            >
              {/* Background Image */}
              <div className="relative aspect-video">
                {isUnlocked ? (
                  <>
                    <img
                      src={ending.image}
                      alt={ending.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                    <Lock className="w-16 h-16 text-[#f1faee]/10" />
                  </div>
                )}

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    {isUnlocked ? (
                      <div className="flex items-center space-x-1 px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full">
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-xs text-green-400">Unlocked</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 px-3 py-1 bg-[#f1faee]/10 border border-[#f1faee]/20 rounded-full">
                        <Lock className="w-4 h-4 text-[#f1faee]/40" />
                        <span className="text-xs text-[#f1faee]/40">Locked</span>
                      </div>
                    )}
                  </div>

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                    isUnlocked ? 'bg-[#e63946]/20' : 'bg-[#f1faee]/5'
                  }`}>
                    <Icon className={`w-6 h-6 ${isUnlocked ? 'text-[#e63946]' : 'text-[#f1faee]/20'}`} />
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-bold mb-2 ${isUnlocked ? 'text-[#d4af37]' : 'text-[#f1faee]/40'}`}>
                    {ending.title}
                  </h3>

                  {/* Description */}
                  {isUnlocked ? (
                    <p className="text-sm text-[#f1faee]/70 line-clamp-2">{ending.description}</p>
                  ) : (
                    <p className="text-sm text-[#f1faee]/40">{ending.condition}</p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Hint Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-2xl mx-auto mt-16 text-center"
      >
        <div className="p-6 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#e63946]/20 rounded-xl">
          <RotateCcw className="w-8 h-8 text-[#e63946] mx-auto mb-4" />
          <h3 className="text-lg font-bold text-[#d4af37] mb-2">Ingin Melihat Ending Lain?</h3>
          <p className="text-[#f1faee]/60 text-sm">
            Setiap pilihan yang berbeda akan membawamu ke takdir yang berbeda.
            Coba mainkan ulang dan buat pilihan yang berbeda untuk membuka semua ending!
          </p>
        </div>
      </motion.div>

      {/* Ending Detail Modal */}
      <AnimatePresence>
        {selectedEnding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95"
            onClick={() => setSelectedEnding(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedEnding(null)}
                className="absolute -top-12 right-0 p-2 bg-white/10 rounded-full hover:bg-[#e63946] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={selectedEnding.image}
                  alt={selectedEnding.title}
                  className="w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h2 className="text-3xl font-bold text-[#d4af37] mb-2">{selectedEnding.title}</h2>
                  <p className="text-[#f1faee]/80">{selectedEnding.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
