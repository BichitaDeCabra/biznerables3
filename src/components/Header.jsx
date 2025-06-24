import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { NewsletterModal } from '@/components/NewsletterModal';
import { useLanguage } from '@/hooks/useLanguage';
import { motion } from 'framer-motion';
import { Menu, X, Home, Zap, Baby, Brain, Send } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const { t } = useLanguage();
  const navigate = useNavigate();

  const mainNavItems = [
    { key: 'home', label: t('homeTitle'), path: '/', icon: Home },
    { key: 'aiBizBlades', label: t('aiBizBlades'), path: '/ai-biz-blades', icon: Zap },
    { key: 'biznatalidad', label: t('biznatalidad'), path: '/biznatalidad', icon: Baby },
    { key: 'bizterapias', label: t('bizterapias'), path: '/bizterapias', icon: Brain },
  ];

  const handleNavClick = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm"
      >
        <div className="container mx-auto px-4 py-4 border-b-3 border-bizn-black">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2" onClick={() => setIsMenuOpen(false)}>
              <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-bizn-black font-handwritten">
                BIZNERABLES
              </span>
            </Link>

            <div className="flex items-center space-x-2 md:space-x-4">
              <nav className="hidden md:flex items-center space-x-1">
                {mainNavItems.map((item) => (
                  <NavLink
                    key={item.key}
                    to={item.path}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-md text-sm font-semibold transition-colors hover:text-primary hover:bg-bizn-sky/20
                      ${isActive ? 'text-primary bg-bizn-sky/30' : 'text-bizn-black'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <LanguageSwitcher />
              
              <Button
                onClick={() => setIsNewsletterOpen(true)}
                className="cta-button btn-doodle flex items-center text-xs sm:text-sm py-2 px-3 sm:px-4" 
              >
                {t('joinButton')} <Send className="ml-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 hidden sm:inline"/>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-bizn-black hover:bg-bizn-sky/30"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pt-4 border-t-2 border-bizn-black"
            >
              <div className="flex flex-col space-y-1">
                {mainNavItems.map((item) => {
                   const Icon = item.icon;
                   return(
                      <NavLink
                        key={item.key}
                        to={item.path}
                        className={({isActive}) => 
                          `flex items-center py-3 px-3 rounded-md text-bizn-black hover:bg-bizn-sky/30 transition-colors font-medium 
                          ${isActive ? 'text-primary bg-bizn-sky/40 font-semibold' : ''}`
                        }
                        onClick={() => handleNavClick(item.path)}
                      >
                        {({isActive}) => ( // Pass isActive to the children function
                            <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-primary' : 'text-bizn-black/70'}`} />
                        )}
                        {item.label}
                      </NavLink>
                   );
                  })}
              </div>
            </motion.nav>
          )}
        </div>
      </motion.header>
      <NewsletterModal 
        open={isNewsletterOpen} 
        onOpenChange={setIsNewsletterOpen} 
      />
    </>
  );
}