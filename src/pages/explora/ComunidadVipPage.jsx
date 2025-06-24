import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Users, Sparkles } from 'lucide-react';

function ComunidadVipPage() {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-20 pt-32 min-h-screen"
    >
      <div className="text-center mb-12">
        <Sparkles className="w-16 h-16 text-bizn-terracotta mx-auto mb-4 animate-bounce-slow"/>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten">{t('comunidadVipPageTitle')}</h1>
      </div>
      <p className="text-xl text-center text-gray-600 max-w-2xl mx-auto">
        Un espacio exclusivo para miembros con contenido premium, sesiones de Q&A y mucho más. ¡Estamos preparando algo especial!
      </p>
       <div className="mt-12 flex justify-center">
         <img 
          className="w-full max-w-lg h-auto object-contain rounded-lg"
          alt="Ilustración de un grupo de personas conectadas en una comunidad VIP"
         src="https://images.unsplash.com/photo-1575727310029-c4bc7e271df4" />
      </div>
    </motion.div>
  );
}

export default ComunidadVipPage;