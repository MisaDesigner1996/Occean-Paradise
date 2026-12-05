import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { RESORT_CONTACT, RESORT_LOGO } from '../data/resortData';
import { useLanguage } from '../i18n/LanguageContext';

export type Option4CurrentPage = 'home' | 'accommodation' | 'contact';

interface Option4NavDrawerProps {
  open: boolean;
  onClose: () => void;
  currentPage: Option4CurrentPage;
  onNavigateHome: (sectionSelector?: string) => void;
  onOpenAccommodation?: () => void;
  onOpenContact?: () => void;
  onScrollTo?: (selector: string) => void;
  primaryCtaLabel: string;
  onPrimaryCta: () => void;
}

export const Option4NavDrawer: React.FC<Option4NavDrawerProps> = ({
  open,
  onClose,
  currentPage,
  onNavigateHome,
  onOpenAccommodation,
  onOpenContact,
  onScrollTo,
  primaryCtaLabel,
  onPrimaryCta,
}) => {
  const { t } = useLanguage();
  const dn = t.drawerNav;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const scrollOrNavigateHome = (selector: string) => {
    onClose();
    if (currentPage === 'home' && onScrollTo) {
      onScrollTo(selector);
    } else {
      onNavigateHome(selector);
    }
  };

  const menuItems: Array<{
    id: string;
    label: string;
    href: string;
    isActive?: boolean;
    onClick: () => void;
  }> = [
    {
      id: 'home',
      label: dn.home,
      href: '#opt4-hero',
      isActive: currentPage === 'home',
      onClick: () => {
        if (currentPage === 'home') {
          scrollOrNavigateHome('#opt4-hero');
        } else {
          onClose();
          onNavigateHome();
        }
      },
    },
    {
      id: 'accommodation',
      label: dn.accommodation,
      href: '#room',
      isActive: currentPage === 'accommodation',
      onClick: () => {
        if (currentPage === 'accommodation' && onScrollTo) {
          onClose();
          onScrollTo('#room');
        } else if (onOpenAccommodation) {
          onClose();
          onOpenAccommodation();
        } else {
          scrollOrNavigateHome('#opt4-highlights');
        }
      },
    },
    {
      id: 'special-offers',
      label: dn.specialOffers,
      href: '#opt4-offers-scroll',
      onClick: () => scrollOrNavigateHome('#opt4-offers-scroll'),
    },
    {
      id: 'resort',
      label: dn.resort,
      href: '#opt4-welcome',
      onClick: () => scrollOrNavigateHome('#opt4-welcome'),
    },
    {
      id: 'services-directory',
      label: dn.servicesDirectory,
      href: '#opt4-contact-info-scroll',
      onClick: () => scrollOrNavigateHome('#opt4-contact-info-scroll'),
    },
    {
      id: 'dining-bars',
      label: dn.diningBars,
      href: '#opt4-explore',
      onClick: () => scrollOrNavigateHome('#opt4-explore'),
    },
    {
      id: 'conferences',
      label: dn.conferences,
      href: '#opt4-highlights',
      onClick: () => scrollOrNavigateHome('#opt4-highlights'),
    },
    {
      id: 'health-recreation',
      label: dn.healthRecreation,
      href: '#opt4-wellness',
      onClick: () => scrollOrNavigateHome('#opt4-wellness'),
    },
    {
      id: 'weddings-honeymoons',
      label: dn.weddingsHoneymoons,
      href: '#opt4-weddings',
      onClick: () => scrollOrNavigateHome('#opt4-weddings'),
    },
    {
      id: 'about-zanzibar',
      label: dn.aboutZanzibar,
      href: '#opt4-about-scroll',
      onClick: () => scrollOrNavigateHome('#opt4-about-scroll'),
    },
    {
      id: 'community-project',
      label: dn.communityProject,
      href: '#opt4-contact-info-scroll',
      onClick: () => scrollOrNavigateHome('#opt4-contact-info-scroll'),
    },
    {
      id: 'contact-us',
      label: dn.contactUs,
      href: '#contact-details',
      isActive: currentPage === 'contact',
      onClick: () => {
        if (currentPage === 'contact' && onScrollTo) {
          onClose();
          onScrollTo('#contact-details');
        } else if (onOpenContact) {
          onClose();
          onOpenContact();
        } else {
          scrollOrNavigateHome('#opt4-contact-info-scroll');
        }
      },
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resort Navigation"
      className="fixed inset-0 z-50 bg-[#081523]/60 backdrop-blur-xs flex"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[340px] bg-[#00afc0] text-white h-full overflow-y-auto px-7 py-6 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-6 mb-4 border-b border-white/20">
            <a
              href="#opt4-hero"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage === 'home') {
                  scrollOrNavigateHome('#opt4-hero');
                } else {
                  onClose();
                  onNavigateHome();
                }
              }}
              aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
              className="inline-flex items-center"
            >
              <img
                src={RESORT_LOGO}
                alt="Ocean Paradise Resort & Spa Zanzibar"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
            </a>
            <button
              type="button"
              aria-label={t.common.closeMenuAria}
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center text-white hover:text-[#1f335c] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Main Resort Menu" className="flex flex-col space-y-1">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={item.isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  item.onClick();
                }}
                className={`py-2 font-['Barlow_Condensed',sans-serif] text-[19px] font-normal leading-snug tracking-[0.015em] transition-all hover:translate-x-1 ${
                  item.isActive
                    ? 'text-white underline decoration-white/80 underline-offset-4'
                    : 'text-white/95 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-white/20 space-y-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onPrimaryCta();
            }}
            className="w-full min-h-[44px] bg-white hover:bg-[#1f335c] text-[#00afc0] hover:text-white text-xs font-semibold tracking-wider uppercase rounded-xs transition-colors cursor-pointer"
          >
            {primaryCtaLabel}
          </button>
          <p className="text-xs text-white/90 text-center tabular-nums">
            {RESORT_CONTACT.phone} · {RESORT_CONTACT.email}
          </p>
        </div>
      </div>
    </div>
  );
};
