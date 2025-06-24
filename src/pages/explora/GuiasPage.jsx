import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

function GuiasPage() {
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
        <BookOpen className="w-16 h-16 text-bizn-sky mx-auto mb-4 animate-bounce-slow"/>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten">{t('guiasPageTitle')}</h1>
      </div>
      <p className="text-xl text-center text-gray-600 max-w-2xl mx-auto">
        Aquí encontrarás guías paso a paso para navegar los desafíos del emprendimiento. ¡Próximamente!
      </p>
      <div className="mt-12 flex justify-center">
        <img 
          className="w-full max-w-lg h-auto object-contain rounded-lg"
          alt="Ilustración de una persona leyendo una guía o libro abierto"
         src="https://images.unsplash.com/photo-1608924066819-930edc42986a" />
      </div>
    </motion.div>
  );
}

export default GuiasPage;