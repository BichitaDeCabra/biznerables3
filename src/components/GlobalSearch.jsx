import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

export function GlobalSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      toast({ title: t('searchErrorEmpty'), variant: 'destructive', duration: 3000 });
      return;
    }
    // Placeholder: Actual search logic would go here.
    // This could involve navigating to a search results page or filtering content.
    console.log("Buscando:", searchTerm);
    toast({ title: `${t('searchingFor')} "${searchTerm}"`, description: t('toastFeatureNotImplemented'), duration: 4000 });
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <motion.form 
      onSubmit={handleSearch} 
      className="flex items-center gap-2 w-full max-w-md"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="relative flex-grow">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-bizn-black/40 w-4 h-4" />
        <Input
          type="text"
          placeholder={t('searchPlaceholderGlobal')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-10 py-2.5 border-2 border-bizn-black/30 focus:border-primary rounded-lg bg-white text-sm placeholder:text-bizn-black/50 handdrawn-outline"
        />
        {searchTerm && (
          <Button 
            type="button" 
            variant="ghost" 
            size="icon" 
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 text-bizn-black/50 hover:text-destructive" 
            onClick={clearSearch}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
      <Button type="submit" className="cta-button btn-doodle text-sm">
        {t('searchButton')}
      </Button>
    </motion.form>
  );
}