/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HeaderOptionTwoHero } from './components/HeaderOptionTwoHero';
import { BookingEngine } from './components/BookingEngine';
import { AboutSection } from './components/AboutSection';
import { AccommodationSection } from './components/AccommodationSection';
import { DiningSection } from './components/DiningSection';
import { SpaSection } from './components/SpaSection';
import { RecreationSection } from './components/RecreationSection';
import { WeddingsSection } from './components/WeddingsSection';
import { OffersSection } from './components/OffersSection';
import { ExploreZanzibarSection } from './components/ExploreZanzibarSection';
import { CommunitySection } from './components/CommunitySection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';

import { EditorialNavbar } from './option2/EditorialNavbar';
import { EditorialHero } from './option2/EditorialHero';
import { EditorialAbout } from './option2/EditorialAbout';
import { EditorialAccommodation } from './option2/EditorialAccommodation';
import { EditorialDining } from './option2/EditorialDining';
import { EditorialExperiences } from './option2/EditorialExperiences';
import { EditorialZanzibarOffersCommunity } from './option2/EditorialZanzibarOffersCommunity';
import { EditorialGalleryLocationFooter } from './option2/EditorialGalleryLocationFooter';
import { Option3HomePage } from './option3/Option3HomePage';
import { Option4HomePage } from './option4/Option4HomePage';
import { Option4AccommodationPage } from './option4/Option4AccommodationPage';
import { Option4ContactPage } from './option4/Option4ContactPage';

type DesignConcept = 'option4' | 'option3' | 'editorial2' | 'classic1' | 'overlay1';
type Option4Page = 'home' | 'accommodation' | 'contact';

function AppContent() {
  const { t } = useLanguage();
  const [designConcept, setDesignConcept] = useState<DesignConcept>('option4');
  const [option4Page, setOption4Page] = useState<Option4Page>('contact');
  const [accommodationRoomId, setAccommodationRoomId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedDiningId, setSelectedDiningId] = useState<string | null>(null);

  const switchConcept = (concept: DesignConcept) => {
    setDesignConcept(concept);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAccommodationPage = (roomId: string | null = null) => {
    setDesignConcept('option4');
    setAccommodationRoomId(roomId);
    setOption4Page('accommodation');
    if (!roomId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openContactPage = () => {
    setDesignConcept('option4');
    setOption4Page('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openOption4Home = (sectionSelector?: string) => {
    setDesignConcept('option4');
    setOption4Page('home');
    if (sectionSelector) {
      window.setTimeout(() => {
        const el = document.querySelector(sectionSelector);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b]">
      {designConcept === 'option4' ? (
        option4Page === 'accommodation' ? (
          <Option4AccommodationPage
            initialRoomId={accommodationRoomId}
            onNavigateHome={openOption4Home}
            onNavigateContact={openContactPage}
          />
        ) : option4Page === 'contact' ? (
          <Option4ContactPage
            onNavigateHome={openOption4Home}
            onNavigateAccommodation={openAccommodationPage}
          />
        ) : (
          <Option4HomePage
            onOpenAccommodation={openAccommodationPage}
            onOpenContact={openContactPage}
          />
        )
      ) : designConcept === 'option3' ? (
        <Option3HomePage />
      ) : designConcept === 'editorial2' ? (
        <>
          <EditorialNavbar
            onSelectRoom={(roomId) => setSelectedRoomId(roomId)}
            onSelectDining={(venueId) => setSelectedDiningId(venueId)}
          />
          <main className="flex-1">
            <EditorialHero />
            <EditorialAbout />
            <EditorialAccommodation
              selectedRoomId={selectedRoomId}
              onSelectRoom={setSelectedRoomId}
            />
            <EditorialDining
              selectedDiningId={selectedDiningId}
              onSelectDining={setSelectedDiningId}
            />
            <EditorialExperiences />
            <EditorialZanzibarOffersCommunity />
            <EditorialGalleryLocationFooter
              onSelectRoom={(roomId) => setSelectedRoomId(roomId)}
              onSelectDining={(venueId) => setSelectedDiningId(venueId)}
            />
          </main>
        </>
      ) : (
        <>
          {designConcept === 'classic1' && (
            <Navbar
              onSelectRoom={(roomId) => setSelectedRoomId(roomId)}
              onSelectDining={(venueId) => setSelectedDiningId(venueId)}
            />
          )}

          <main className="flex-1">
            {designConcept === 'classic1' ? (
              <HeroSection />
            ) : (
              <HeaderOptionTwoHero
                onSelectRoom={(roomId) => setSelectedRoomId(roomId)}
                onSelectDining={(venueId) => setSelectedDiningId(venueId)}
              />
            )}
            <BookingEngine />
            <AboutSection />
            <AccommodationSection
              selectedRoomId={selectedRoomId}
              onSelectRoom={setSelectedRoomId}
            />
            <DiningSection
              selectedDiningId={selectedDiningId}
              onSelectDining={setSelectedDiningId}
            />
            <SpaSection />
            <RecreationSection />
            <WeddingsSection />
            <OffersSection />
            <ExploreZanzibarSection />
            <CommunitySection />
            <GallerySection />
            <LocationSection />
            <FinalCtaSection />
          </main>

          <Footer />
        </>
      )}

      {/* Discreet Design Option Switcher */}
      <div
        role="group"
        aria-label="Homepage and inside page switcher"
        className={`fixed bottom-3 z-40 inline-flex items-center p-1 bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg rounded-full text-[11px] sm:text-xs ${
          designConcept === 'overlay1' ? 'right-22' : 'right-3 sm:right-5'
        }`}
      >
        <button
          type="button"
          onClick={() => openAccommodationPage()}
          className={`px-2.5 sm:px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
            designConcept === 'option4' && option4Page === 'accommodation'
              ? 'bg-[#00afc0] text-white'
              : 'text-[#475569] hover:text-[#1f335c]'
          }`}
        >
          {t.switcher.accommodationPage}
        </button>
        <button
          type="button"
          onClick={() => openContactPage()}
          className={`px-2.5 sm:px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
            designConcept === 'option4' && option4Page === 'contact'
              ? 'bg-[#00afc0] text-white'
              : 'text-[#475569] hover:text-[#1f335c]'
          }`}
        >
          {t.switcher.contactPage}
        </button>
        <button
          type="button"
          onClick={() => openOption4Home()}
          className={`px-2.5 sm:px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
            designConcept === 'option4' && option4Page === 'home'
              ? 'bg-[#1f335c] text-white'
              : 'text-[#475569] hover:text-[#1f335c]'
          }`}
        >
          {t.switcher.homeReference}
        </button>
        <button
          type="button"
          onClick={() => switchConcept('option3')}
          className={`px-2.5 sm:px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
            designConcept === 'option3'
              ? 'bg-[#00afc0] text-white'
              : 'text-[#475569] hover:text-[#1f335c]'
          }`}
        >
          Option 3
        </button>
        <button
          type="button"
          onClick={() => switchConcept('editorial2')}
          className={`hidden md:inline-flex px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
            designConcept === 'editorial2'
              ? 'bg-[#1f335c] text-white'
              : 'text-[#475569] hover:text-[#1f335c]'
          }`}
        >
          Option 2
        </button>
        <button
          type="button"
          onClick={() => switchConcept('classic1')}
          className={`hidden md:inline-flex px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
            designConcept === 'classic1'
              ? 'bg-[#00afc0] text-white'
              : 'text-[#475569] hover:text-[#1f335c]'
          }`}
        >
          Option 1
        </button>
      </div>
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
