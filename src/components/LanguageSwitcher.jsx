import React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <motion.div
      whileHover={{ scale: 1.1, rotate:2 }}
      whileTap={{ scale: 0.9 }}
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleLanguage}
        className="font-semibold text-sm text-bizn-black hover:bg-bizn-sky/30 hover:text-bizn-black flex items-center"
      >
        <Globe className="w-4 h-4 mr-1.5"/>
        {language === 'es' ? 'EN' : 'ES'}
      </Button>
    </motion.div>
  );
}