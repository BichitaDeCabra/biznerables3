import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

function ServiciosPage() {
  const { t } = useLanguage();
  const services = [
    { title: "Consultoría Estratégica", description: "Te ayudamos a definir tu rumbo y alcanzar tus metas." },
    { title: "Talleres de Mentalidad Emprendedora", description: "Fortalece tu mindset para superar desafíos." },
    { title: "Mentoría Personalizada", description: "Acompañamiento cercano para tu crecimiento." },
    { title: "Comunidad Exclusiva", description: "Networking y apoyo continuo con otros Biznerables." }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-20 pt-32 min-h-screen"
    >
      <h1 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten mb-16 text-center">
        {t('serviciosPageTitle')}
      </h1>
      <div className="grid md:grid-cols-2 gap-10">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.15, duration: 0.4 }}
            className="bg-white p-8 rounded-xl shadow-xl handdrawn-border card-hover"
          >
            <div className="flex items-center mb-4">
              <CheckCircle className="w-8 h-8 text-bizn-coral mr-3" />
              <h2 className="text-2xl font-bold text-bizn-terracotta font-handwritten">{service.title}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
      <img 
        className="w-2/3 h-auto object-cover rounded-lg shadow-md my-12 mx-auto"
        alt="Ilustración abstracta de servicios y soluciones creativas"
       src="https://images.unsplash.com/photo-1520778166-93b06a2ce71a" />
    </motion.div>
  );
}

export default ServiciosPage;