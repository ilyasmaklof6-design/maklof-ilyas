import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Activity, Globe, Wifi } from 'lucide-react';

interface BroadcastUIProps {
  show: boolean;
}

const BroadcastUI: React.FC<BroadcastUIProps> = ({ show }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 2 // Wait for main glitch to settle
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (!show) return null;

  return (
    <motion.div 
      className="absolute inset-0 pointer-events-none p-6 md:p-12 flex flex-col justify-between z-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Top Bar */}
      <div className="flex justify-between items-start">
        <motion.div variants={itemVariants} className="flex gap-4 items-center">
            <div className="bg-red-600/20 border border-red-500/50 px-3 py-1 rounded flex items-center gap-2 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse-fast"></div>
                <span className="text-red-500 font-mono text-xs font-bold tracking-wider">OFFLINE > STARTING</span>
            </div>
            <div className="hidden md:flex flex-col font-mono text-xs text-gray-500">
                <span>BITRATE: 6000 KBPS</span>
                <span>RES: 1080P 60FPS</span>
            </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col items-end">
             <div className="flex items-center gap-2 text-kick-green font-mono text-xs mb-1">
                <Globe size={14} />
                <span>SERVER: US-EAST-VA</span>
             </div>
             <div className="w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                    className="h-full bg-kick-green shadow-[0_0_10px_#53FC18]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                />
             </div>
        </motion.div>
      </div>

      {/* Decorative center reticle */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.5 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/10 rounded-full flex items-center justify-center"
      >
        <div className="w-[80%] h-[80%] border border-white/5 rounded-full border-dashed animate-[spin_60s_linear_infinite]" />
      </motion.div>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end">
        <motion.div variants={itemVariants} className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-white/60 font-mono text-sm">
                <Activity size={16} className="text-kick-green" />
                <span>SYSTEM STATUS: <span className="text-white">OPTIMAL</span></span>
            </div>
            <div className="text-xs text-gray-600 font-mono">
                ID: 884-299-102
            </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center gap-4">
             {/* Social / Info Badges */}
             <div className="group flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                 <Radio size={16} className="text-gray-400 group-hover:text-kick-green transition-colors" />
                 <span className="font-mono text-xs text-gray-300 font-bold">CHAT CONNECTING...</span>
             </div>
             <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center">
                 <Wifi size={20} className="text-kick-green animate-pulse" />
             </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default BroadcastUI;