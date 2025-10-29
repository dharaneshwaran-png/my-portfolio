import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col-reverse md:flex-row items-center justify-center text-center md:text-left py-20 z-10"
      >
        <div className="md:w-3/5 md:pr-12 mt-10 md:mt-0">
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight tracking-tighter"
          >
            Hi, I'm <span className="text-green-600 dark:text-green-500">Dharaneshwaran S.K</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8">
            Building Digital Experiences with Code and Creativity.
          </motion.p>
          <motion.div variants={itemVariants}>
            <a
              href="#contact"
              className="inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-green-500/30 hover:bg-green-700 transition-all transform hover:scale-105"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0, 0.71, 0.2, 1.01] }}
          className="md:w-2/5 flex justify-center relative"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <motion.div 
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full blur-2xl opacity-50 dark:opacity-40" 
            />
            <div className="w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white/20">
              <img
                src="https://placehold.co/400x400/22c55e/FFFFFF/png?text=SKD"
                alt="SK Dharaneshwaran"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;