import React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Heart, Users, Brain, Edit3, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function HeroSection() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const doodleVariants = {
    initial: { opacity: 0, scale: 0.5, rotate: -45 },
    animate: { 
      opacity: 1, 
      scale: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 260, damping: 20, delay: 0.5 }
    },
  };

  return (
    <section className="relative min-h-[calc(100vh-88px)] mt-[88px] flex items-center justify-center overflow-hidden bg-bizn-cream doodle-bg-light">
      {/* Decorative Doodles - more dynamic and playful */}
      <motion.div variants={doodleVariants} initial="initial" animate="animate" className="absolute top-[15%] left-[10%] w-16 h-16 text-bizn-purple opacity-70">
        <Zap className="w-full h-full transform rotate-[15deg]" strokeWidth={1.5} />
      </motion.div>
      <motion.div variants={doodleVariants} initial="initial" animate="animate" className="absolute bottom-[15%] right-[12%] w-20 h-20 text-bizn-teal opacity-70">
        <Edit3 className="w-full h-full transform rotate-[-10deg]" strokeWidth={1.5} />
      </motion.div>
      <motion.div variants={doodleVariants} initial="initial" animate="animate" className="absolute top-[20%] right-[20%] w-12 h-12 text-bizn-coral opacity-60">
        <Heart className="w-full h-full transform rotate-[5deg]" strokeWidth={1.5}/>
      </motion.div>
       <motion.div variants={doodleVariants} initial="initial" animate="animate" className="absolute bottom-[25%] left-[22%] w-12 h-12 text-bizn-sky opacity-60">
        <Brain className="w-full h-full transform rotate-[-15deg]" strokeWidth={1.5}/>
      </motion.div>

      <div className="container mx-auto px-4 py-16 sm:py-24 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness:100 }}
            className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border-2 border-bizn-black mb-8 shadow-[3px_3px_0px_hsl(var(--bizn-black))]"
          >
            <Heart className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-bizn-black tracking-wide">Emprendimiento con Alma</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, type: "spring", stiffness: 80 }}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6"
          >
            <span className="block font-handwritten text-bizn-black text-shadow-bold">
              {t('heroTitleNew')}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-lg sm:text-xl text-bizn-black/80 mb-10"
          >
            {t('heroSubtitleNew')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center"
          >
            <Button
              onClick={() => handleNavigation('/historias-reales')}
              className="btn-doodle cta-button text-sm sm:text-base px-6 py-3.5 group"
            >
              {t('heroButtonHistorias')}
              <Users className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-wiggle" />
            </Button>
            
            <Button
              onClick={() => handleNavigation('/ai-biz-blades')}
              className="btn-doodle-secondary cta-button text-sm sm:text-base px-6 py-3.5 group"
            >
              {t('heroButtonAI')}
              <Brain className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-pulse" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}