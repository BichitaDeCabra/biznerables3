import React, { useState } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { NewsletterModal } from '@/components/NewsletterModal';
import { useToast } from '@/components/ui/use-toast';
import { GlobalSearch } from '@/components/GlobalSearch';
import { BookText, Brain, Zap, Baby, Heart, Edit3, Coffee, MessageCircle, CheckSquare, Search as SearchIcon } from 'lucide-react';

const SectionCard = ({ icon, title, text, ctaText, ctaPath, ctaAction, disabled = false, ctaIcon, cardColor = 'bg-white' }) => {
  const IconComponent = icon;
  const CtaIconComponent = ctaIcon;
  const navigate = useNavigate();

  const handleClick = () => {
    if (disabled) return;
    if (ctaAction) {
      ctaAction();
    } else if (ctaPath) {
      navigate(ctaPath);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      viewport={{ once: true, amount: 0.2 }}
      className={`p-6 sm:p-8 rounded-lg shadow-[5px_5px_0px_hsl(var(--bizn-black))] border-3 border-bizn-black flex flex-col items-center text-center ${cardColor} ${disabled ? 'opacity-60' : 'hover:shadow-[7px_7px_0px_hsl(var(--bizn-black))] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all'}`}
    >
      <motion.div 
        whileHover={{ scale: 1.15, rotate: 5 }}
        className="mb-5 p-3 bg-bizn-black rounded-full inline-block"
      >
        <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
      </motion.div>
      <h3 className="text-2xl sm:text-3xl font-bold font-handwritten text-bizn-black mb-3">{title}</h3>
      <p className="text-bizn-black/80 leading-relaxed mb-6 text-sm sm:text-base flex-grow">{text}</p>
      <Button
        onClick={handleClick}
        className={`cta-button btn-doodle w-full sm:w-auto text-sm ${disabled ? 'opacity-70 cursor-not-allowed !bg-gray-400 !text-gray-700 !border-gray-500 !shadow-[3px_3px_0px_hsl(var(--bizn-black))]' : ''}`}
        disabled={disabled}
      >
        {ctaText}
        {CtaIconComponent && <CtaIconComponent className="ml-2 w-4 h-4" />}
      </Button>
    </motion.div>
  );
};

function HomePage() {
  const { t } = useLanguage();
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const { toast } = useToast();

  const queVasAEncontrarItems = [
    { id: 'historias', icon: BookText, titleKey: 'encontrarHistoriasTitle', textKey: 'encontrarHistoriasText', ctaKey: 'encontrarHistoriasCTA', path: '/historias-reales', ctaIcon: Edit3, cardColor: 'bg-bizn-sky/20' },
    { id: 'bizterapias', icon: Brain, titleKey: 'encontrarBizterapiasTitle', textKey: 'encontrarBizterapiasText', ctaKey: 'encontrarBizterapiasCTA', path: '/bizterapias', ctaIcon: MessageCircle, cardColor: 'bg-bizn-coral/20' },
    { id: 'aibizblades', icon: Zap, titleKey: 'encontrarAIBizBladesTitle', textKey: 'encontrarAIBizBladesText', ctaKey: 'encontrarAIBizBladesCTA', path: '/ai-biz-blades', ctaIcon: CheckSquare, cardColor: 'bg-bizn-sage/20' },
    { id: 'biznatalidad', icon: Baby, titleKey: 'encontrarBiznatalidadTitle', textKey: 'encontrarBiznatalidadText', ctaKey: 'encontrarBiznatalidadCTA', path: '/biznatalidad', disabled: true, ctaIcon: Baby, cardColor: 'bg-bizn-purple/10' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />

      <section id="global-search-home" className="section-spacing bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring" }}
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col items-center justify-center p-6 sm:p-8 bg-bizn-cream rounded-lg handdrawn-outline"
          >
            <SearchIcon className="w-12 h-12 text-primary mx-auto mb-4 animate-subtle-float" />
            <h2 className="text-3xl sm:text-4xl font-bold text-bizn-black font-handwritten mb-6 text-center">
              {t('homeSearchTitle')}
            </h2>
            <GlobalSearch />
            <p className="text-xs text-bizn-black/60 mt-3 text-center">{t('homeSearchSubtext')}</p>
          </motion.div>
        </div>
      </section>

      <section id="que-es-biznerables" className="section-spacing bg-bizn-cream chaos-pattern-subtle">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center max-w-3xl mx-auto p-6 sm:p-8 bg-white rounded-lg handdrawn-outline"
          >
            <Heart className="w-16 h-16 text-primary mx-auto mb-6 animate-subtle-float" />
            <h2 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten mb-6">
              {t('queEsBiznerablesTitle')}
            </h2>
            <p className="text-lg sm:text-xl text-bizn-black/80 leading-relaxed">
              {t('queEsBiznerablesText')}
            </p>
          </motion.div>
        </div>
      </section>

      <section id="porque-lo-hacemos" className="section-spacing bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center max-w-3xl mx-auto p-6 sm:p-8 bg-bizn-sky/10 rounded-lg handdrawn-outline"
          >
            <Zap className="w-16 h-16 text-accent mx-auto mb-6 animate-subtle-float" />
            <h2 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten mb-6">
              {t('porqueLoHacemosTitle')}
            </h2>
            <p className="text-lg sm:text-xl text-bizn-black/80 leading-relaxed">
              {t('porqueLoHacemosText')}
            </p>
          </motion.div>
        </div>
      </section>
      
      <section id="como-nace-biznerables" className="section-spacing bg-bizn-beige chaos-pattern-subtle">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center max-w-3xl mx-auto p-6 sm:p-8 bg-white rounded-lg handdrawn-outline"
          >
            <Coffee className="w-16 h-16 text-bizn-terracotta mx-auto mb-6 animate-subtle-float" />
            <h2 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten mb-6">
              {t('comoNaceBiznerablesTitle')}
            </h2>
            <p className="text-lg sm:text-xl text-bizn-black/70 leading-relaxed italic">
              "{t('comoNaceBiznerablesText')}"
            </p>
          </motion.div>
        </div>
      </section>

      <section id="que-vas-a-encontrar" className="section-spacing bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten">
              {t('queVasAEncontrarAquiTitle')}
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {queVasAEncontrarItems.map(item => (
              <SectionCard
                key={item.id}
                icon={item.icon}
                title={t(item.titleKey)}
                text={t(item.textKey)}
                ctaText={t(item.ctaKey)}
                ctaPath={item.path}
                disabled={item.disabled}
                ctaIcon={item.ctaIcon}
                cardColor={item.cardColor}
              />
            ))}
          </div>
        </div>
      </section>
      
      <NewsletterModal 
        open={isNewsletterOpen} 
        onOpenChange={setIsNewsletterOpen} 
      />
    </motion.div>
  );
}

export default HomePage;