import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Baby, Rocket } from 'lucide-react';

function BiznatalidadPage() {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="container mx-auto px-4 py-20 pt-32 min-h-screen flex flex-col items-center justify-center text-center bg-bizn-purple/10 chaos-pattern-subtle"
    >
      <motion.div initial={{ scale:0, rotate: -180}} animate={{ scale:1, rotate:0 }} transition={{delay:0.2, type:"spring", stiffness:150}}>
        <Baby className="w-20 h-20 sm:w-24 sm:h-24 text-bizn-purple mb-8" />
      </motion.div>
      <h1 className="text-4xl md:text-5xl font-bold text-bizn-black font-handwritten mb-6 text-shadow-bold">
        {t('biznatalidad')}
      </h1>
      <p className="text-lg sm:text-xl text-bizn-black/70 max-w-2xl mx-auto leading-relaxed mb-4">
        {t('encontrarBiznatalidadText')}
      </p>
      <motion.p 
        initial={{opacity:0, y:10}} 
        animate={{opacity:1, y:0}} 
        transition={{delay:0.4, duration:0.5}}
        className="text-2xl font-handwritten text-primary flex items-center justify-center"
      >
        <Rocket className="w-6 h-6 mr-2 animate-subtle-float" /> ¡Estamos cocinando algo especial! Vuelve pronto.
      </motion.p>
      <motion.div 
        initial={{opacity:0, scale:0.8, y:20}} 
        animate={{opacity:1, scale:1, y:0}} 
        transition={{delay:0.6, type:"spring", stiffness:100}}
        className="mt-12"
      >
      <img  
        className="w-full max-w-sm sm:max-w-md opacity-80 rounded-lg handdrawn-outline"
        alt="Ilustración estilo doodle de un bebé jugando con bloques de construcción y un cohete"
       src="https://images.unsplash.com/photo-1533546311959-f6d7090f2a75" />
      </motion.div>
    </motion.div>
  );
}

export default BiznatalidadPage;