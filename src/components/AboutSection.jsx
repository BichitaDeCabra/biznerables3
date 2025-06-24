import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Heart, Target, Users } from 'lucide-react';

export function AboutSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Target,
      title: t('feature1Title'),
      description: t('feature1Description'),
      color: 'bg-bizn-terracotta'
    },
    {
      icon: Users,
      title: t('feature2Title'),
      description: t('feature2Description'),
      color: 'bg-bizn-sky'
    },
    {
      icon: Heart,
      title: t('feature3Title'),
      description: t('feature3Description'),
      color: 'bg-bizn-coral'
    }
  ];

  return (
    <section className="section-spacing bg-bizn-cream">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten mb-6">
            {t('aboutTitle')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('aboutDescription')}
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card-hover"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg handdrawn-border h-full">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mb-6 mx-auto`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center font-handwritten">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative doodles */}
        <motion.div
          animate={{ 
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-8 h-8 border-4 border-bizn-terracotta rounded-full opacity-20"
        />
        
        <motion.div
          animate={{ 
            rotate: [0, -15, 0],
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-20 right-16 w-12 h-12 border-4 border-bizn-sky rounded-full opacity-20"
        />
      </div>
    </section>
  );
}