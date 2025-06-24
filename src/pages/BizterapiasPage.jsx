import React, { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, MessageSquare, Send, ArrowRight, BookText, Edit3, UserCircle2, AlertTriangle, HeartCrack, DollarSign, PackageX, Palette, CheckCircle, XCircle, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

const dummyMainPosts = [
  { id: 1, title: "El Miedo al Éxito: Autosabotaje en el Emprendimiento", category: "Psicología Clínica", date: "2025-06-05", content: "Muchos emprendedores luchan con el síndrome del impostor, pero ¿qué pasa cuando el miedo real es al éxito? Exploramos cómo el autosabotaje puede frenar tu crecimiento y qué hacer al respecto...", image: "https://images.unsplash.com/photo-1560574155-3d0e0779628b" },
  { id: 2, title: "Cultura Tóxica vs. Productividad Genuina en Startups", category: "Cultura Organizacional", date: "2025-05-20", content: "El 'hustle culture' llevado al extremo puede ser devastador. Analizamos cómo identificar una cultura tóxica y fomentar un ambiente de trabajo que impulse la productividad real y el bienestar.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c7da" },
];

const dummyHistorias = [
  { id: 1, author: "Ana Pérez", title: "Mi primer gran fracaso y cómo me levanté", date: "2025-05-15", image: "https://images.unsplash.com/photo-1637906344556-3fb158de153a", excerpt: "Creí que lo tenía todo bajo control, hasta que el mercado cambió y mi producto estrella se desplomó. Fue duro, pero aprendí más en esos 6 meses que en 3 años de 'éxito'...", fullStory: "La verdad es que nadie te prepara para el golpe. Venía de una racha de pequeñas victorias, mi producto 'EcoWidget' estaba ganando tracción. Pero el mercado de widgets ecológicos se saturó de repente con competidores más grandes y con más presupuesto. Mis ventas cayeron un 70% en dos meses. Me sentí perdida, avergonzada. Tuve que despedir a dos personas maravillosas. Lo más difícil fue admitir que necesitaba pivotar, no aferrarme a una idea que ya no era viable. Aprendí sobre resiliencia, sobre la importancia de la adaptabilidad y, sobre todo, a pedir ayuda." },
  { id: 2, author: "Carlos López", title: "El burnout silencioso que casi me cuesta el negocio (y la salud)", date: "2025-06-01", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e", excerpt: "Nadie hablaba de esto. Todos mostraban sus logros, mientras yo me sentía vacío por dentro. Hasta que un día mi cuerpo dijo basta. Esta es mi historia de cómo recuperé el timón.", fullStory: "Trabajaba 16 horas al día, 7 días a la semana. Creía que era el precio del éxito. Pero empecé a tener ataques de pánico, insomnio crónico y una sensación constante de vacío. Mi negocio crecía, pero yo me estaba consumiendo. Un día, simplemente no pude levantarme de la cama. El diagnóstico: burnout severo. Tuve que delegar, aprender a decir 'no' y, lo más importante, a priorizar mi salud mental y física. El negocio no solo sobrevivió, sino que prosperó cuando yo empecé a estar bien." },
];

const dummyErrores = [
  { id: 1, title: "Ignoré las señales de burnout y terminé odiando mi proyecto", type: "emocional", lesson: "Escuchar a tu cuerpo es tan importante como escuchar a tus clientes.", image: "https://images.unsplash.com/photo-1613235527838-b60547b64ee6", fullContent: "Estaba tan enfocado en las métricas y en 'hacerlo funcionar' que no me di cuenta de cómo me estaba desgastando. Las noches sin dormir, la irritabilidad constante, la pérdida de interés en cosas que antes amaba... todo eran señales. Pero las ignoré hasta que fue demasiado tarde y terminé resentido con mi propio proyecto. La lección fue dura: la sostenibilidad personal es la base de la sostenibilidad del negocio." },
  { id: 2, title: "Invertí demasiado en marketing antes de validar el producto", type: "financiero", lesson: "No gastes en atraer gente si no tienes algo sólido que ofrecer.", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f", fullContent: "Tenía una idea que me parecía brillante y me lancé a crear una campaña de marketing increíble. Gasté una buena parte de mi presupuesto inicial en anuncios, influencers y diseño. El problema es que el producto aún no estaba pulido, tenía fallos y no resolvía el problema tan bien como yo creía. Atraje a mucha gente, sí, pero la mayoría se decepcionó y se fue. Aprendí que la validación y el product-market fit deben ir SIEMPRE antes que el marketing a gran escala." },
];

const dummyAnalyses = [
  { id: 1, title: "El Storytelling de 'Patagonia': ¿Autenticidad o Greenwashing?", emociona: "Conexión con valores, transparencia en procesos.", manipula: "Posible simplificación excesiva de problemas complejos.", image: "https://images.unsplash.com/photo-1677442135131-4d7c123aef1c", fullContent: "Patagonia ha construido una marca increíblemente fuerte alrededor de su compromiso ambiental. Su storytelling es coherente y sus acciones (como donar el 1% de sus ventas) respaldan sus palabras. Esto genera una profunda conexión emocional con sus clientes. Sin embargo, es crucial analizar si esta narrativa, a veces, simplifica en exceso la complejidad de la crisis climática o si todas sus prácticas de producción son tan sostenibles como su marketing sugiere. La línea entre autenticidad y greenwashing puede ser delgada." },
  { id: 2, title: "UX Emocional en Apps de Meditación: Calm vs Headspace", emociona: "Uso de colores, sonidos y microinteracciones que generan paz.", manipula: "Notificaciones que pueden generar FOMO o ansiedad por 'no meditar'.", image: "https://images.unsplash.com/photo-1590650046871-92c887180603", fullContent: "Apps como Calm y Headspace son maestras en UX emocional. Desde la paleta de colores suaves hasta las animaciones fluidas y los paisajes sonoros relajantes, todo está diseñado para inducir un estado de calma. El problema surge cuando las estrategias de retención, como las notificaciones push ('¿No has meditado hoy?'), pueden generar el efecto contrario: ansiedad o culpa por no cumplir con una 'racha'. Es un equilibrio delicado entre motivar y presionar." },
];

const errorTypeMap = (t) => ({
  emocional: { label: t('erroresTagEmocional'), icon: HeartCrack, color: 'text-primary', bgColor: 'bg-primary/10', borderColor: 'border-primary/50' },
  financiero: { label: t('erroresTagFinanciero'), icon: DollarSign, color: 'text-secondary', bgColor: 'bg-secondary/10', borderColor: 'border-secondary/50' },
  'de producto': { label: t('erroresTagProducto'), icon: PackageX, color: 'text-accent', bgColor: 'bg-accent/10', borderColor: 'border-accent/50' },
});

const ExpandableCard = ({ item, type, t, toast }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const typeConfig = errorTypeMap(t);

  const renderContent = () => {
    if (type === 'historia') {
      return (
        <>
          <div className="flex items-center text-xs text-bizn-black/60 mb-2">
            <UserCircle2 className="w-4 h-4 mr-1.5 text-secondary" />
            <span>{item.author}</span>
            <span className="mx-1.5">•</span>
            <span>{item.date}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-bizn-black font-handwritten mb-2.5">{item.title}</h3>
          <p className="text-bizn-black/70 leading-relaxed mb-3 text-sm">{item.excerpt}</p>
        </>
      );
    }
    if (type === 'error') {
      const config = typeConfig[item.type] || typeConfig.emocional;
      const Icon = config.icon;
      return (
        <>
          <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold mb-3 self-start ${config.bgColor} ${config.color} border ${config.borderColor}`}>
            <Icon className="w-3.5 h-3.5 mr-1.5" />
            {config.label}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-bizn-black font-handwritten mb-2">{item.title}</h3>
          <p className="text-bizn-black/80 leading-relaxed mb-1 text-sm"><span className="font-semibold">Lección aprendida:</span></p>
          <p className="text-bizn-black/70 leading-relaxed mb-3 text-sm italic">"{item.lesson}"</p>
        </>
      );
    }
    if (type === 'analisis') {
      return (
        <>
          <h3 className="text-xl sm:text-2xl font-bold text-bizn-black font-handwritten mb-3.5">{item.title}</h3>
          <div className="space-y-2 mb-3">
            <div className="flex items-start text-sm text-green-700">
              <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-green-500" />
              <div><span className="font-semibold">{t('bizcerebrosComparacionEmociona')}:</span> <span className="text-bizn-black/80">{item.emociona}</span></div>
            </div>
            <div className="flex items-start text-sm text-red-700">
              <XCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-red-500" />
              <div><span className="font-semibold">{t('bizcerebrosComparacionManipula')}:</span> <span className="text-bizn-black/80">{item.manipula}</span></div>
            </div>
          </div>
        </>
      );
    }
    return null;
  };

  const fullContent = item.fullStory || item.fullContent || "Contenido completo no disponible.";

  return (
    <motion.div
      layout
      className="bg-white rounded-lg overflow-hidden handdrawn-outline"
    >
      <motion.div layout="position" className="h-56 w-full overflow-hidden">
        <img className="w-full h-full object-cover" alt={`Ilustración para ${item.title}`} src={item.image || "https://images.unsplash.com/photo-1522071820081-009f0129c7da"} />
      </motion.div>
      <motion.div layout="position" className="p-5 sm:p-6">
        {renderContent()}
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          variant="link"
          className="text-primary hover:text-primary/80 px-0 py-1 text-sm flex items-center group"
        >
          {isExpanded ? t('readLess') : t('readMore')}
          {isExpanded ? <ChevronUp className="ml-1 w-4 h-4" /> : <ChevronDown className="ml-1 w-4 h-4" />}
        </Button>
      </motion.div>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            layout="position"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="px-5 sm:px-6 pb-5"
          >
            <div className="border-t border-bizn-black/10 pt-4">
              <p className="text-bizn-black/80 leading-relaxed text-sm whitespace-pre-line">{fullContent}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


function BizterapiasPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [question, setQuestion] = useState('');
  const [emailSubscription, setEmailSubscription] = useState('');
  const [isFormOpenHistorias, setIsFormOpenHistorias] = useState(false);
  const [formDataHistoria, setFormDataHistoria] = useState({ name: '', email: '', storyTitle: '', story: '' });
  const [isFormOpenError, setIsFormOpenError] = useState(false);
  const [errorData, setErrorData] = useState({ name: '', errorTitle: '', errorStory: '', lessonLearned: '', errorType: 'emocional' });

  const handleQuestionSubmit = (e) => {
    e.preventDefault();
    if (!question.trim()) {
      toast({ title: "Escribe tu pregunta primero.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Pregunta enviada:", question);
    toast({ title: "¡Gracias por tu pregunta! La tendremos en cuenta.", duration: 3000 });
    setQuestion('');
  };

  const handleSubscription = (e) => {
    e.preventDefault();
    if (!emailSubscription.trim()) {
      toast({ title: "Ingresa tu email.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Suscripción:", emailSubscription);
    toast({ title: t('toastNewsletterSuccess'), duration: 3000 });
    setEmailSubscription('');
  };

  const handleReadMorePost = () => {
    toast({ title: t('toastFeatureNotImplemented'), duration: 3000 });
  };
  
  const handleSubmitStory = (e) => {
    e.preventDefault();
    if (!formDataHistoria.name || !formDataHistoria.email || !formDataHistoria.storyTitle || !formDataHistoria.story) {
      toast({ title: "Por favor, completa todos los campos.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Historia enviada:", formDataHistoria);
    toast({ title: t('toastFormSuccess'), duration: 3000 });
    setIsFormOpenHistorias(false);
    setFormDataHistoria({ name: '', email: '', storyTitle: '', story: '' }); 
  };

  const handleFormSubmitError = (e) => {
    e.preventDefault();
    if (!errorData.errorTitle || !errorData.errorStory || !errorData.lessonLearned) {
      toast({ title: "Por favor, completa los campos principales del error.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Error compartido:", errorData);
    toast({ title: t('toastFormSuccess'), duration: 3000 });
    setIsFormOpenError(false);
    setErrorData({ name: '', errorTitle: '', errorStory: '', lessonLearned: '', errorType: 'emocional' });
  };

  const articleVariants = {
    initial: { opacity: 0, x: -30, rotate: -2 },
    animate: (i) => ({
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: { delay: i * 0.15, type: "spring", stiffness: 80 },
    }),
  };
  
  const typeConfigError = errorTypeMap(t);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-20 pt-32 min-h-screen bg-bizn-beige chaos-pattern-subtle"
    >
      <div className="text-center mb-12 sm:mb-16">
        <motion.div initial={{ scale:0, rotate: 180}} animate={{ scale:1, rotate:0 }} transition={{delay:0.2, type:"spring", stiffness:150}}>
          <Brain className="w-16 h-16 sm:w-20 sm:h-20 text-secondary mx-auto mb-4" />
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten text-shadow-bold">
          {t('bizterapiasPageTitle')}
        </h1>
        <p className="text-lg sm:text-xl text-bizn-black/70 mt-4 max-w-2xl mx-auto">{t('bizterapiasSubTitle')}</p>
      </div>

      <Tabs defaultValue="bizterapiasGeneral" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-2 mb-10 bg-bizn-black/5 p-2 rounded-lg border-2 border-bizn-black/10">
          <TabsTrigger value="bizterapiasGeneral" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-[3px_3px_0px_hsl(var(--bizn-black))] rounded-md py-2.5 text-sm sm:text-base">{t('bizterapiasTabGeneral')}</TabsTrigger>
          <TabsTrigger value="historiasReales" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-[3px_3px_0px_hsl(var(--bizn-black))] rounded-md py-2.5 text-sm sm:text-base">{t('historiasReales')}</TabsTrigger>
          <TabsTrigger value="erroresEnsenan" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-[3px_3px_0px_hsl(var(--bizn-black))] rounded-md py-2.5 text-sm sm:text-base">{t('erroresQueEnsenan')}</TabsTrigger>
          <TabsTrigger value="bizcerebros" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-[3px_3px_0px_hsl(var(--bizn-black))] rounded-md py-2.5 text-sm sm:text-base">{t('bizcerebros')}</TabsTrigger>
        </TabsList>

        <TabsContent value="bizterapiasGeneral">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-10">
              {dummyMainPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  custom={index}
                  variants={articleVariants}
                  initial="initial"
                  animate="animate"
                  className="bg-white rounded-lg overflow-hidden handdrawn-outline"
                >
                  <div className="h-64 w-full overflow-hidden">
                    <img className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105" alt={`Ilustración doodle para ${post.title}`} src={post.image} />
                  </div>
                  <div className="p-5 sm:p-8">
                    <div className="text-xs font-semibold text-primary mb-1.5 uppercase tracking-wider">{post.category}</div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-bizn-black font-handwritten mb-2.5">{post.title}</h2>
                    <p className="text-xs text-bizn-black/60 mb-4">{post.date}</p>
                    <p className="text-bizn-black/80 leading-relaxed mb-6 text-sm">{post.content}</p>
                    <Button onClick={handleReadMorePost} className="cta-button btn-doodle text-xs py-1.5 px-3 group">
                      Seguir leyendo <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"/>
                    </Button>
                  </div>
                </motion.article>
              ))}
            </div>

            <aside className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity:0, x:20 }}
                animate={{ opacity:1, x:0 }}
                transition={{ duration:0.5, delay:0.3, type: "spring" }}
                className="bg-bizn-sky/20 p-6 rounded-lg handdrawn-outline"
              >
                <h3 className="text-xl font-bold text-bizn-black font-handwritten mb-3.5 text-center">{t('bizterapiasPreguntas')}</h3>
                <form onSubmit={handleQuestionSubmit} className="space-y-3.5">
                  <Textarea value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Escribe tu pregunta o inquietud aquí..." rows={4} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm bg-white"/>
                  <Button type="submit" className="cta-button btn-doodle w-full group text-sm">
                    Enviar pregunta <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity:0, x:20 }}
                animate={{ opacity:1, x:0 }}
                transition={{ duration:0.5, delay:0.4, type: "spring" }}
                className="bg-bizn-coral/10 p-6 rounded-lg handdrawn-outline"
              >
                <h3 className="text-xl font-bold text-bizn-black font-handwritten mb-3.5 text-center">{t('bizterapiasCTAForm')}</h3>
                <form onSubmit={handleSubscription} className="space-y-3.5">
                  <Input type="email" value={emailSubscription} onChange={(e) => setEmailSubscription(e.target.value)} placeholder={t('emailPlaceholder')} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm bg-white"/>
                  <Button type="submit" className="cta-button btn-doodle-secondary w-full group text-sm">
                    Suscribirme <MessageSquare className="ml-2 w-4 h-4 group-hover:animate-pulse" />
                  </Button>
                </form>
              </motion.div>
            </aside>
          </div>
        </TabsContent>

        <TabsContent value="historiasReales">
          <div className="text-center mb-10">
            <BookText className="w-12 h-12 text-primary mx-auto mb-3" />
            <h2 className="text-3xl font-bold text-bizn-black font-handwritten">{t('historiasRealesPageTitle')}</h2>
            <p className="text-md text-bizn-black/70 mt-2 max-w-xl mx-auto">{t('historiasRealesSubTitle')}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {dummyHistorias.map((story) => (
              <ExpandableCard key={story.id} item={story} type="historia" t={t} toast={toast} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="erroresEnsenan">
          <div className="text-center mb-10">
            <AlertTriangle className="w-12 h-12 text-bizn-sage mx-auto mb-3" />
            <h2 className="text-3xl font-bold text-bizn-black font-handwritten">{t('erroresEnsenanPageTitle')}</h2>
            <p className="text-md text-bizn-black/70 mt-2 max-w-xl mx-auto">{t('erroresEnsenanSubTitle')}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {dummyErrores.map((error) => (
              <ExpandableCard key={error.id} item={error} type="error" t={t} toast={toast} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bizcerebros">
          <div className="text-center mb-10">
            <Palette className="w-12 h-12 text-bizn-purple mx-auto mb-3" />
            <h2 className="text-3xl font-bold text-bizn-black font-handwritten">{t('bizcerebrosPageTitle')}</h2>
            <p className="text-md text-bizn-black/70 mt-2 max-w-xl mx-auto">{t('bizcerebrosSubTitle')}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {dummyAnalyses.map((analysis) => (
              <ExpandableCard key={analysis.id} item={analysis} type="analisis" t={t} toast={toast} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}

export default BizterapiasPage;