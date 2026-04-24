import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, ArrowRight, RotateCcw } from 'lucide-react';
import { genres, fetchRestaurants, type Restaurant } from './api';

export default function App() {
  const [step, setStep] = useState<'selection' | 'semi-final' | 'final'>('selection');
  const [isLoading, setIsLoading] = useState(false);
  const [semiFinalists, setSemiFinalists] = useState<Restaurant[]>([]);
  const [finalist, setFinalist] = useState<Restaurant | null>(null);
  const [spinning, setSpinning] = useState(false);

  const handleGenreSelect = async (genreId: string) => {
    setIsLoading(true);
    try {
      const results = await fetchRestaurants(genreId);
      // Pick 3 for semi-final
      const selected = results.slice(0, 3);
      setSemiFinalists(selected);
      setStep('semi-final');
    } catch (e) {
      console.error(e);
      alert('エラーが発生しました。');
    } finally {
      setIsLoading(false);
    }
  };

  const startRoulette = () => {
    setSpinning(true);
    setStep('final');
    
    // Pick final after spin
    const winnerIndex = Math.floor(Math.random() * 3);
    
    setTimeout(() => {
      setFinalist(semiFinalists[winnerIndex]);
      setSpinning(false);
    }, 4000); // 4 seconds roulette
  };

  const resetAll = () => {
    setStep('selection');
    setFinalist(null);
    setSemiFinalists([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden backdrop-blur-sm bg-black/40">
      
      {/* Decorative floating elements for Wa-Modern */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-ryogoku-red/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-ryogoku-gold/10 rounded-full blur-[100px] pointer-events-none" />

      <header className="mb-12 text-center z-10">
        <h1 className="text-5xl font-shippori text-transparent bg-clip-text bg-gradient-to-r from-ryogoku-gold to-yellow-200 tracking-widest drop-shadow-lg">
          両国グルメ・ディサイダー
        </h1>
        <p className="mt-4 text-gray-300 font-medium tracking-wider">
          迷うあなたに贈る、運命の1店舗。
        </p>
      </header>

      <main className="w-full max-w-4xl z-10 relative">
        <AnimatePresence mode="wait">
          
          {step === 'selection' && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4"
            >
              {genres.map((g) => (
                <button
                  key={g.id}
                  onClick={() => handleGenreSelect(g.id)}
                  disabled={isLoading}
                  className={`
                    p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md
                    hover:bg-ryogoku-red/20 hover:border-ryogoku-red/50 transition-all duration-300
                    flex flex-col items-center justify-center group
                    ${g.id === 'omakase' ? 'col-span-2 md:col-span-3 bg-gradient-to-r from-ryogoku-red/20 to-ryogoku-gold/20' : ''}
                  `}
                >
                  <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{g.icon}</span>
                  <span className="text-lg font-bold tracking-wide">{g.name}</span>
                </button>
              ))}
              
              {isLoading && (
                <div className="absolute inset-0 bg-ryogoku-black/80 backdrop-blur-sm rounded-2xl flex items-center justify-center z-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-ryogoku-gold"></div>
                </div>
              )}
            </motion.div>
          )}

          {step === 'semi-final' && (
            <motion.div
              key="semi-final"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex flex-col items-center w-full"
            >
              <h2 className="text-3xl font-shippori mb-8 text-center text-gray-100">この3つまで絞りました</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
                {semiFinalists.map((rest, i) => (
                  <motion.div
                    key={rest.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="rounded-xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md group"
                  >
                    <div className="h-48 overflow-hidden">
                      <img src={rest.imageUrl} alt={rest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs px-2 py-1 bg-ryogoku-red/80 rounded-full text-white">{rest.genre}</span>
                        <div className="flex items-center text-ryogoku-gold">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="ml-1 text-sm font-bold">{rest.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold font-shippori mt-3">{rest.name}</h3>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={resetAll}
                  className="px-6 py-3 rounded-full border border-white/20 text-gray-300 hover:bg-white/10 transition-colors"
                >
                  選び直す
                </button>
                <button
                  onClick={startRoulette}
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-ryogoku-red to-red-600 text-white font-bold text-lg hover:shadow-[0_0_20px_rgba(164,26,19,0.5)] transition-all flex items-center"
                >
                  ファイナルアンサー（最終抽選） <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 'final' && (
            <motion.div
              key="final"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <h2 className="text-3xl font-shippori mb-8 text-gray-100">
                {spinning ? '運命の店は...' : '🎉 本日の運命の店 🎉'}
              </h2>

              <div className="relative w-full max-w-md h-80 bg-white/5 border border-ryogoku-gold/30 rounded-2xl overflow-hidden roulette-container flex items-center justify-center">
                
                {spinning ? (
                  <motion.div
                    animate={{ y: [0, -1000] }}
                    transition={{ duration: 4, ease: "circOut" }}
                    className="flex flex-col items-center space-y-20 pt-[1000px]"
                  >
                    {/* Dummy list for spinning effect */}
                    {[...semiFinalists, ...semiFinalists, ...semiFinalists, ...semiFinalists, ...semiFinalists].map((r, i) => (
                      <div key={i} className="text-3xl font-bold font-shippori text-white/50 min-h-[40px]">
                        {r.name}
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  finalist && (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                      className="absolute inset-0 flex flex-col"
                    >
                      <div className="h-48 w-full">
                        <img src={finalist.imageUrl} alt={finalist.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-center items-center bg-gradient-to-b from-transparent to-black/80">
                        <h3 className="text-3xl font-bold font-shippori bg-clip-text text-transparent bg-gradient-to-r from-ryogoku-gold to-yellow-200 text-center mb-4">
                          {finalist.name}
                        </h3>
                        <a
                          href={finalist.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-sm px-6 py-2 bg-ryogoku-indigo hover:bg-blue-900 rounded-full transition-colors"
                        >
                          <MapPin className="w-4 h-4 mr-2" />
                          Google Maps で開く
                        </a>
                      </div>
                    </motion.div>
                  )
                )}
              </div>

              {!spinning && (
                 <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={resetAll}
                  className="mt-8 px-6 py-3 rounded-full border border-white/20 text-gray-300 hover:bg-white/10 transition-colors flex items-center"
                 >
                   <RotateCcw className="w-4 h-4 mr-2" /> 最初からやり直す
                 </motion.button>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
