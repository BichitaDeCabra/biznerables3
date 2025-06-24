import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';

function NosotrosPage() {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-20 pt-32 min-h-screen"
    >
      <h1 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten mb-12 text-center">
        {t('nosotrosPageTitle')}
      </h1>
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-xl handdrawn-border">
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Somos un equipo apasionado por el emprendimiento con propósito. Creemos que los negocios pueden ser una fuerza para el bien, y que la autenticidad y la estrategia van de la mano.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          En Biznerables, encontrarás una comunidad que entiende tus luchas y celebra tus victorias. Compartimos conocimiento, experiencias y, sobre todo, un espacio seguro para crecer.
        </p>
        <img 
          className="w-full h-auto object-cover rounded-lg shadow-md my-8"
          alt="Equipo de Biznerables sonriendo y colaborando en un ambiente creativo"
         src="https://images.unsplash.com/photo-1585913161203-695a3ac93b33" />
        <p className="text-lg text-gray-700 leading-relaxed">
          Nuestra misión es simple: ayudarte a construir un negocio que ames, que sea rentable y que refleje quién eres. ¡Bienvenido/a a la familia Biznerable!
        </p>
      </div>
    </motion.div>
  );
}

export default NosotrosPage;