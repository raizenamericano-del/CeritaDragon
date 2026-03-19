import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, RotateCcw, SkipForward, Heart, Flame, BookOpen, AlertCircle } from 'lucide-react';
import { scenes, chapters, type GameState, type Choice } from '../data/story';

interface StoryPageProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export default function StoryPage({ gameState, setGameState }: StoryPageProps) {
  const [currentScene, setCurrentScene] = useState(scenes[gameState.currentScene] || scenes['prologue']);
  const [isTyping, setIsTyping] = useState(true);
  const [displayedText, setDisplayedText] = useState('');
  const [showChoices, setShowChoices] = useState(false);
  const [showCG, setShowCG] = useState(false);
  const [cgImage, setCgImage] = useState('');

  // Auto-save
  useEffect(() => {
    const autoSave = setInterval(() => {
      setGameState((prev: GameState) => ({ ...prev, currentScene: currentScene.id }));
    }, 30000);
    return () => clearInterval(autoSave);
  }, [currentScene, setGameState]);

  // Typewriter effect
  useEffect(() => {
    if (!currentScene) return;
    
    setIsTyping(true);
    setDisplayedText('');
    setShowChoices(false);
    
    const text = currentScene.dialogue;
    let index = 0;
    
    const typeInterval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        setShowChoices(true);
        clearInterval(typeInterval);
      }
    }, 30);

    return () => clearInterval(typeInterval);
  }, [currentScene]);

  // Handle CG display
  useEffect(() => {
    if (currentScene.cg && !gameState.unlockedCGs.includes(currentScene.cg)) {
      setCgImage(currentScene.cg);
      setShowCG(true);
      setGameState((prev: GameState) => ({
        ...prev,
        unlockedCGs: [...prev.unlockedCGs, currentScene.cg!]
      }));
    }
  }, [currentScene, gameState.unlockedCGs, setGameState]);

  const handleChoice = useCallback((choice: Choice) => {
    // Update stats
    setGameState((prev: GameState) => ({
      ...prev,
      affection: prev.affection + (choice.affectionChange || 0),
      dragonPower: prev.dragonPower + (choice.dragonPowerChange || 0),
      choices: [...prev.choices, choice.id],
      currentScene: choice.nextScene
    }));

    // Move to next scene
    const nextScene = scenes[choice.nextScene];
    if (nextScene) {
      setCurrentScene(nextScene);
    }
  }, [setGameState]);

  const handleNext = useCallback(() => {
    if (isTyping) {
      // Skip typing
      setDisplayedText(currentScene.dialogue);
      setIsTyping(false);
      setShowChoices(true);
    } else if (currentScene.nextScene && !currentScene.choices) {
      // Auto-advance
      const nextScene = scenes[currentScene.nextScene];
      if (nextScene) {
        setGameState((prev: GameState) => ({ ...prev, currentScene: nextScene.id }));
        setCurrentScene(nextScene);
      }
    }
  }, [isTyping, currentScene, setGameState]);

  const handleSave = useCallback(() => {
    localStorage.setItem('draconis_save', JSON.stringify({
      ...gameState,
      currentScene: currentScene.id
    }));
    alert('Game saved!');
  }, [gameState, currentScene]);

  const handleReset = useCallback(() => {
    if (confirm('Are you sure you want to restart? All progress will be lost.')) {
      setGameState({
        currentScene: 'prologue',
        affection: 50,
        dragonPower: 0,
        unlockedCGs: [],
        unlockedEndings: [],
        choices: []
      });
      setCurrentScene(scenes['prologue']);
    }
  }, [setGameState]);

  const currentChapter = chapters.find(ch => ch.scenes.includes(currentScene.id));

  if (!currentScene) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-[#e63946] mx-auto mb-4" />
          <p className="text-xl">Scene not found</p>
          <button
            onClick={handleReset}
            className="mt-4 px-6 py-2 bg-[#e63946] rounded-lg"
          >
            Restart Game
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${currentScene.background})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* CG Overlay */}
      <AnimatePresence>
        {showCG && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={() => setShowCG(false)}
          >
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={cgImage}
              alt="CG Scene"
              className="max-w-full max-h-full object-contain"
            />
            <p className="absolute bottom-8 text-white/60 text-sm">Click to continue</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game UI */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Bar */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center space-x-4">
            {currentChapter && (
              <div className="flex items-center space-x-2 text-[#d4af37]">
                <BookOpen className="w-4 h-4" />
                <span className="text-sm font-medium">
                  Bab {currentChapter.id}: {currentChapter.title}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-[#e63946]">
              <Heart className="w-4 h-4" />
              <span className="text-sm">{gameState.affection}</span>
            </div>
            <div className="flex items-center space-x-2 text-[#d4af37]">
              <Flame className="w-4 h-4" />
              <span className="text-sm">{gameState.dragonPower}</span>
            </div>
            <button
              onClick={handleSave}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="Save Game"
            >
              <Save className="w-5 h-5" />
            </button>
            <button
              onClick={handleReset}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="Restart"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Character Display */}
        <div className="flex-1 flex items-end justify-center pb-4">
          <AnimatePresence mode="wait">
            {currentScene.character && (
              <motion.img
                key={currentScene.character}
                initial={{ opacity: 0, x: currentScene.characterPosition === 'left' ? -100 : 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: currentScene.characterPosition === 'left' ? -100 : 100 }}
                src={currentScene.character}
                alt="Character"
                className={`max-h-[60vh] object-contain drop-shadow-2xl ${
                  currentScene.characterPosition === 'left' ? 'mr-auto ml-8' :
                  currentScene.characterPosition === 'right' ? 'ml-auto mr-8' : ''
                }`}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Dialogue Box */}
        <div className="p-4">
          <motion.div
            className="max-w-4xl mx-auto bg-gradient-to-t from-black/95 via-black/80 to-black/60 backdrop-blur-sm rounded-xl border border-[#e63946]/30 overflow-hidden"
            onClick={handleNext}
          >
            {/* Speaker Name */}
            {currentScene.speaker && (
              <div className="px-6 py-2 bg-[#e63946]/20 border-b border-[#e63946]/30">
                <span className="text-[#d4af37] font-bold">{currentScene.speaker}</span>
              </div>
            )}

            {/* Dialogue Text */}
            <div className="p-6 min-h-[120px] cursor-pointer">
              <p className="text-lg leading-relaxed text-[#f1faee]">
                {displayedText}
                {isTyping && (
                  <span className="animate-pulse text-[#e63946]">|</span>
                )}
              </p>
            </div>

            {/* Next Indicator */}
            {!isTyping && !currentScene.choices && currentScene.nextScene && (
              <div className="px-6 pb-4 flex justify-end">
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  <SkipForward className="w-5 h-5 text-[#e63946]" />
                </motion.div>
              </div>
            )}
          </motion.div>

          {/* Choices */}
          <AnimatePresence>
            {showChoices && currentScene.choices && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto mt-4 space-y-2"
              >
                {currentScene.choices.map((choice, index) => (
                  <motion.button
                    key={choice.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleChoice(choice)}
                    className="w-full p-4 bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border border-[#e63946]/30 rounded-lg hover:border-[#e63946] hover:bg-[#e63946]/10 transition-all text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[#f1faee] group-hover:text-[#d4af37] transition-colors">
                        {choice.text}
                      </span>
                      <div className="flex items-center space-x-2 text-sm">
                        {(choice.affectionChange ?? 0) !== 0 && (
                          <span className={(choice.affectionChange ?? 0) > 0 ? 'text-green-400' : 'text-red-400'}>
                            {(choice.affectionChange ?? 0) > 0 ? '+' : ''}{choice.affectionChange} ❤️
                          </span>
                        )}
                        {(choice.dragonPowerChange ?? 0) !== 0 && (
                          <span className={(choice.dragonPowerChange ?? 0) > 0 ? 'text-orange-400' : 'text-blue-400'}>
                            {(choice.dragonPowerChange ?? 0) > 0 ? '+' : ''}{choice.dragonPowerChange} 🔥
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
