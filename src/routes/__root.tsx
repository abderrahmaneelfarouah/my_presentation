import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import SEO from '../components/SEO'
import WhatsAppFloat from '../components/WhatsAppFloat'
import { ThemeProvider } from '../contexts/ThemeContext'
import { MenuProvider } from '../contexts/MenuContext'
import { useMenu } from '../hooks/useMenu'
import { useAdSenseScript } from '../utils/adsense'
import { AdSenseDebug } from '../components/AdSenseDebug'
import { SOCIAL_LINKS } from '../utils/constants'

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center page-shell">
      <div className="text-center px-5">
        <h1 className="text-4xl font-bold text-text-main mb-4">404</h1>
        <p className="text-lg text-text-secondary mb-8">Page non trouvée</p>
        <p className="text-text-secondary mb-8">La page que vous cherchez n'existe pas ou a été déplacée.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-colors">Retour à l'accueil</Link>
      </div>
    </div>
  );
}

const socialProfiles = [
  { name: 'X / Twitter', url: SOCIAL_LINKS.TWITTER },
  { name: 'YouTube', url: SOCIAL_LINKS.YOUTUBE },
  { name: 'LinkedIn', url: SOCIAL_LINKS.LINKEDIN },
  { name: 'TikTok', url: SOCIAL_LINKS.TIKTOK },
];

function RootComponent() {
  const { isMenuOpen } = useMenu()
  useAdSenseScript()

  return (
    <HelmetProvider>
      <SEO />
      <a href="#main-content" className="skip-link">Aller au contenu principal</a>
      <AdSenseDebug />
      <div className="page-shell flex flex-col min-h-screen w-full mx-auto transition-all duration-300 ease-out">
        <header role="banner" className="sticky top-0 z-50"><Navbar /></header>
        <main role="main" id="main-content" className={`flex-1 h-auto transition-all duration-500 ease-out ${isMenuOpen ? 'pointer-events-none blur-sm scale-[0.98]' : ''}`}>
          <div className="h-full"><Outlet /></div>
        </main>
        <WhatsAppFloat />

        <footer role="contentinfo" className="py-10 text-center border-t border-border-color bg-surface transition-all duration-300">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <p className="tracking-normal font-medium text-sm sm:text-base mb-4 text-text-secondary">
              &copy; 2025 - {new Date().getFullYear()} Abderrahmane El Farouah <span className="font-bold tracking-[0.12em] text-sky-500">ABDEDEVLAB</span>. Tous droits réservés.
            </p>
            <nav aria-label="Réseaux sociaux" className="flex flex-wrap justify-center gap-3 mb-5">
              {socialProfiles.map(({ name, url }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full border border-border-color text-xs sm:text-sm font-medium text-text-secondary hover:border-accent hover:text-accent transition-colors">
                  {name}
                </a>
              ))}
            </nav>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm mb-5">
              <Link to="/mentions-legales" className="text-accent hover:text-accent-foreground transition-colors font-medium hover:underline underline-offset-4">Mentions légales</Link>
              <span className="text-text-muted">•</span>
              <Link to="/confidentialite" className="text-accent hover:text-accent-foreground transition-colors font-medium hover:underline underline-offset-4">Confidentialité</Link>
              <span className="text-text-muted">•</span>
              <Link to="/cgv" className="text-accent hover:text-accent-foreground transition-colors font-medium hover:underline underline-offset-4">CGV</Link>
            </div>
            <div className="flex flex-wrap justify-center gap-3 text-xs text-text-muted">
              <span className="font-medium">Expertises :</span>
              <Link to="/developpeur-angular-freelance" className="hover:text-accent transition-colors">Angular Freelance</Link>
              <span>•</span>
              <Link to="/developpeur-laravel-freelance" className="hover:text-accent transition-colors">Laravel Freelance</Link>
              <span>•</span>
              <Link to="/creation-site-web-yvelines" className="hover:text-accent transition-colors">Site Web Yvelines</Link>
              <span>•</span>
              <Link to="/applications-web-sur-mesure" className="hover:text-accent transition-colors">Applications Sur Mesure</Link>
            </div>
          </div>
        </footer>
      </div>
    </HelmetProvider>
  )
}

function RootWithProviders() {
  return (
    <ThemeProvider>
      <MenuProvider><RootComponent /></MenuProvider>
    </ThemeProvider>
  )
}

export const Route = createRootRoute({ component: RootWithProviders, notFoundComponent: NotFound })
