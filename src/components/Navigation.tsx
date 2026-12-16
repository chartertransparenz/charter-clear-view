
import { useState, useEffect, Suspense, lazy } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Phone, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { COMPANY, PHONE_HREF, SHOW_RELOCATION_NOTICE } from "@/config/contact";
import RelocationNotice from "./RelocationNotice";
const CharterRequestForm = lazy(() => import("./CharterRequestForm"));
import ReviereDropdown from "./ReviereDropdown";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    
    if (href.startsWith('#')) {
      const sectionId = href.substring(1);
      
      if (location.pathname === '/') {
        // Already on homepage, just scroll to section
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Navigate to homepage then scroll to section
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else {
      navigate(href);
    }
  };

  const navItems = [
    { href: "/blog", label: "Blog" },
    { href: "/news", label: "Törn-Hinweise" },
    { href: "#partner", label: "Partner" },
    { href: "#flotte", label: "Yachten" },
    { href: "#leistungen", label: "Services" },
    { href: "/faq", label: "FAQ" },
    { href: "/ueber-uns", label: "Über uns" },
    { href: "#kontakt", label: "Kontakt" },
  ];

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-lg border-b border-white/40 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <a href="/" className="block">
              <img 
                src="/lovable-uploads/91b8d598-4457-4e8d-abcf-abab6ff6b7fa.webp" 
                alt="CharterTransparenz Logo" 
                className="h-10 sm:h-12 md:h-14 w-auto hover:opacity-90 transition-smooth cursor-pointer"
              />
            </a>
          </div>

          {/* Desktop Navigation – erst ab 1280 px (xl), damit Logo und Menüpunkte nicht zusammengedrückt werden */}
          <div className="hidden xl:flex items-center gap-6 [@media(min-width:1440px)]:gap-8">
            <ReviereDropdown onNavigate={handleNavClick} />
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="menu-typography whitespace-nowrap hover:text-sunset transition-smooth bg-transparent border-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="flex flex-col items-center gap-0.5 leading-none">
              <Suspense fallback={<Button variant="default" size="sm" className="bg-ocean-dark text-white" disabled>Lädt…</Button>}>
                <CharterRequestForm>
                  <Button
                    variant="default"
                    size="sm"
                    className="bg-ocean-dark hover:bg-ocean-blue text-white border-0 shadow-sm transition-smooth font-sans text-xs font-600 tracking-widest uppercase"
                  >
                    Jetzt Anfrage stellen
                  </Button>
                </CharterRequestForm>
              </Suspense>
              <a
                href={PHONE_HREF}
                className="flex flex-col items-center whitespace-nowrap text-ocean-dark hover:text-sunset transition-smooth"
              >
                {SHOW_RELOCATION_NOTICE && (
                  <span className="text-[10px] font-semibold leading-none text-[#08235A]">
                    Neue Telefonnummer
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-medium leading-tight">
                  <Phone className="w-3 h-3" aria-hidden="true" />
                  {COMPANY.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          {/* Mobile: Telefon + Menü */}
          <div className="xl:hidden flex items-center gap-1">
            <a
              href={PHONE_HREF}
              aria-label={`Anrufen: ${COMPANY.phoneDisplay}`}
              className="inline-flex items-center justify-center w-11 h-11 text-ocean-dark hover:text-sunset transition-smooth"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
            </a>
            <button
              className="p-2 text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation – Höhe auf den sichtbaren Bereich unter dem Header begrenzt, Inhalt scrollt */}
        {isMenuOpen && (
          <div id="mobile-navigation" className="mobile-nav-panel xl:hidden pt-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <a
                href={PHONE_HREF}
                className="mx-4 inline-flex items-center gap-2 py-2 font-medium text-ocean-dark hover:text-sunset transition-smooth"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {COMPANY.phoneDisplay}
              </a>
              <div className="px-4">
                <ReviereDropdown isMobile={true} onNavigate={handleNavClick} />
              </div>
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="menu-typography hover:text-sunset transition-smooth px-4 py-2 text-left bg-transparent border-0 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <div className="px-4">
                <Suspense fallback={<Button variant="default" size="sm" className="w-full bg-[hsl(212_95%_25%)] text-white" disabled>Lädt…</Button>}>
                  <CharterRequestForm>
                    <Button 
                      variant="default" 
                      size="sm" 
                      className="w-full bg-ocean-dark hover:bg-ocean-blue text-white border-0 shadow-sm transition-smooth font-sans text-xs tracking-widest uppercase"
                    >
                      Jetzt Anfrage stellen
                    </Button>
                  </CharterRequestForm>
                </Suspense>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
    <RelocationNotice />
    </>
  );
};

export default Navigation;
