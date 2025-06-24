import React, { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea'; 
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { BookText, Edit3, UserCircle2, ArrowRight } from 'lucide-react';

const dummyStories = [
  { id: 1, author: "Ana Pérez", title: "Mi primer gran fracaso y cómo me levanté", date: "2025-05-15", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330", excerpt: "Creí que lo tenía todo bajo control, hasta que el mercado cambió y mi producto estrella se desplomó. Fue duro, pero aprendí más en esos 6 meses que en 3 años de 'éxito'..." },
  { id: 2, author: "Carlos López", title: "El burnout silencioso que casi me cuesta el negocio (y la salud)", date: "2025-06-01", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e", excerpt: "Nadie hablaba de esto. Todos mostraban sus logros, mientras yo me sentía vacío por dentro. Hasta que un día mi cuerpo dijo basta. Esta es mi historia de cómo recuperé el timón." },
  { id: 3, author: "Laura Gómez", title: "De la idea al primer cliente: un viaje de dudas y pequeñas victorias", date: "2025-06-10", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb", excerpt: "Emprender sola fue un desafío constante. Dudas, miedos, pero también esa chispa de ver cómo algo que nació en mi cabeza empezaba a tomar forma y ayudar a otros." },
];

function HistoriasRealesPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', storyTitle: '', story: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitStory = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.storyTitle || !formData.story) {
      toast({ title: "Por favor, completa todos los campos.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Historia enviada:", formData);
    toast({ title: t('toastFormSuccess'), duration: 3000 });
    setIsFormOpen(false);
    setFormData({ name: '', email: '', storyTitle: '', story: '' }); 
  };

  const handleReadMore = () => {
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
         <BookText className="w-16 h-16 sm:w-20 sm:h-20 text-primary mx-auto mb-4" />
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten text-shadow-bold">
          {t('historiasRealesPageTitle')}
        </h1>
        <p className="text-lg sm:text-xl text-bizn-black/70 mt-4 max-w-2xl mx-auto">{t('historiasRealesSubTitle')}</p>
      </div>

      <div className="mb-16 text-center">
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="cta-button btn-doodle text-base group">
              {t('historiasRealesCTAForm')}
              <Edit3 className="ml-2 w-5 h-5 group-hover:animate-pulse" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg handdrawn-outline bg-bizn-cream border-3 border-bizn-black shadow-[5px_5px_0px_hsl(var(--bizn-black))]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-bizn-black font-handwritten text-center">{t('historiasRealesCTAForm')}</DialogTitle>
              <DialogDescription className="text-center text-bizn-black/70 mt-1">
                Comparte tu experiencia, tus aprendizajes, tus momentos difíciles y tus victorias. Tu historia puede inspirar a otros.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmitStory} className="space-y-4 mt-4">
              <Input id="name" name="name" type="text" value={formData.name} onChange={handleInputChange} placeholder="Ej: Ana Biznerable" className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder={t('emailPlaceholder')} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Input id="storyTitle" name="storyTitle" type="text" value={formData.storyTitle} onChange={handleInputChange} placeholder="Ej: Cómo superé el miedo a vender" className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Textarea id="story" name="story" value={formData.story} onChange={handleInputChange} rows={5} placeholder="Cuenta tu experiencia aquí..." className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <DialogFooter>
                <Button type="submit" className="cta-button btn-doodle w-full sm:w-auto">{t('subscribeButton')}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {dummyStories.map((story, index) => (
          <motion.div
            key={story.id}
            custom={index}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            className="bg-white rounded-lg overflow-hidden flex flex-col handdrawn-outline"
          >
            <div className="h-56 w-full overflow-hidden">
            <img  
              className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
              alt={`Retrato ilustrado de ${story.author} en estilo doodle`}
             src="https://images.unsplash.com/photo-1637906344556-3fb158de153a" />
            </div>
            <div className="p-5 sm:p-6 flex flex-col flex-grow">
              <div className="flex items-center text-xs text-bizn-black/60 mb-2">
                <UserCircle2 className="w-4 h-4 mr-1.5 text-secondary" />
                <span>{story.author}</span>
                <span className="mx-1.5">•</span>
                <span>{story.date}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-bizn-black font-handwritten mb-2.5">{story.title}</h2>
              <p className="text-bizn-black/70 leading-relaxed mb-5 flex-grow text-sm">{story.excerpt}</p>
              <Button onClick={handleReadMore} className="cta-button btn-doodle-secondary self-start mt-auto text-xs py-1.5 px-3 group">
                Leer más <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"/>
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default HistoriasRealesPage;