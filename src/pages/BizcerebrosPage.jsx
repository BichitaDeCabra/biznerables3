import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Palette, CheckCircle, XCircle, Sparkles, ArrowRight } from 'lucide-react';

const dummyAnalyses = [
  { id: 1, title: "El Storytelling de 'Patagonia': ¿Autenticidad o Greenwashing?", emociona: "Conexión con valores, transparencia en procesos.", manipula: "Posible simplificación excesiva de problemas complejos.", image: "https://images.unsplash.com/photo-1604176359069-975dd57c7999" },
  { id: 2, title: "UX Emocional en Apps de Meditación: Calm vs Headspace", emociona: "Uso de colores, sonidos y microinteracciones que generan paz.", manipula: "Notificaciones que pueden generar FOMO o ansiedad por 'no meditar'.", image: "https://images.unsplash.com/photo-1590650046871-92c887180603" },
  { id: 3, title: "Campañas Virales con Causa: ¿Impacto Real o Marketing de Oportunidad?", emociona: "Movilización masiva, generación de conciencia.", manipula: "Apropiación de narrativas sin compromiso a largo plazo.", image: "https://images.unsplash.com/photo-1516235240490-88721bd330cc" },
];

function BizcerebrosPage() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleViewAnalysis = () => {
    toast({ title: t('toastFeatureNotImplemented'), duration: 3000 });
  };

  const cardVariants = {
    initial: { opacity: 0, y: 20, rotate: -1 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: { delay: i * 0.1, type: "spring", stiffness: 100 },
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-20 pt-32 min-h-screen bg-bizn-cream chaos-pattern-subtle"
    >
      <div className="text-center mb-12 sm:mb-16">
         <motion.div initial={{ scale:0, rotate: -180}} animate={{ scale:1, rotate:0 }} transition={{delay:0.2, type:"spring", stiffness:150}}>
           <Palette className="w-16 h-16 sm:w-20 sm:h-20 text-bizn-purple mx-auto mb-4" />
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten text-shadow-bold">
          {t('bizcerebrosPageTitle')}
        </h1>
        <p className="text-lg sm:text-xl text-bizn-black/70 mt-4 max-w-2xl mx-auto">{t('bizcerebrosSubTitle')}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {dummyAnalyses.map((analysis, index) => (
          <motion.div
            key={analysis.id}
            custom={index}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            className="bg-white rounded-lg overflow-hidden flex flex-col handdrawn-outline"
          >
            <div className="h-56 w-full overflow-hidden">
            <img  className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105" alt={`Ilustración doodle para el análisis: ${analysis.title}`} src="https://images.unsplash.com/photo-1677442135131-4d7c123aef1c" />
            </div>
            <div className="p-5 sm:p-6 flex flex-col flex-grow">
              <h2 className="text-xl sm:text-2xl font-bold text-bizn-black font-handwritten mb-3.5">{analysis.title}</h2>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-start text-sm text-green-700">
                  <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-green-500" />
                  <div><span className="font-semibold">{t('bizcerebrosComparacionEmociona')}:</span> <span className="text-bizn-black/80">{analysis.emociona}</span></div>
                </div>
                <div className="flex items-start text-sm text-red-700">
                  <XCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-red-500" />
                  <div><span className="font-semibold">{t('bizcerebrosComparacionManipula')}:</span> <span className="text-bizn-black/80">{analysis.manipula}</span></div>
                </div>
              </div>
              
              <Button onClick={handleViewAnalysis} className="cta-button btn-doodle text-xs py-1.5 px-3 mt-auto self-start group">
                {t('bizcerebrosCTA')} <Sparkles className="ml-1.5 w-4 h-4 group-hover:animate-pulse" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default BizcerebrosPage;