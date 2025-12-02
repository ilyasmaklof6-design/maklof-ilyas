import React, { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import GlitchText from './components/GlitchText';
import BroadcastUI from './components/BroadcastUI';
import { motion } from 'framer-motion';

const App: React.FC = () => {
  const [startSequence, setStartSequence] = useState(false);

  // Kick off the animation sequence on mount
  useEffect(() => {
    // Small delay to prevent FOUC and add anticipation
    const timer = setTimeout(() => {
      setStartSequence(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden text-white selection:bg-kick-green selection:text-black">
        {/* Background Layers */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900/40 via-black to-black z-0" />
        
        {/* Scanline Effect */}
        <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.03] bg-[linear-gradient(transparent_50%,_rgba(0,0,0,1)_50%)] bg-[length:100%_4px]" />
        <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.02] animate-scanline bg-gradient-to-b from-transparent via-white to-transparent h-[20%]" />

        {/* Ambient Particles */}
        <ParticleBackground />

        {/* Main Content Area */}
        <main className="relative z-30 w-full h-full flex flex-col items-center justify-center">
            
            {/* 3D Tilt Wrapper for Text */}
            <motion.div
               initial={{ rotateX: 20, opacity: 0, scale: 0.9 }}
               animate={{ rotateX: 0, opacity: 1, scale: 1 }}
               transition={{ duration: 1.5, ease: "easeOut" }}
               style={{ perspective: 1000 }}
            >
                <GlitchText 
                    text="evan_333" 
                    subText="starting live" 
                    isActive={startSequence} 
                />
            </motion.div>

        </main>

        {/* UI Overlay */}
        <BroadcastUI show={startSequence} />
        
        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none z-40 bg-[radial-gradient(circle_at_center,transparent_50%,black_100%)] opacity-80" />
    </div>
  );
};

export default App;