import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';
import { Heart, Mail, Send } from 'lucide-react';

export function NewsletterModal({ open, onOpenChange }) {
  const [email, setEmail] = useState('');
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast({
        title: t('toastNewsletterSuccess'),
        description: "🎉 " + email,
        duration: 4000,
      });
      setEmail('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md handdrawn-outline bg-bizn-cream border-3 border-bizn-black shadow-[6px_6px_0px_hsl(var(--bizn-black))] p-6 sm:p-8">
        <DialogHeader className="text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 150, damping: 15, delay: 0.1 }}
            className="mx-auto mb-4 w-16 h-16 bg-primary rounded-full flex items-center justify-center border-2 border-bizn-black shadow-[2px_2px_0px_hsl(var(--bizn-black))]"
          >
            <Heart className="w-8 h-8 text-white" />
          </motion.div>
          <DialogTitle className="text-2xl sm:text-3xl font-bold text-bizn-black font-handwritten">
            {t('newsletterTitle')}
          </DialogTitle>
          <DialogDescription className="text-bizn-black/70 mt-2 text-sm">
            {t('newsletterDescription')}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-bizn-black/50 w-4 h-4" />
            <Input
              type="email"
              placeholder={t('emailPlaceholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 pr-4 py-2.5 border-2 border-bizn-black/40 focus:border-bizn-black rounded-sm bg-white text-sm placeholder:text-bizn-black/50"
              required
            />
          </div>
          
          <Button
            type="submit"
            className="w-full btn-doodle cta-button py-3 text-base group"
          >
            {t('subscribeButton')} <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"/>
          </Button>
          
          <p className="text-xs text-bizn-black/60 text-center font-handwritten">
            {t('newsletterSubtext')}
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}