import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Zap, Lightbulb, TrendingUp, ChevronRight, ChevronLeft, ChevronFirst, ChevronLast, Send, Search, CheckSquare, ArrowUpDown, Filter } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ALL_IDEAS = [
  { id: 1, title: "Suscripción de snacks saludables para gamers", score: 85, opportunity: "Alta" },
  { id: 2, title: "Plataforma de micro-mentorías para creativos freelance", score: 78, opportunity: "Media-Alta" },
  { id: 3, title: "App de gestión de proyectos con IA para ONGs", score: 92, opportunity: "Muy Alta" },
  { id: 4, title: "Kit de jardinería urbana inteligente para apartamentos", score: 72, opportunity: "Media" },
  { id: 5, title: "Servicio de curación de playlists personalizadas por DJs", score: 68, opportunity: "Media-Baja" },
  { id: 6, title: "Consultoría de sostenibilidad para pequeñas empresas", score: 88, opportunity: "Alta" },
  { id: 7, title: "Herramienta de IA para optimizar campañas de email marketing", score: 75, opportunity: "Media-Alta" },
  { id: 8, title: "Mercado online de productos artesanales locales", score: 65, opportunity: "Media" },
  { id: 9, title: "Plataforma de alquiler de equipos deportivos entre particulares", score: 70, opportunity: "Media" },
  { id: 10, title: "Servicio de catering especializado en dietas veganas y sin gluten", score: 82, opportunity: "Alta" },
  { id: 11, title: "App de gamificación para el aprendizaje de idiomas", score: 90, opportunity: "Muy Alta" },
  { id: 12, title: "Agencia de marketing digital para negocios de bienestar", score: 79, opportunity: "Media-Alta" },
  { id: 13, title: "Software de gestión de inventario para e-commerce pequeños", score: 81, opportunity: "Alta" },
  { id: 14, title: "Plataforma educativa sobre finanzas personales para jóvenes", score: 86, opportunity: "Alta" },
  { id: 15, title: "Servicio de reparación y customización de bicicletas", score: 60, opportunity: "Media-Baja" },
];

const OPPORTUNITY_LEVELS = ["Todas", "Muy Alta", "Alta", "Media-Alta", "Media", "Media-Baja"];
const ITEMS_PER_PAGE = 5;

function AiBizBladesPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSuggestIdeaOpen, setIsSuggestIdeaOpen] = useState(false);
  const [ideaData, setIdeaData] = useState({ idea: '', problem: '', solution: '', email: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'score', direction: 'descending' });
  const [opportunityFilter, setOpportunityFilter] = useState(OPPORTUNITY_LEVELS[0]);
  const [currentPage, setCurrentPage] = useState(1);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setIdeaData(prev => ({ ...prev, [name]: value }));
  };

  const handleSuggestIdeaSubmit = (e) => {
    e.preventDefault();
    if (!ideaData.idea || !ideaData.problem || !ideaData.solution || !ideaData.email) {
      toast({ title: "Completa todos los campos de la idea.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Idea sugerida:", ideaData);
    toast({ title: t('toastFormSuccess'), duration: 3000 });
    setIsSuggestIdeaOpen(false);
    setIdeaData({ idea: '', problem: '', solution: '', email: '' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast({ title: "Ingresa tu email para suscribirte.", variant: "destructive", duration: 3000 });
      return;
    }
    console.log("Suscripción a ideas validadas:", newsletterEmail);
    toast({ title: t('toastNewsletterSuccess'), duration: 3000 });
    setNewsletterEmail('');
  };

  const scrollToRanking = () => {
    const rankingSection = document.getElementById('ranking-section');
    if (rankingSection) {
      rankingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const handleViewValidation = () => {
    toast({ title: t('toastFeatureNotImplemented'), duration: 3000 });
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    } else if (sortConfig.key === key && sortConfig.direction === 'descending') {
      direction = 'ascending'; // Or reset sort, or cycle through none -> asc -> desc
    }
    setSortConfig({ key, direction });
  };

  const filteredIdeas = useMemo(() => {
    let ideas = [...ALL_IDEAS];
    if (searchTerm) {
      ideas = ideas.filter(idea => idea.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    if (opportunityFilter !== OPPORTUNITY_LEVELS[0]) {
      ideas = ideas.filter(idea => idea.opportunity === opportunityFilter);
    }
    return ideas;
  }, [searchTerm, opportunityFilter]);

  const sortedIdeas = useMemo(() => {
    let sortableItems = [...filteredIdeas];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredIdeas, sortConfig]);

  const totalPages = Math.ceil(sortedIdeas.length / ITEMS_PER_PAGE);
  const paginatedIdeas = sortedIdeas.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const cardVariants = {
    initial: { opacity: 0, scale: 0.9, rotate: 1 },
    animate: (i) => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { delay: i * 0.1, duration: 0.4, type: "spring", stiffness:120 },
    }),
  };

  const SortableButton = ({ columnKey, children }) => (
    <Button variant="ghost" onClick={() => requestSort(columnKey)} className="px-1 py-0 h-auto text-xs hover:bg-bizn-sky/20">
      {children}
      {sortConfig.key === columnKey && (sortConfig.direction === 'ascending' ? ' ▲' : ' ▼')}
    </Button>
  );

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
         <Zap className="w-16 h-16 sm:w-20 sm:h-20 text-primary mx-auto mb-4" />
        </motion.div>
        <h1 className="text-4xl sm:text-5xl font-bold text-bizn-black font-handwritten text-shadow-bold">
          {t('aiBizBladesPageTitle')}
        </h1>
        <p className="text-lg sm:text-xl text-bizn-black/70 mt-4 max-w-2xl mx-auto">{t('aiBizBladesSubTitle')}</p>
      </div>

      <motion.div 
        initial={{ opacity:0, y:20 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.5, delay:0.1, type: "spring" }}
        className="bg-white p-6 sm:p-8 rounded-lg handdrawn-outline mb-12 text-center">
        <p className="text-lg sm:text-xl text-bizn-black/80 font-semibold">{t('aiProcesoExplicacion')}</p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center mb-16">
        <Dialog open={isSuggestIdeaOpen} onOpenChange={setIsSuggestIdeaOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="cta-button btn-doodle text-base group">
              {t('aiSugerirIdeaCTA')} <Send className="ml-2 w-5 h-5 group-hover:animate-pulse"/>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg handdrawn-outline bg-bizn-cream border-3 border-bizn-black shadow-[5px_5px_0px_hsl(var(--bizn-black))]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-bizn-black font-handwritten text-center">{t('aiSugerirIdeaCTA')}</DialogTitle>
              <DialogDescription className="text-center text-bizn-black/70 mt-1">
                ¿Tienes una idea de negocio? Compártela con nosotros para que la IA la analice.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSuggestIdeaSubmit} className="space-y-3.5 mt-4">
              <Input name="idea" value={ideaData.idea} onChange={handleInputChange} placeholder="Nombre de tu idea" className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Textarea name="problem" value={ideaData.problem} onChange={handleInputChange} placeholder="¿Qué problema resuelve?" rows={3} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Textarea name="solution" value={ideaData.solution} onChange={handleInputChange} placeholder="¿Cómo lo resuelve tu idea?" rows={3} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <Input name="email" type="email" value={ideaData.email} onChange={handleInputChange} placeholder={t('emailPlaceholder')} className="border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm"/>
              <DialogFooter>
                <Button type="submit" className="cta-button btn-doodle w-full sm:w-auto">Enviar Idea</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <Button size="lg" onClick={scrollToRanking} className="cta-button btn-doodle-secondary text-base group">
          {t('aiVerRankingCTA')} <Search className="ml-2 w-5 h-5 group-hover:animate-wiggle"/>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mb-16">
        {ALL_IDEAS.slice(0,3).map((idea, index) => ( 
          <motion.div
            key={idea.id}
            custom={index}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            className="bg-white rounded-lg overflow-hidden handdrawn-outline flex flex-col"
          >
            <div className="h-48 w-full overflow-hidden">
            <img  className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105" alt={`Ilustración doodle para ${idea.title}`} src="https://images.unsplash.com/photo-1508693484929-012827ef8c81" />
            </div>
            <div className="p-5 sm:p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-bizn-black font-handwritten mb-2">{idea.title}</h3>
              <div className="flex items-center text-sm text-bizn-black/70 mb-1">
                <Zap className="w-4 h-4 mr-1.5 text-secondary" /> {t('aiBladeScoreLabel')}: <span className="font-semibold ml-1 text-bizn-black">{idea.score}%</span>
              </div>
              <div className="flex items-center text-sm text-bizn-black/70 mb-4">
                <TrendingUp className="w-4 h-4 mr-1.5 text-primary" /> {t('aiOportunidadLabel')}: <span className="font-semibold ml-1 text-bizn-black">{idea.opportunity}</span>
              </div>
              <Button onClick={handleViewValidation} className="cta-button btn-doodle-secondary text-xs py-1.5 px-3 mt-auto self-start group">
                {t('aiVerValidacionCompletaCTA')} <ChevronRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"/>
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <section id="ranking-section" className="mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-bizn-black font-handwritten text-center mb-4 text-shadow-bold">{t('aiTop5Title')}</h2>
        <p className="text-center text-bizn-black/70 mb-8 max-w-xl mx-auto">{t('aiRankingDescription')}</p>

        <div className="mb-6 p-4 bg-white rounded-lg handdrawn-outline flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-grow w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-bizn-black/40 w-4 h-4" />
            <Input 
              type="text" 
              placeholder={t('aiSearchIdeasPlaceholder')}
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1);}}
              className="pl-10 border-2 border-bizn-black/30 focus:border-primary rounded-md bg-white text-sm w-full"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-5 h-5 text-bizn-black/60" />
            <Select value={opportunityFilter} onValueChange={(value) => {setOpportunityFilter(value); setCurrentPage(1);}}>
              <SelectTrigger className="w-full sm:w-[180px] border-2 border-bizn-black/30 focus:border-primary rounded-md bg-white text-sm">
                <SelectValue placeholder={t('aiFilterOpportunityPlaceholder')} />
              </SelectTrigger>
              <SelectContent className="border-2 border-bizn-black/30 bg-white">
                {OPPORTUNITY_LEVELS.map(level => (
                  <SelectItem key={level} value={level} className="text-sm hover:bg-bizn-sky/20">{t(`opportunityLevel_${level.toLowerCase().replace('-', '').replace(' ', '')}`)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto bg-white p-1 sm:p-2 rounded-lg handdrawn-outline">
          <Table>
            <TableHeader>
              <TableRow className="border-b-2 border-bizn-black/20 bg-bizn-cream">
                <TableHead className="p-2 sm:p-3 text-xs font-semibold text-bizn-black uppercase tracking-wider">
                  <SortableButton columnKey="title">{t('aiIdeaLabel')}</SortableButton>
                </TableHead>
                <TableHead className="p-2 sm:p-3 text-xs font-semibold text-bizn-black uppercase text-center tracking-wider">
                  <SortableButton columnKey="score">{t('aiBladeScoreLabel')}</SortableButton>
                </TableHead>
                <TableHead className="p-2 sm:p-3 text-xs font-semibold text-bizn-black uppercase text-center tracking-wider">
                   <SortableButton columnKey="opportunity">{t('aiOportunidadLabel')}</SortableButton>
                </TableHead>
                 <TableHead className="p-2 sm:p-3 text-xs font-semibold text-bizn-black uppercase text-center tracking-wider">
                  {t('aiActionLabel')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedIdeas.length > 0 ? paginatedIdeas.map((idea) => (
                <TableRow key={idea.id} className="border-b border-bizn-black/10 hover:bg-bizn-sky/10 transition-colors">
                  <TableCell className="p-2 sm:p-3 text-bizn-black/90 font-medium text-sm max-w-xs truncate">{idea.title}</TableCell>
                  <TableCell className="p-2 sm:p-3 text-bizn-black/80 text-center text-sm">{idea.score}%</TableCell>
                  <TableCell className="p-2 sm:p-3 text-bizn-black/80 text-center text-sm">{idea.opportunity}</TableCell>
                  <TableCell className="p-2 sm:p-3 text-center">
                     <Button onClick={handleViewValidation} size="sm" className="cta-button btn-doodle-secondary text-xs py-1 px-2 h-auto">
                       {t('viewButton')} <ChevronRight className="ml-1 w-3 h-3"/>
                     </Button>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan="4" className="text-center p-8 text-bizn-black/60">
                    {t('noResultsFound')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-sm text-bizn-black/70">
              {t('paginationPage')} {currentPage} {t('paginationOf')} {totalPages} ({sortedIdeas.length} {t('paginationResults')})
            </span>
            <div className="flex gap-1">
              <Button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} size="icon" className="h-8 w-8 cta-button btn-doodle-secondary p-0"><ChevronFirst className="w-4 h-4"/></Button>
              <Button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} size="icon" className="h-8 w-8 cta-button btn-doodle-secondary p-0"><ChevronLeft className="w-4 h-4"/></Button>
              <Button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} size="icon" className="h-8 w-8 cta-button btn-doodle-secondary p-0"><ChevronRight className="w-4 h-4"/></Button>
              <Button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} size="icon" className="h-8 w-8 cta-button btn-doodle-secondary p-0"><ChevronLast className="w-4 h-4"/></Button>
            </div>
          </div>
        )}
      </section>

      <motion.div 
        initial={{ opacity:0, y:20 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.5, delay:0.2, type: "spring" }}
        className="bg-bizn-teal/10 p-8 sm:p-10 rounded-lg handdrawn-outline text-center max-w-2xl mx-auto"
      >
        <Lightbulb className="w-12 h-12 text-accent mx-auto mb-4 animate-subtle-float"/>
        <h3 className="text-2xl sm:text-3xl font-bold text-bizn-black font-handwritten mb-3">{t('aiSubscriptionBoxTitle')}</h3>
        <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-6">
          <Input type="email" value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} placeholder={t('emailPlaceholder')} className="flex-grow border-2 border-bizn-black/30 focus:border-bizn-black rounded-sm bg-white"/>
          <Button type="submit" className="cta-button btn-doodle bg-accent hover:bg-yellow-400 text-bizn-black font-semibold group text-sm">
            {t('aiSubscriptionButton')} <Send className="ml-2 w-4 h-4 group-hover:animate-pulse"/>
          </Button>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default AiBizBladesPage;