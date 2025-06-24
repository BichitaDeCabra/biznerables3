import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

function RecursosPage() {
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
        <Download className="w-16 h-16 text-bizn-coral mx-auto mb-4 animate-wiggle"/>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten">{t('recursosPageTitle')}</h1>
      </div>
      <p className="text-xl text-center text-gray-600 max-w-2xl mx-auto">
        Plantillas, checklists y herramientas listas para usar que te ahorrarán tiempo y esfuerzo. ¡Muy pronto!
      </p>
      <div className="mt-12 flex justify-center">
         <img 
          className="w-full max-w-md h-auto object-contain rounded-lg"
          alt="Ilustración de herramientas y recursos como plantillas y checklists"
         src="https://images.unsplash.com/photo-1557290160-6afe03a710ff" />
      </div>
    </motion.div>
  );
}

export default RecursosPage;