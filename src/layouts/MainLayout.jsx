import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Toast from '../components/Toast';
import { useSiteApp } from '../hooks/useSiteApp';

export default function MainLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useSiteApp({ menuOpen, setMenuOpen });

  return (
    <>
      <Header solid={!isHome} menuOpen={menuOpen} onOpenMenu={setMenuOpen} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} isHome={isHome} />
      <Outlet />
      <Footer isHome={isHome} />
      <WhatsAppFloat />
      <Toast />
    </>
  );
}
