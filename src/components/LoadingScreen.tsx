import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Volume2, Play } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const duration = 3000; // 3 seconds total
    const increment = 100 / (duration / 50);
    
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500);
          }, 300);
          return 100;
        }
        return next;
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        >
          {/* Simplified Background */}
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + i * 8}%`,
                }}
                animate={{
                  y: [0, -50, 0],
                  opacity: [0.1, 0.3, 0.1],
                  scale: [0.8, 1.2, 0.8]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5
                }}
              >
                <Music className="h-6 w-6 text-white/20" />
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 text-center max-w-md mx-auto px-6">
            {/* Main Logo */}
            <motion.div className="mb-12">
              <motion.h1
                className="text-6xl md:text-8xl text-white mb-4 uppercase tracking-wider"
                animate={{
                  textShadow: [
                    '0 0 0 rgba(255, 255, 255, 0)',
                    '0 0 30px rgba(139, 92, 246, 0.4)',
                    '0 0 0 rgba(255, 255, 255, 0)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                PERSONTEE
              </motion.h1>
              
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto" />
            </motion.div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="relative w-full h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              <div className="text-2xl text-white mb-4">
                {Math.round(progress)}%
              </div>
            </div>

            {/* Simple Status */}
            <motion.div
              className="flex items-center justify-center space-x-4 text-white mb-8"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Volume2 className="h-5 w-5" />
              </motion.div>
              <span className="text-sm uppercase tracking-wider">
                Loading Afrosonance Experience
              </span>
            </motion.div>

            {/* Audio Bars */}
            <div className="flex justify-center space-x-1">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full"
                  animate={{
                    height: [8, 20, 8],
                    opacity: [0.4, 1, 0.4]
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.1
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}