/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Option4HomePage } from './option4/Option4HomePage';
import { Option4AccommodationPage } from './option4/Option4AccommodationPage';
import { Option4ContactPage } from './option4/Option4ContactPage';

type Option4Page = 'home' | 'accommodation' | 'contact';

function resolvePageFromLocation(): Option4Page {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.startsWith('/accommodation') || hash === '#accommodation' || hash === '#/accommodation') {
    return 'accommodation';
  }
  if (
    path.startsWith('/contact') ||
    path.startsWith('/locate') ||
    hash === '#contact' ||
    hash === '#contact-us' ||
    hash === '#/contact'
  ) {
    return 'contact';
  }
  return 'home';
}

function updateBrowserRoute(page: Option4Page) {
  if (typeof window === 'undefined') return;
  const targetPath =
    page === 'accommodation' ? '/accommodation' : page === 'contact' ? '/contact' : '/';
  if (window.location.pathname !== targetPath) {
    try {
      window.history.pushState({ page }, '', targetPath);
    } catch {
      // Ignore history errors in restricted sandboxed contexts
    }
  }
}

function AppContent() {
  const [option4Page, setOption4Page] = useState<Option4Page>(() => resolvePageFromLocation());
  const [accommodationRoomId, setAccommodationRoomId] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setOption4Page(resolvePageFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openAccommodationPage = (roomId: string | null = null) => {
    setAccommodationRoomId(roomId);
    setOption4Page('accommodation');
    updateBrowserRoute('accommodation');
    if (!roomId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const openContactPage = () => {
    setOption4Page('contact');
    updateBrowserRoute('contact');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openOption4Home = (sectionSelector?: string) => {
    setOption4Page('home');
    updateBrowserRoute('home');
    if (sectionSelector) {
      window.setTimeout(() => {
        const el = document.querySelector(sectionSelector);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b]">
      {option4Page === 'accommodation' ? (
        <Option4AccommodationPage
          key="page-accommodation"
          initialRoomId={accommodationRoomId}
          onNavigateHome={openOption4Home}
          onNavigateContact={openContactPage}
        />
      ) : option4Page === 'contact' ? (
        <Option4ContactPage
          key="page-contact"
          onNavigateHome={openOption4Home}
          onNavigateAccommodation={openAccommodationPage}
        />
      ) : (
        <Option4HomePage
          key="page-home"
          onOpenAccommodation={openAccommodationPage}
          onOpenContact={openContactPage}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
