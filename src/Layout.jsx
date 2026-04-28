import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Menu, X, Facebook, Instagram, Phone, Settings } from 'lucide-react';
import AccessibilityToolbar from './components/AccessibilityToolbar';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Sobre', page: 'Sobre', anchor: '' },
  { label: 'Produtos', page: 'Produtos', anchor: '' },
  { label: 'História', page: 'Home', anchor: 'historia' },
  { label: 'Novidades', page: 'Blog', anchor: '' },
  { label: 'Feel The Moment', page: 'Home', anchor: 'feel-the-moment' },
  { label: 'Onde encontrar', page: 'Home', anchor: 'onde-encontrar' },
];

export default function Layout({ children, currentPageName }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [logoUrl, setLogoUrl] = useState('https://chafeelgood.com.br/wp-content/uploads/2025/01/Logo-Feel-Good.png');
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = currentPageName === 'Home';
  const isAdmin_ = currentPageName === 'Admin';

  const isItemActive = (item) => {
    if (item.anchor) return false;
    return currentPageName === item.page;
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    async function checkAdmin() {
      const authed = await base44.auth.isAuthenticated();
      if (authed) {
        const user = await base44.auth.me();
        if (user?.role === 'admin') setIsAdmin(true);
      }
    }
    checkAdmin();

    async function loadLogo() {
      const contents = await base44.entities.SiteContent.filter({ section_key: 'logo' });
      if (contents.length > 0) setLogoUrl(contents[0].value);
    }
    loadLogo();
  }, []);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    if (item.anchor) {
      if (currentPageName === 'Home') {
        const element = document.getElementById(item.anchor);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        navigate(createPageUrl('Home') + '#' + item.anchor);
      }
    } else {
      navigate(createPageUrl(item.page));
    }
    setMobileOpen(false);
  };

  if (isAdmin_) return <>{children}</>;

  // Mobile: transparent on home hero, white after scroll; Desktop: always sage green
  const mobileNavBg = scrolled || !isHome ? 'bg-white/95 backdrop-blur-lg shadow-sm' : 'bg-transparent';
  const mobileTextColor = scrolled || !isHome ? 'text-[#1B5E3B]' : 'text-white';

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" aria-label="Navegação principal">

        {/* Desktop bar — color changes per page */}
        <div className={`hidden md:block ${currentPageName === 'Produtos' ? 'bg-[#B5CC6A]' : currentPageName === 'Blog' ? 'bg-[#8FAF85]' : 'bg-[#D6E4D0]'}`}>
          <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
            {/* Logo */}
            <Link to={createPageUrl('Home')}>
              <img src={logoUrl} alt="Feel Good" className="h-10 transition-all duration-300" />
            </Link>

            {/* Nav items with separators */}
            <div className="flex items-center">
              {NAV_ITEMS.map((item, idx) => (
                <React.Fragment key={item.label}>
                  {idx > 0 && <span className="text-[#1B5E3B]/40 mx-2 select-none">|</span>}
                  <a
                    href={item.anchor ? `#${item.anchor}` : createPageUrl(item.page)}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`text-sm font-medium cursor-pointer transition-all px-1 ${
                      isItemActive(item)
                        ? 'text-[#1B5E3B] font-bold underline underline-offset-4'
                        : 'text-[#1B5E3B] hover:opacity-70'
                    }`}
                  >
                    {item.label}
                  </a>
                </React.Fragment>
              ))}
            </div>

            {/* Right side: social icons + CTA */}
            <div className="flex items-center gap-3">
              <a href="https://www.facebook.com/chafeelgood/" target="_blank" rel="noopener noreferrer"
                className="text-[#1B5E3B] hover:opacity-70 transition-opacity">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/chafeelgood/" target="_blank" rel="noopener noreferrer"
                className="text-[#1B5E3B] hover:opacity-70 transition-opacity">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="tel:08007726566" className="text-[#1B5E3B] hover:opacity-70 transition-opacity">
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://www.americanas.com.br/busca/feel+good+cha"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-5 py-2 bg-[#1B5E3B] text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#0F3A24] transition-colors"
              >
                Compre Online
              </a>
              {isAdmin && (
                <Link to={createPageUrl('Admin')} className="text-[#1B5E3B] hover:opacity-70 transition-opacity ml-1">
                  <Settings className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile bar */}
        <div className={`md:hidden transition-all duration-500 ${mobileNavBg}`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <Link to={createPageUrl('Home')}>
              <img src={logoUrl} alt="Feel Good" className="h-10 transition-all duration-300" />
            </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`${mobileTextColor} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E3B] rounded`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {NAV_ITEMS.map(item => (
                  <a
                    key={item.label}
                    href={item.anchor ? `#${item.anchor}` : createPageUrl(item.page)}
                    onClick={(e) => handleNavClick(e, item)}
                    className="block text-[#1B5E3B] font-medium text-lg cursor-pointer"
                  >
                    {item.label}
                  </a>
                ))}
                {isAdmin && (
                  <Link to={createPageUrl('Admin')} onClick={() => setMobileOpen(false)}
                    className="block text-[#1B5E3B] font-medium text-lg">
                    Admin
                  </Link>
                )}
                <div className="flex gap-4 pt-4 border-t">
                  <a href="https://www.facebook.com/chafeelgood/" target="_blank" rel="noopener noreferrer" className="text-[#1B5E3B]">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="https://www.instagram.com/chafeelgood/" target="_blank" rel="noopener noreferrer" className="text-[#1B5E3B]">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="tel:08007726566" className="text-[#1B5E3B]">
                    <Phone className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Page content */}
      <main id="main-content" tabIndex={-1}>{children}</main>

      <AccessibilityToolbar />
    </div>
  );
}