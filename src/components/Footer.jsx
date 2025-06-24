import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Heart, Coffee, Smile } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-bizn-black text-white py-12 border-t-4 border-primary">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -3 }}
            className="flex items-center justify-center space-x-2 mb-8"
          >
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center transform -rotate-6">
              <Smile className="w-6 h-6 text-white" />
            </div>
            <span className="text-3xl font-bold font-handwritten text-white">
              Biznerables
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-1.5 text-gray-300 font-handwritten text-xl"
          >
            <span>{t('footerSignature')}</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0,5,0,-5,0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart className="w-5 h-5 text-primary" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -3, 0], rotate: [0, -5, 0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            >
              <Coffee className="w-5 h-5 text-bizn-terracotta" />
            </motion.div>
          </motion.div>

          <div className="mt-10 pt-8 border-t border-gray-700">
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Biznerables. Todos los derechos reservados. Plataforma para emprendedores con estrategia y corazón.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}