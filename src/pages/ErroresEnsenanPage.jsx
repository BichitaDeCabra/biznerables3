import React, { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { AlertTriangle, Edit3, HeartCrack, DollarSign, PackageX, ArrowRight } from 'lucide-react';

const dummyErrors = [
  { id: 1, title: "Ignoré las señales de burnout y terminé odiando mi proyecto", type: "emocional", lesson: "Escuchar a tu cuerpo es tan importante como escuchar a tus clientes.", image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a" },
  { id: 2, title: "Invertí demasiado en marketing antes de validar el producto", type: "financiero", lesson: "No gastes en atraer gente si no tienes algo sólido que ofrecer.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f" },
  { id: 3, title: "Me enamoré de la 'solución perfecta' y no del problema real", type: "de producto", lesson: "La solución más brillante no sirve si no resuelve una necesidad genuina.", image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952" },
];

const errorTypeMap = (t) => ({
  emocional: { label: t('erroresTagEmocional'), icon: HeartCrack, color: 'text-primary', bgColor: 'bg-primary/10', borderColor: 'border-primary/50' },
  financiero: { label: t('erroresTagFinanciero'), icon: DollarSign, color: 'text-secondary', bgColor: 'bg-secondary/10', borderColor: 'border-secondary/50' },
  'de producto': { label: t('erroresTagProducto'), icon: PackageX, color: 'text-accent', bgColor: 'bg-accent/10', borderColor: 'border-accent/50' },
});


function ErroresEnsenanPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [errorData, setErrorData] = useState({ name: '', errorTitle: '', errorStory: '', lessonLearned: '', errorType: 'emocional' });

  const typeConfig = errorTypeMap(t);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setErrorData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!errorData.errorTitle || !errorData.errorStory || !errorData.lessonLearned) {
      toast({ title: "Por favor, completa los campos principales del error.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Error compartido:", errorData);
    toast({ title: t('toastFormSuccess'), duration: 3000 });
    setIsFormOpen(false);
    setErrorData({ name: '', errorTitle: '', errorStory: '', lessonLearned: '', errorType: 'emocional' });
  };
  
  const handleReadMore = () => {
    toast({ title: t('toastFeatureNotImplemented'), duration: 3000 });
  };

  const cardVariants = {
    initial: { opacity: 0, y: 20, rotate: 1 },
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
        <motion.div initial={{ scale:0, rotate: 180}} animate={{ scale:1, rotate:0 }} transition={{delay:0.2, type:"spring", stiffness:150}}>
         <AlertTriangle className="w-16 h-16 sm:w-20 sm:h-20 text-bizn-sage mx-auto mb-4" />
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten text-shadow-bold">
          {t('erroresEnsenanPageTitle')}
        </h1>
        <p className="text-lg sm:text-xl text-bizn-black/70 mt-4 max-w-2xl mx-auto">{t('erroresEnsenanSubTitle')}</p>
      </div>

      <div className="mb-16 text-center">
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="cta-button btn-doodle text-base group">
              {t('erroresEnsenanCTAForm')}
              <Edit3 className="ml-2 w-5 h-5 group-hover:animate-pulse" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg handdrawn-outline bg-bizn-cream border-3 border-bizn-black shadow-[5px_5px_0px_hsl(var(--bizn-black))]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-bizn-black font-handwritten text-center">{t('erroresEnsenanCTAForm')}</DialogTitle>
              <DialogDescription className="text-center text-bizn-black/70 mt-1">
                Compartir nuestros errores nos hace más fuertes y sabios. ¡Tu experiencia cuenta!
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleFormSubmit} className="space-y-3.5 mt-4">
              <Input name="name" value={errorData.name} onChange={handleInputChange} placeholder="Tu nombre (opcional)" className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Input name="errorTitle" value={errorData.errorTitle} onChange={handleInputChange} placeholder="Título de tu error" className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Textarea name="errorStory" value={errorData.errorStory} onChange={handleInputChange} placeholder="Cuéntanos qué pasó..." rows={4} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Textarea name="lessonLearned" value={errorData.lessonLearned} onChange={handleInputChange} placeholder="¿Qué aprendiste de esto?" rows={3} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <div>
                <label htmlFor="errorType" className="block text-sm font-medium text-bizn-black/80 mb-1">Tipo de Error</label>
                <select id="errorType" name="errorType" value={errorData.errorType} onChange={handleInputChange} className="w-full p-2.5 border-2 border-bizn-black/30 rounded-sm focus:border-bizn-black focus:ring-bizn-black bg-white text-sm">
                  {Object.keys(typeConfig).map(key => (
                    <option key={key} value={key}>{typeConfig[key].label}</option>
                  ))}
                </select>
              </div>
              <DialogFooter>
                <Button type="submit" className="cta-button btn-doodle w-full sm:w-auto">Compartir Error</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {dummyErrors.map((error, index) => {
          const config = typeConfig[error.type] || typeConfig.emocional;
          const Icon = config.icon;
          return (
            <motion.div
              key={error.id}
              custom={index}
              variants={cardVariants}
              initial="initial"
              animate="animate"
              className="bg-white rounded-lg overflow-hidden flex flex-col handdrawn-outline"
            >
              <div className="h-56 w-full overflow-hidden">
                <img  className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105" alt={`Ilustración doodle para el error: ${error.title}`} src="https://images.unsplash.com/photo-1613235527838-b60547b64ee6" />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-grow">
                <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold mb-3 self-start ${config.bgColor} ${config.color} border ${config.borderColor}`}>
                  <Icon className="w-3.5 h-3.5 mr-1.5" />
                  {config.label}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-bizn-black font-handwritten mb-2">{error.title}</h2>
                <p className="text-bizn-black/80 leading-relaxed mb-1 text-sm"><span className="font-semibold">Lección aprendida:</span></p>
                <p className="text-bizn-black/70 leading-relaxed mb-4 flex-grow text-sm italic">"{error.lesson}"</p>
                <Button onClick={handleReadMore} className="cta-button btn-doodle-secondary text-xs py-1.5 px-3 mt-auto self-start group">
                  Leer más <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"/>
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default ErroresEnsenanPage;