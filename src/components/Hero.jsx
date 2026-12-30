import { Apple, Play, Users, MapPin, Radio } from "lucide-react";
import { motion } from "framer-motion";
import { openGooglePlay } from "../lib/links";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="hero" className="relative w-full min-h-screen flex flex-col justify-start md:justify-center items-start px-4 sm:px-6 md:px-20 overflow-hidden pointer-events-none pt-24 pb-4 md:py-20">
      
      {/* Floating App Data Cards */}
      <motion.div 
        initial={{ opacity: 0, x: -50, y: 20 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{ opacity: { duration: 1, delay: 0.5 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute top-28 left-4 md:top-32 md:left-16 bg-[#161616]/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl hidden lg:flex items-center gap-4 z-0"
      >
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
          <Users className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-[10px] text-white/50 uppercase tracking-widest mb-0.5">Active Convoy</p>
          <p className="text-sm font-bold text-white">12 Riders Synced</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 50, y: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, 15, 0] }}
        transition={{ opacity: { duration: 1, delay: 0.7 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
        className="absolute bottom-28 left-4 md:bottom-32 md:left-32 bg-[#161616]/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl hidden lg:flex items-center gap-4 z-20"
      >
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-[10px] text-white/50 uppercase tracking-widest mb-0.5">Route Integrity</p>
          <p className="text-sm font-bold text-white">100% On Course</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{ opacity: { duration: 1, delay: 0.9 }, y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 } }}
        className="absolute top-1/2 -translate-y-1/2 left-4 md:left-[50%] bg-[#161616]/80 backdrop-blur-md border border-white/5 p-4 rounded-2xl shadow-2xl hidden xl:flex items-center gap-4 z-20"
      >
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          <Radio className="w-5 h-5 text-white/70" />
        </div>
        <div>
          <p className="text-[10px] text-white/50 uppercase tracking-widest mb-0.5">Comms Status</p>
          <p className="text-sm font-bold text-white">Channel Open</p>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 w-full md:w-[55%] min-h-[82vh] md:min-h-0 flex flex-col justify-between md:block pointer-events-auto"
      >
        <div className="bg-[#0c0c0c]/85 md:bg-[#0c0c0c]/60 backdrop-blur-2xl md:backdrop-blur-3xl border border-white/10 rounded-3xl md:rounded-[3rem] p-6 sm:p-10 md:p-14 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85),_0_0_30px_rgba(255,255,255,0.02)] text-left relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-[80%] h-32 bg-white/5 blur-[80px] rounded-full group-hover:bg-white/10 transition-colors duration-700" />
          
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-[1.02] md:leading-[0.95] tracking-tight mb-4 md:mb-8 relative z-10 pb-1 md:pb-2"
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-300 mb-1.5 md:mb-2">Ride Together.</span>
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500">Arrive Together.</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-white/75 md:text-white/60 font-ui max-w-lg mb-7 md:mb-12 relative z-10 leading-relaxed"
          >
            The world's most intelligent group travel companion — built for riders who move as one across any terrain.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 sm:flex sm:flex-row gap-3 md:gap-4 justify-start relative z-10"
          >
            <button onClick={openGooglePlay} className="inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-white/5 border border-white/10 text-white hover:bg-white/10 h-12 md:h-14 px-4 sm:px-8 gap-2 sm:gap-3 hover:scale-105 active:scale-95 duration-300">
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0" />
              Google Play
            </button>
            <button onClick={() => alert("Coming Soon!")} className="inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-white text-black hover:bg-neutral-200 h-12 md:h-14 px-4 sm:px-8 gap-2 sm:gap-3 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 duration-300">
              <Apple className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0" />
              App Store
            </button>
          </motion.div>
        </div>

        <motion.div 
          variants={itemVariants}
          className="mt-6 md:mt-16 flex flex-col items-start gap-3 md:gap-4 opacity-60 w-full pl-4 md:pl-10 pb-4 md:pb-0"
        >
          <div className="w-[1px] h-16 md:h-20 bg-white/10 relative overflow-hidden">
            <motion.div 
              animate={{ 
                y: [0, 80],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 left-0 w-full h-10 bg-gradient-to-b from-transparent via-white to-transparent" 
            />
          </div>
          <span className="text-[10px] uppercase font-ui tracking-widest text-white/50">Scroll to ride</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
