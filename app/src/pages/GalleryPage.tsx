import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Check } from 'lucide-react';
import { cgGallery } from '../data/story';

interface GalleryPageProps {
  unlockedCGs: string[];
}

export default function GalleryPage({ unlockedCGs }: GalleryPageProps) {
  const [selectedCG, setSelectedCG] = useState<typeof cgGallery[0] | null>(null);

  const unlockedCount = cgGallery.filter(cg => unlockedCGs.includes(cg.image)).length;
  const totalCount = cgGallery.length;
  const progress = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="min-h-screen py-12 px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-[#e63946] to-[#d4af37] bg-clip-text text-transparent">
            Galeri CG
          </span>
        </h1>
        <p className="text-[#f1faee]/60 max-w-2xl mx-auto mb-6">
          Kumpulkan scene-scene epik dari perjalananmu di Draconis Realm.
          Setiap CG terbuka saat kamu mencapai momen penting dalam cerita.
        </p>

        {/* Progress */}
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-[#f1faee]/60">Progress</span>
            <span className="text-[#d4af37] font-bold">{unlockedCount} / {totalCount}</span>
          </div>
          <div className="h-3 bg-[#1a1a1a] rounded-full overflow-hidden border border-[#e63946]/20">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-[#e63946] to-[#d4af37]"
            />
          </div>
          <p className="text-center text-sm text-[#f1faee]/40 mt-2">{progress}% Complete</p>
        </div>
      </motion.div>

      {/* CG Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cgGallery.map((cg, index) => {
          const isUnlocked = unlockedCGs.includes(cg.image);
          
          return (
            <motion.div
              key={cg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => isUnlocked && setSelectedCG(cg)}
              className={`group relative aspect-video rounded-xl overflow-hidden ${
                isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {/* Image or Lock */}
              {isUnlocked ? (
                <>
                  <img
                    src={cg.image}
                    alt={cg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-green-400" />
                      <span className="font-bold text-sm">{cg.title}</span>
                    </div>
                  </div>

                  {/* Unlocked Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="px-2 py-1 bg-green-500/20 border border-green-500/50 rounded text-xs text-green-400">
                      Unlocked
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                    <div className="text-center">
                      <Lock className="w-12 h-12 text-[#f1faee]/20 mx-auto mb-2" />
                      <p className="text-[#f1faee]/40 text-sm">Locked</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/50" />
                  
                  {/* Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="font-bold text-sm text-[#f1faee]/40">{cg.title}</span>
                  </div>

                  {/* Locked Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="px-2 py-1 bg-[#f1faee]/10 border border-[#f1faee]/20 rounded text-xs text-[#f1faee]/40">
                      Locked
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* CG Viewer Modal */}
      <AnimatePresence>
        {selectedCG && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95"
            onClick={() => setSelectedCG(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCG(null)}
                className="absolute -top-12 right-0 p-2 bg-white/10 rounded-full hover:bg-[#e63946] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image */}
              <img
                src={selectedCG.image}
                alt={selectedCG.title}
                className="w-full rounded-xl shadow-2xl"
              />

              {/* Title */}
              <div className="mt-4 text-center">
                <h3 className="text-xl font-bold text-[#d4af37]">{selectedCG.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
