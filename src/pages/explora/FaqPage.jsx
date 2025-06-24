import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';

function FaqPage() {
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
        <HelpCircle className="w-16 h-16 text-bizn-sage mx-auto mb-4 animate-wiggle"/>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten">{t('faqPageTitle')}</h1>
      </div>
      <p className="text-xl text-center text-gray-600 max-w-2xl mx-auto">
        ¿Tienes preguntas? ¡Tenemos respuestas! Estamos recopilando las más frecuentes para ti. ¡Vuelve pronto!
      </p>
      <div className="mt-12 flex justify-center">
         <img 
          className="w-full max-w-sm h-auto object-contain rounded-lg"
          alt="Ilustración de signos de interrogación y respuestas"
         src="https://images.unsplash.com/photo-1583512246035-e87eac19acbd" />
      </div>
    </motion.div>
  );
}

export default FaqPage;