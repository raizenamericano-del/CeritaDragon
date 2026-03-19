import { useState, useEffect } from 'react';
import { Home, BookOpen, Users, Globe, Image, Trophy, Menu, X, ChevronRight, Flame, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import StoryPage from './pages/StoryPage';
import CharactersPage from './pages/CharactersPage';
import WorldPage from './pages/WorldPage';
import GalleryPage from './pages/GalleryPage';
import EndingsPage from './pages/EndingsPage';
import './App.css';

export type Page = 'landing' | 'story' | 'characters' | 'world' | 'gallery' | 'endings';

export interface GameState {
  currentScene: string;
  affection: number;
  dragonPower: number;
  unlockedCGs: string[];
  unlockedEndings: string[];
  choices: string[];
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    currentScene: 'prologue',
    affection: 50,
    dragonPower: 0,
    unlockedCGs: [],
    unlockedEndings: [],
    choices: []
  });

  // Load game state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('draconis_save');
    if (saved) {
      setGameState(JSON.parse(saved));
    }
  }, []);

  // Save game state to localStorage
  useEffect(() => {
    localStorage.setItem('draconis_save', JSON.stringify(gameState));
  }, [gameState]);

  const navItems = [
    { id: 'landing' as Page, label: 'Beranda', icon: Home },
    { id: 'story' as Page, label: 'Mulai Cerita', icon: BookOpen },
    { id: 'characters' as Page, label: 'Karakter', icon: Users },
    { id: 'world' as Page, label: 'Dunia Draconis', icon: Globe },
    { id: 'gallery' as Page, label: 'Galeri', icon: Image },
    { id: 'endings' as Page, label: 'Ending', icon: Trophy },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onStartStory={() => setCurrentPage('story')} />;
      case 'story':
        return (
          <StoryPage
            gameState={gameState}
            setGameState={setGameState}
          />
        );
      case 'characters':
        return <CharactersPage />;
      case 'world':
        return <WorldPage />;
      case 'gallery':
        return <GalleryPage unlockedCGs={gameState.unlockedCGs} />;
      case 'endings':
        return <EndingsPage unlockedEndings={gameState.unlockedEndings} />;
      default:
        return <LandingPage onStartStory={() => setCurrentPage('story')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f1faee] font-sans overflow-hidden">
      {/* Ember Particles Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <EmberParticles />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              onClick={() => setCurrentPage('landing')}
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <Flame className="w-8 h-8 text-[#e63946]" />
              <span className="text-xl font-bold bg-gradient-to-r from-[#e63946] to-[#d4af37] bg-clip-text text-transparent">
                DRACONIS
              </span>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all ${
                    currentPage === item.id
                      ? 'bg-[#e63946]/20 text-[#e63946]'
                      : 'hover:bg-white/5'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Stats Display */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-[#e63946]">
                <Heart className="w-4 h-4" />
                <span className="text-sm">{gameState.affection}</span>
              </div>
              <div className="flex items-center space-x-1 text-[#d4af37]">
                <Flame className="w-4 h-4" />
                <span className="text-sm">{gameState.dragonPower}</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black/95 border-t border-[#e63946]/20"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 w-full px-4 py-3 ${
                    currentPage === item.id
                      ? 'bg-[#e63946]/20 text-[#e63946]'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </button>
              ))}
              <div className="flex items-center justify-around px-4 py-3 border-t border-white/10">
                <div className="flex items-center space-x-2 text-[#e63946]">
                  <Heart className="w-5 h-5" />
                  <span>Affection: {gameState.affection}</span>
                </div>
                <div className="flex items-center space-x-2 text-[#d4af37]">
                  <Flame className="w-5 h-5" />
                  <span>Power: {gameState.dragonPower}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

// Ember Particles Component
function EmberParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#e63946] rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 10,
            opacity: 0,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: -10,
            opacity: [0, 1, 1, 0],
            x: `+=${Math.random() * 100 - 50}`,
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
          style={{
            boxShadow: '0 0 6px #e63946, 0 0 12px #e63946',
          }}
        />
      ))}
    </div>
  );
}

export default App;
