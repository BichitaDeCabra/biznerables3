import { useState, useEffect } from 'react';

const translations = {
  es: {
    // Navigation
    inicio: 'Inicio',
    // Main Menu (New)
    historiasReales: 'Historias Reales',
    bizterapias: 'Bizterapias',
    aiBizBlades: 'AI Biz Blades',
    erroresQueEnsenan: 'Errores Que Enseñan',
    bizcerebros: 'Bizcerebros', // Formerly explora_comunidad
    biznatalidad: 'Biznatalidad (Próximamente)',


    // Hero Section (New)
    heroTitleNew: 'Donde los negocios y la vulnerabilidad se abrazan sin vergüenza.',
    heroSubtitleNew: 'Comunidad de personas ambiciosas, creativas y emocionalmente sinceras.',
    heroButtonHistorias: 'Quiero leer historias reales',
    heroButtonAI: 'Quiero validar mi idea con IA',

    // Home Page Sections (New)
    queEsBiznerablesTitle: '¿Qué es Biznerables?',
    queEsBiznerablesText: 'Una comunidad para cracks en negocios con corazones abiertos. Donde el pitch, el burnout y las dudas existenciales se cuentan sin filtros.',
    porqueLoHacemosTitle: '¿Por qué lo hacemos?',
    porqueLoHacemosText: 'Porque estamos hartas del contenido vacío y el éxito de cartón. Queremos resignificar el fracaso, entender nuestras decisiones y crear con sentido.',
    comoNaceBiznerablesTitle: 'Cómo nace Biznerables',
    comoNaceBiznerablesText: 'Todo empezó con una manta de apego, una crisis de sentido y una pregunta existencial...',
    queVasAEncontrarAquiTitle: '¿Qué vas a encontrar aquí?',

    // "Que vas a encontrar aqui" Blocks
    encontrarHistoriasTitle: 'Historias Reales',
    encontrarHistoriasText: 'Narrativas sin filtros del backstage emocional del negocio.',
    encontrarHistoriasCTA: 'Leer historias reales 📌',
    encontrarBizterapiasTitle: 'Bizterapias',
    encontrarBizterapiasText: 'Análisis desde la psicología y cultura startup.',
    encontrarBizterapiasCTA: 'Ver sesiones bizterapéuticas 🧠',
    encontrarAIBizBladesTitle: 'AI Biz Blades',
    encontrarAIBizBladesText: 'Ideas de negocio validadas por IA.',
    encontrarAIBizBladesCTA: 'Ver ideas validadas 💡',
    encontrarBiznatalidadTitle: 'Biznatalidad (Próximamente)',
    encontrarBiznatalidadText: 'Crianza, culpa y caos para padres con proyectos.',
    encontrarBiznatalidadCTA: 'Ver más 🍼',

    // Page Titles (New and Updated)
    historiasRealesPageTitle: 'Historias Reales (Bitácora Biznerable)',
    bizterapiasPageTitle: 'Bizterapias (Biznerables Terapéutico)',
    aiBizBladesPageTitle: 'AI Biz Blades',
    erroresEnsenanPageTitle: 'Errores Que Enseñan',
    bizcerebrosPageTitle: 'Bizcerebros: Branding con alma (y sin manipulación)',

    // Historias Reales Page Content
    historiasRealesSubTitle: '📌 Donde el negocio se encuentra con la biografía emocional',
    historiasRealesCTAForm: 'Quiero contar mi historia ✍️',

    // Bizterapias Page Content
    bizterapiasSubTitle: '🧠 Cuando la terapia se mete en el backlog',
    bizterapiasCTAForm: 'Suscribirme a próximas sesiones',
    bizterapiasPreguntas: 'Espacio de preguntas abiertas para los lectores',

    // AI Biz Blades Page Content
    aiBizBladesSubTitle: '🤖 Descubre ideas de negocio validadas por IA en minutos',
    aiProcesoExplicacion: '✨ Recibimos ideas → 🤖 Las analizamos con IA → 📊 Las rankeamos → 🚀 Las publicamos',
    aiSugerirIdeaCTA: 'Sugerir mi idea ✍️',
    aiVerRankingCTA: 'Ver ranking mensual 🔍',
    aiVerValidacionCompletaCTA: 'Ver validación completa',
    aiBladeScoreLabel: 'Blade Score',
    aiOportunidadLabel: 'Oportunidad',
    aiIdeaLabel: 'Idea',
    aiTop5Title: 'TOP 5 Mensual',
    aiSubscriptionBoxTitle: 'Recibe cada semana una idea validada, recursos y herramientas.',
    aiSubscriptionButton: 'Quiero ideas validadas 💌',

    // Errores Que Enseñan Page Content
    erroresEnsenanSubTitle: '💥 Fallar es parte del sprint, contarlo es parte del liderazgo',
    erroresEnsenanCTAForm: 'Contar un error propio',
    erroresTagEmocional: 'Emocional',
    erroresTagFinanciero: 'Financiero',
    erroresTagProducto: 'De Producto',

    // Bizcerebros Page Content
    bizcerebrosSubTitle: '🎭 Branding con alma (y sin manipulación)',
    bizcerebrosComparacionEmociona: 'Esto emociona',
    bizcerebrosComparacionManipula: 'Esto manipula',
    bizcerebrosCTA: 'Ver análisis nuevos ✨',
    
    // Newsletter (General)
    newsletterTitle: '¡Únete a los Biznerables!',
    newsletterDescription: 'Recibe contenido honesto sobre emprendimiento, estrategias reales y reflexiones sin filtro.',
    emailPlaceholder: 'tu@email.com',
    subscribeButton: 'Suscribirme',
    newsletterSubtext: 'Sin spam. Solo ideas y verdades biznerables.',
    joinButton: 'Acceso Newsletter 💌', // Updated CTA for header

    // Footer
    footerSignature: 'Hecho con caos, café y corazón por Ingrid.',
    
    // Toast messages
    toastFeatureNotImplemented: '🚧 Esta función aún no está implementada—¡pero no te preocupes! ¡Puedes solicitarla en tu próximo mensaje! 🚀',
    toastNewsletterSuccess: '¡Genial! Te has unido a la comunidad Biznerable 🎉',
    toastFormSuccess: '¡Formulario enviado! Gracias por compartir ✨',
  },
  en: {
    // Navigation
    inicio: 'Home',
    // Main Menu (New)
    historiasReales: 'Real Stories',
    bizterapias: 'Biztherapies',
    aiBizBlades: 'AI Biz Blades',
    erroresQueEnsenan: 'Mistakes That Teach',
    bizcerebros: 'Bizbrains', // Formerly explora_comunidad
    biznatalidad: 'Biznality (Coming Soon)',

    // Hero Section (New)
    heroTitleNew: 'Where business and vulnerability embrace shamelessly.',
    heroSubtitleNew: 'A community of ambitious, creative, and emotionally honest people.',
    heroButtonHistorias: 'I want to read real stories',
    heroButtonAI: 'I want to validate my idea with AI',

    // Home Page Sections (New)
    queEsBiznerablesTitle: 'What is Biznerables?',
    queEsBiznerablesText: 'A community for business pros with open hearts. Where pitches, burnout, and existential doubts are shared unfiltered.',
    porqueLoHacemosTitle: 'Why do we do it?',
    porqueLoHacemosText: 'Because we\'re tired of empty content and cardboard success. We want to redefine failure, understand our decisions, and create with meaning.',
    comoNaceBiznerablesTitle: 'How Biznerables was born',
    comoNaceBiznerablesText: 'It all started with a security blanket, a crisis of meaning, and an existential question...',
    queVasAEncontrarAquiTitle: 'What will you find here?',

    // "Que vas a encontrar aqui" Blocks
    encontrarHistoriasTitle: 'Real Stories',
    encontrarHistoriasText: 'Unfiltered narratives from the emotional backstage of business.',
    encontrarHistoriasCTA: 'Read real stories 📌',
    encontrarBizterapiasTitle: 'Biztherapies',
    encontrarBizterapiasText: 'Analysis from psychology and startup culture.',
    encontrarBizterapiasCTA: 'See biztherapeutic sessions 🧠',
    encontrarAIBizBladesTitle: 'AI Biz Blades',
    encontrarAIBizBladesText: 'Business ideas validated by AI.',
    encontrarAIBizBladesCTA: 'See validated ideas 💡',
    encontrarBiznatalidadTitle: 'Biznality (Coming Soon)',
    encontrarBiznatalidadText: 'Parenting, guilt, and chaos for parents with projects.',
    encontrarBiznatalidadCTA: 'See more 🍼',

    // Page Titles (New and Updated)
    historiasRealesPageTitle: 'Real Stories (Biznerable Log)',
    bizterapiasPageTitle: 'Biztherapies (Therapeutic Biznerables)',
    aiBizBladesPageTitle: 'AI Biz Blades',
    erroresEnsenanPageTitle: 'Mistakes That Teach',
    bizcerebrosPageTitle: 'Bizbrains: Branding with soul (and without manipulation)',

    // Historias Reales Page Content
    historiasRealesSubTitle: '📌 Where business meets emotional biography',
    historiasRealesCTAForm: 'I want to tell my story ✍️',

    // Bizterapias Page Content
    bizterapiasSubTitle: '🧠 When therapy gets into the backlog',
    bizterapiasCTAForm: 'Subscribe to upcoming sessions',
    bizterapiasPreguntas: 'Open questions space for readers',

    // AI Biz Blades Page Content
    aiBizBladesSubTitle: '🤖 Discover AI-validated business ideas in minutes',
    aiProcesoExplicacion: '✨ We receive ideas → 🤖 We analyze them with AI → 📊 We rank them → 🚀 We publish them',
    aiSugerirIdeaCTA: 'Suggest my idea ✍️',
    aiVerRankingCTA: 'See monthly ranking 🔍',
    aiVerValidacionCompletaCTA: 'See full validation',
    aiBladeScoreLabel: 'Blade Score',
    aiOportunidadLabel: 'Opportunity',
    aiIdeaLabel: 'Idea',
    aiTop5Title: 'Monthly TOP 5',
    aiSubscriptionBoxTitle: 'Receive a validated idea, resources, and tools every week.',
    aiSubscriptionButton: 'I want validated ideas 💌',
    
    // Errores Que Enseñan Page Content
    erroresEnsenanSubTitle: '💥 Failing is part of the sprint, sharing it is part of leadership',
    erroresEnsenanCTAForm: 'Share your own mistake',
    erroresTagEmocional: 'Emotional',
    erroresTagFinanciero: 'Financial',
    erroresTagProducto: 'Product',

    // Bizcerebros Page Content
    bizcerebrosSubTitle: '🎭 Branding with soul (and without manipulation)',
    bizcerebrosComparacionEmociona: 'This excites',
    bizcerebrosComparacionManipula: 'This manipulates',
    bizcerebrosCTA: 'See new analyses ✨',
    
    // Newsletter (General)
    newsletterTitle: 'Join the Biznerables!',
    newsletterDescription: 'Get honest entrepreneurship content, real strategies and unfiltered insights.',
    emailPlaceholder: 'your@email.com',
    subscribeButton: 'Subscribe',
    newsletterSubtext: 'No spam. Just ideas and biznerable truths.',
    joinButton: 'Newsletter Access 💌', // Updated CTA for header

    // Footer
    footerSignature: 'Made with chaos, coffee and heart by Ingrid.',
    
    // Toast messages
    toastFeatureNotImplemented: '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀',
    toastNewsletterSuccess: 'Awesome! You\'ve joined the Biznerable community 🎉',
    toastFormSuccess: 'Form submitted! Thanks for sharing ✨',
  }
};

export function useLanguage() {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('biznerables-language');
    return saved || 'es';
  });

  useEffect(() => {
    localStorage.setItem('biznerables-language', language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return { language, toggleLanguage, t };
}