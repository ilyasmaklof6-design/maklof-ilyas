import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  subText?: string;
  isActive: boolean;
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, subText, isActive }) => {
  const [isStabilized, setIsStabilized] = useState(false);

  useEffect(() => {
    if (isActive) {
      // Glitch intensely for 1.5s then stabilize
      const timer = setTimeout(() => {
        setIsStabilized(true);
      }, 1800);
      return () => clearTimeout(timer);
    } else {
        setIsStabilized(false);
    }
  }, [isActive]);

  return (
    <div className="relative flex flex-col items-center justify-center z-10 p-12">
      <style>{`
        .glitch-wrapper {
          position: relative;
        }
        
        .glitch-text {
          position: relative;
          color: white;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -0.05em;
        }

        /* The pseudo elements create the RGB split layers */
        .glitch-active::before,
        .glitch-active::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #000; /* Match bg to hide original briefly */
        }

        .glitch-active::before {
          left: 2px;
          text-shadow: -1px 0 #ff00c1;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim 2s infinite linear alternate-reverse;
        }

        .glitch-active::after {
          left: -2px;
          text-shadow: -1px 0 #53FC18;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim-2 3s infinite linear alternate-reverse;
        }

        @keyframes glitch-anim {
          0% { clip: rect(38px, 9999px, 84px, 0); transform: skew(0.65deg); }
          5% { clip: rect(12px, 9999px, 63px, 0); transform: skew(0.65deg); }
          10% { clip: rect(69px, 9999px, 88px, 0); transform: skew(0.06deg); }
          15% { clip: rect(5px, 9999px, 9px, 0); transform: skew(0.12deg); }
          20% { clip: rect(21px, 9999px, 66px, 0); transform: skew(0.9deg); }
          25% { clip: rect(96px, 9999px, 7px, 0); transform: skew(0.75deg); }
          30% { clip: rect(47px, 9999px, 12px, 0); transform: skew(0.38deg); }
          35% { clip: rect(4px, 9999px, 43px, 0); transform: skew(0.6deg); }
          40% { clip: rect(61px, 9999px, 54px, 0); transform: skew(0.1deg); }
          45% { clip: rect(31px, 9999px, 16px, 0); transform: skew(0.2deg); }
          50% { clip: rect(55px, 9999px, 78px, 0); transform: skew(0.96deg); }
          55% { clip: rect(27px, 9999px, 14px, 0); transform: skew(0.04deg); }
          60% { clip: rect(81px, 9999px, 65px, 0); transform: skew(0.32deg); }
          65% { clip: rect(3px, 9999px, 94px, 0); transform: skew(0.3deg); }
          70% { clip: rect(63px, 9999px, 2px, 0); transform: skew(0.92deg); }
          75% { clip: rect(17px, 9999px, 35px, 0); transform: skew(0.16deg); }
          80% { clip: rect(86px, 9999px, 83px, 0); transform: skew(0.26deg); }
          85% { clip: rect(32px, 9999px, 73px, 0); transform: skew(0.39deg); }
          90% { clip: rect(4px, 9999px, 50px, 0); transform: skew(0.66deg); }
          95% { clip: rect(85px, 9999px, 23px, 0); transform: skew(0.79deg); }
          100% { clip: rect(54px, 9999px, 48px, 0); transform: skew(0.5deg); }
        }

        @keyframes glitch-anim-2 {
          0% { clip: rect(25px, 9999px, 88px, 0); transform: skew(0.94deg); }
          5% { clip: rect(43px, 9999px, 98px, 0); transform: skew(0.76deg); }
          10% { clip: rect(20px, 9999px, 16px, 0); transform: skew(0.57deg); }
          15% { clip: rect(98px, 9999px, 4px, 0); transform: skew(0.85deg); }
          20% { clip: rect(49px, 9999px, 85px, 0); transform: skew(0.36deg); }
          25% { clip: rect(11px, 9999px, 68px, 0); transform: skew(0.15deg); }
          30% { clip: rect(66px, 9999px, 92px, 0); transform: skew(0.03deg); }
          35% { clip: rect(3px, 9999px, 24px, 0); transform: skew(0.7deg); }
          40% { clip: rect(69px, 9999px, 57px, 0); transform: skew(0.51deg); }
          45% { clip: rect(95px, 9999px, 12px, 0); transform: skew(0.19deg); }
          50% { clip: rect(31px, 9999px, 63px, 0); transform: skew(0.27deg); }
          55% { clip: rect(74px, 9999px, 4px, 0); transform: skew(0.55deg); }
          60% { clip: rect(6px, 9999px, 90px, 0); transform: skew(0.2deg); }
          65% { clip: rect(57px, 9999px, 75px, 0); transform: skew(0.43deg); }
          70% { clip: rect(82px, 9999px, 52px, 0); transform: skew(0.08deg); }
          75% { clip: rect(14px, 9999px, 46px, 0); transform: skew(0.67deg); }
          80% { clip: rect(59px, 9999px, 21px, 0); transform: skew(0.34deg); }
          85% { clip: rect(2px, 9999px, 51px, 0); transform: skew(0.61deg); }
          90% { clip: rect(67px, 9999px, 29px, 0); transform: skew(0.48deg); }
          95% { clip: rect(9px, 9999px, 83px, 0); transform: skew(0.73deg); }
          100% { clip: rect(28px, 9999px, 10px, 0); transform: skew(0.25deg); }
        }
      `}</style>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Main Title */}
            <div className="relative mb-2 group">
              <h1 
                className={`text-6xl md:text-8xl tracking-tighter glitch-text ${!isStabilized ? 'glitch-active' : ''}`} 
                data-text={text}
              >
                {text}
              </h1>
              
              {/* Stabilized Neon Glow Layer (Only visible after stabilization) */}
              <motion.div 
                className="absolute inset-0 text-kick-green blur-md select-none pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: isStabilized ? 0.8 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {text}
              </motion.div>

              {/* Light Streak Passing Through */}
              {isStabilized && (
                <motion.div
                  initial={{ left: '-20%', opacity: 0 }}
                  animate={{ left: '120%', opacity: [0, 1, 0] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity, 
                    repeatDelay: 3, 
                    ease: "easeInOut" 
                  }}
                  className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 pointer-events-none mix-blend-overlay"
                />
              )}
            </div>

            {/* Subtext */}
            {subText && (
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: isStabilized ? 1 : 0, y: isStabilized ? 0 : 20 }}
                 transition={{ duration: 0.5, delay: 0.2 }}
                 className="flex items-center gap-3 mt-4"
               >
                 <div className="h-px w-8 bg-kick-green/50"></div>
                 <span className="font-mono text-kick-green text-xl tracking-widest uppercase font-bold">
                   {subText}
                 </span>
                 <div className="h-px w-8 bg-kick-green/50"></div>
               </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GlitchText;