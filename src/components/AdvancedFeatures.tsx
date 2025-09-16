import { useState, useEffect } from 'react';
import { motion, useScroll } from 'motion/react';
import { Volume2, VolumeX, Zap } from 'lucide-react';
import { Switch } from './ui/switch';

export function AdvancedFeatures() {
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { scrollYProgress } = useScroll();

  // Simplified scroll progress tracking
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      setScrollProgress(latest);
    });
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <>
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 z-50 origin-left"
        style={{ scaleX: scrollProgress }}
      />

      {/* Simplified Control Panel */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-8 right-8 bg-black/80 backdrop-blur-md rounded-xl p-4 border border-white/20 z-40"
      >
        <div className="flex items-center space-x-4">
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Zap className="h-5 w-5 text-yellow-400" />
          </motion.div>
          <div>
            <p className="text-white text-sm uppercase tracking-wider">Enhanced Mode</p>
            <p className="text-gray-400 text-xs">Experience Active</p>
          </div>
        </div>

        {/* Audio Control */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center space-x-3">
            {isAudioEnabled ? 
              <Volume2 className="h-4 w-4 text-purple-400" /> : 
              <VolumeX className="h-4 w-4 text-gray-400" />
            }
            <span className="text-white text-sm">Audio</span>
          </div>
          <Switch
            checked={isAudioEnabled}
            onCheckedChange={setIsAudioEnabled}
          />
        </div>
      </motion.div>
    </>
  );
}