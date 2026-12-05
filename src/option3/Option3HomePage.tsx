import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ROOM_CATEGORIES,
  RoomCategory,
  SPECIAL_OFFERS,
  SpecialOffer,
} from '../data/resortData';
import { EXPLORE_ITEMS, ExploreCardItem, LanguageCode } from './option3Data';
import { Option3Navbar } from './Option3Navbar';
import { Option3Hero } from './Option3Hero';
import { Option3About } from './Option3About';
import { Option3ExploreAndRooms } from './Option3ExploreAndRooms';
import { Option3OffersFaqMore } from './Option3OffersFaqMore';
import { Option3GalleryReviewFooter } from './Option3GalleryReviewFooter';

export const Option3HomePage: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const lang: LanguageCode = language === 'de' ? 'DE' : language === 'fr' ? 'FR' : 'EN';
  const handleLangChange = (next: LanguageCode) => {
    setLanguage(next === 'DE' ? 'de' : next === 'FR' ? 'fr' : 'en-GB');
  };

  const [activeExplore, setActiveExplore] = useState<ExploreCardItem | null>(null);
  const [activeRoom, setActiveRoom] = useState<RoomCategory | null>(null);
  const [activeOffer, setActiveOffer] = useState<SpecialOffer | null>(null);

  const scrollToBooking = () => {
    const el = document.querySelector('#opt3-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b]">
      {/* 1. Sticky top menu bar */}
      <Option3Navbar
        lang={lang}
        onChangeLang={handleLangChange}
        onJumpToRoom={(roomId) => {
          const match = ROOM_CATEGORIES.find((r) => r.id === roomId);
          if (match) setActiveRoom(match);
        }}
        onJumpToExplore={(exploreId) => {
          const match = EXPLORE_ITEMS.find((e) => e.id === exploreId);
          if (match) setActiveExplore(match);
        }}
        onJumpToOffer={(offerId) => {
          const match = SPECIAL_OFFERS.find((o) => o.id === offerId);
          if (match) setActiveOffer(match);
        }}
      />

      <main className="flex-1">
        {/* 2. Hero (video + tagline + Gulf Hotel style booking widget) */}
        <Option3Hero lang={lang} />

        {/* 3. About / Welcome (intro + 2 pictures + 1 video with play + Read more) */}
        <Option3About lang={lang} />

        {/* 4. Explore & 5. Rooms (horizontal scroll cards) */}
        <Option3ExploreAndRooms
          lang={lang}
          activeExplore={activeExplore}
          onSelectExplore={setActiveExplore}
          activeRoom={activeRoom}
          onSelectRoom={setActiveRoom}
          onScrollToBooking={scrollToBooking}
        />

        {/* 6. Special Offers, 7. FAQ, 8. Tell Me More */}
        <Option3OffersFaqMore
          lang={lang}
          activeOffer={activeOffer}
          onSelectOffer={setActiveOffer}
          onScrollToBooking={scrollToBooking}
        />

        {/* 9. Gallery (images & videos), 10. Guest Review Highlight, 11. Footer */}
        <Option3GalleryReviewFooter lang={lang} />
      </main>
    </div>
  );
};
