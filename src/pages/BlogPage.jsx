import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Feather } from 'lucide-react';

function BlogPage() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const blogPosts = [
    { id: 1, title: "El arte de fracasar con gracia (y aprender de ello)", excerpt: "Spoiler: todos metemos la pata. Lo importante es cómo te levantas.", date: "10 Junio, 2025" },
    { id: 2, title: "¿Síndrome del impostor? ¡Bienvenido al club!", excerpt: "Cómo lidiar con esa vocecita que te dice que no eres suficiente.", date: "05 Junio, 2025" },
    { id: 3, title: "Networking para introvertidos: Conecta sin morir en el intento", excerpt: "Estrategias para construir relaciones valiosas, incluso si eres más de escuchar que de hablar.", date: "01 Junio, 2025" },
  ];

  const handleReadMore = () => {
    toast({
      title: t('toastFeatureNotImplemented'),
      duration: 3000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-20 pt-32 min-h-screen"
    >
      <div className="text-center mb-16">
        <Feather className="w-16 h-16 text-bizn-terracotta mx-auto mb-4 animate-wiggle"/>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text font-handwritten">
          {t('blogPageTitle')}
        </h1>
        <p className="text-xl text-gray-600 mt-4">Inspiración, estrategias y verdades incómodas sobre el mundo del emprendimiento.</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col handdrawn-border card-hover"
          >
            <img 
              className="w-full h-48 object-cover"
              alt={`Imagen representativa del post: ${post.title}`}
             src="https://images.unsplash.com/photo-1660757347835-918fff22ba5f" />
            <div className="p-6 flex flex-col flex-grow">
              <h2 className="text-2xl font-bold text-bizn-terracotta font-handwritten mb-2">{post.title}</h2>
              <p className="text-sm text-gray-500 mb-3">{post.date}</p>
              <p className="text-gray-600 leading-relaxed mb-4 flex-grow">{post.excerpt}</p>
              <Button onClick={handleReadMore} className="mt-auto btn-bizn text-white self-start">Leer más</Button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default BlogPage;