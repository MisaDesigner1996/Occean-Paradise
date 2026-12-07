import React, { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import {
  DINING_VENUES,
  DiningVenue,
  GALLERY_ITEMS,
  RESORT_CONTACT,
  ROOM_CATEGORIES,
  RoomCategory,
  SPECIAL_OFFERS,
  SpecialOffer,
} from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useLanguage } from '../i18n/LanguageContext';
import { Option4HeroAndWelcome } from './Option4HeroAndWelcome';
import { Option4ShowcaseSections, Option4WeddingsSection } from './Option4ShowcaseSections';
import { Option4LocationGalleryNewsFooter } from './Option4LocationGalleryNewsFooter';
import { ResortServiceItem } from './option4ServicesData';
import { Option4HighlightScrollSection } from './Option4HighlightScrollSection';
import { ResortHighlightBlock } from './option4HighlightsData';
import { Option4OffersScrollSection } from './Option4OffersScrollSection';
import { OfferScrollBlockItem } from './option4OffersScrollData';
import { Option4AboutScrollSection } from './Option4AboutScrollSection';
import { AboutScrollBlockItem } from './option4AboutScrollData';
import { Option4ContactInfoScrollSection } from './Option4ContactInfoScrollSection';
import { ContactInfoScrollBlockItem } from './option4ContactInfoScrollData';

interface Option4HomePageProps {
  onOpenAccommodation?: (roomId?: string | null) => void;
  onOpenContact?: () => void;
}

type InfoModalKey =
  | 'wellness'
  | 'weddings'
  | 'recreation'
  | 'meetings'
  | 'community'
  | 'zanzibar'
  | 'servicesDirectory'
  | 'brochure';

export const Option4HomePage: React.FC<Option4HomePageProps> = ({
  onOpenAccommodation,
  onOpenContact,
}) => {
  const { t } = useLanguage();
  const [readMoreOpen, setReadMoreOpen] = useState(false);
  const [roomsModalOpen, setRoomsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory>(ROOM_CATEGORIES[0]);
  const [diningModalOpen, setDiningModalOpen] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<DiningVenue>(DINING_VENUES[0]);
  const [infoModalKey, setInfoModalKey] = useState<InfoModalKey | null>(null);
  const [activeOffer, setActiveOffer] = useState<SpecialOffer | null>(null);
  const [galleryIdx, setGalleryIdx] = useState<number | null>(null);

  const infoModal = useMemo(() => {
    if (!infoModalKey) return null;
    switch (infoModalKey) {
      case 'wellness':
        return {
          ...t.wellness.modal,
          image: '/images/opr/spa-lounge.jpg',
          officialUrl: 'https://oceanparadisezanzibar.com/health-recreation/',
        };
      case 'weddings':
        return {
          ...t.weddings.modal,
          image: '/images/opr/weddings-2.jpg',
          officialUrl: 'https://oceanparadisezanzibar.com/weddings-honeymoons/',
        };
      case 'recreation':
        return {
          ...t.modals.recreation,
          image: '/images/opr/rec-1.jpg',
          officialUrl: 'https://oceanparadisezanzibar.com/health-recreation/',
        };
      case 'meetings':
        return {
          ...t.modals.meetings,
          image: '/images/opr/conference-1.jpg',
          officialUrl: 'https://oceanparadisezanzibar.com/conference-incentive-groups/',
        };
      case 'community':
        return {
          ...t.modals.community,
          image: '/images/opr/community-1.jpg',
          officialUrl: 'https://oceanparadisezanzibar.com/community-project/',
        };
      case 'zanzibar':
        return {
          ...t.modals.zanzibar,
          image: '/images/opr/zanzibar-about.jpg',
          officialUrl: 'https://oceanparadisezanzibar.com/about-zanzibar/',
        };
      case 'servicesDirectory':
        return {
          ...t.modals.servicesDirectory,
          image: '/images/opr/slide-2.jpg',
          officialUrl: 'https://oceanparadisezanzibar.com/',
        };
      case 'brochure':
        return {
          ...t.modals.brochure,
          image: '/images/opr/hero-3.jpg',
          officialUrl: RESORT_CONTACT.brochureUrl,
        };
    }
  }, [infoModalKey, t]);

  const localizedSelectedRoom = t.rooms[selectedRoom.id];
  const localizedSelectedVenue = t.dining[selectedVenue.id];
  const localizedActiveOffer = activeOffer ? t.offers[activeOffer.id] : undefined;

  const handleOpenExplore = (service: ResortServiceItem) => {
    if (service.actionType === 'section') {
      const target = document.querySelector(service.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (service.actionType === 'dining-modal') {
      setSelectedVenue(DINING_VENUES[0]);
      setDiningModalOpen(true);
    } else if (service.actionType === 'bars-modal') {
      const bahariBar = DINING_VENUES.find((v) => v.id === 'bahari-bar') || DINING_VENUES[0];
      setSelectedVenue(bahariBar);
      setDiningModalOpen(true);
    } else if (service.actionType === 'meetings-modal') {
      setInfoModalKey('meetings');
    } else {
      setInfoModalKey('recreation');
    }
  };

  const handleSelectHighlightBlock = (block: ResortHighlightBlock) => {
    if (block.actionType === 'section') {
      const target = document.querySelector(block.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (block.actionType === 'room-modal') {
      const match = ROOM_CATEGORIES.find((r) => r.id === block.roomId);
      if (match) setSelectedRoom(match);
      setRoomsModalOpen(true);
    } else if (block.actionType === 'meetings-modal') {
      setInfoModalKey('meetings');
    } else {
      setInfoModalKey('recreation');
    }
  };

  const handleSelectOfferBlock = (block: OfferScrollBlockItem) => {
    const match = SPECIAL_OFFERS.find((o) => o.id === block.offerId);
    if (match) {
      setActiveOffer(match);
    }
  };

  const handleSelectAboutBlock = (item: AboutScrollBlockItem) => {
    if (item.actionType === 'resort-modal') {
      setReadMoreOpen(true);
    } else {
      setInfoModalKey('zanzibar');
    }
  };

  const handleSelectContactInfoBlock = (item: ContactInfoScrollBlockItem) => {
    if (item.actionType === 'location-section') {
      if (onOpenContact) {
        onOpenContact();
        return;
      }
      const target = document.querySelector('#opt4-contact-info-scroll');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    if (item.actionType === 'community-modal') {
      setInfoModalKey('community');
    } else if (item.actionType === 'brochure-modal') {
      setInfoModalKey('brochure');
    } else {
      setInfoModalKey('servicesDirectory');
    }
  };

  const scrollToBooking = () => {
    setRoomsModalOpen(false);
    setActiveOffer(null);
    const el = document.querySelector('#opt4-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const currentGalleryItem = galleryIdx !== null ? GALLERY_ITEMS[galleryIdx] : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b] font-sans">
      <main className="flex-1">
        <Option4HeroAndWelcome
          onOpenReadMore={() => setReadMoreOpen(true)}
          onOpenAccommodation={onOpenAccommodation}
          onOpenContact={onOpenContact}
        />

        <Option4ShowcaseSections
          onOpenExplore={handleOpenExplore}
          onOpenWellnessModal={() => setInfoModalKey('wellness')}
        />

        <Option4HighlightScrollSection
          onSelectBlock={handleSelectHighlightBlock}
          onExploreAllRooms={onOpenAccommodation ? () => onOpenAccommodation() : undefined}
        />

        <Option4WeddingsSection onOpenWeddingsModal={() => setInfoModalKey('weddings')} />

        <Option4OffersScrollSection onSelectOfferBlock={handleSelectOfferBlock} />

        <Option4AboutScrollSection onSelectAboutBlock={handleSelectAboutBlock} />

        <Option4ContactInfoScrollSection
          onSelectContactInfoBlock={handleSelectContactInfoBlock}
        />

        <Option4LocationGalleryNewsFooter
          onOpenGallery={(startIndex = 0) => setGalleryIdx(startIndex)}
          onSelectRoom={(roomId) => {
            if (onOpenAccommodation) {
              onOpenAccommodation(roomId);
              return;
            }
            const match = ROOM_CATEGORIES.find((r) => r.id === roomId);
            if (match) setSelectedRoom(match);
            setRoomsModalOpen(true);
          }}
          onSelectDining={(venueId) => {
            const match = DINING_VENUES.find((v) => v.id === venueId);
            if (match) setSelectedVenue(match);
            setDiningModalOpen(true);
          }}
          onOpenAccommodation={onOpenAccommodation ? () => onOpenAccommodation() : undefined}
          onOpenContact={onOpenContact}
        />
      </main>

      {/* Read More Modal */}
      {readMoreOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.welcome.modalTitle}
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setReadMoreOpen(false)}
        >
          <div
            className="bg-white max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-slate-100">
              <ImageWithFallback
                src="/images/opr/slide-1.jpg"
                alt="Traditional makuti roof chalets surrounded by bougainvillea at Ocean Paradise Zanzibar"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setReadMoreOpen(false)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 text-[#1f335c] hover:bg-[#00afc0] hover:text-white flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <h3 className="font-sans font-normal text-xl uppercase tracking-[0.08em] text-[#1f335c]">
                {t.welcome.modalTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#394554] leading-relaxed">
                {t.welcome.modalP1}
              </p>
              <p className="text-sm sm:text-base text-[#394554] leading-relaxed">
                {t.welcome.modalP2}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <a
                  href={RESORT_CONTACT.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#00afc0] hover:bg-[#1f335c] rounded-xs"
                >
                  <span>{t.welcome.viewBrochure}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setReadMoreOpen(false)}
                  className="min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1f335c] border border-slate-200 cursor-pointer"
                >
                  {t.common.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rooms Explorer Modal */}
      {roomsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.roomsSection.modalHeader}
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setRoomsModalOpen(false)}
        >
          <div
            className="bg-white max-w-3xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between gap-4">
              <h3 className="font-sans font-normal text-lg sm:text-xl uppercase tracking-[0.08em] text-[#1f335c]">
                {t.roomsSection.modalHeader}
              </h3>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setRoomsModalOpen(false)}
                className="w-10 h-10 bg-slate-100 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 sm:px-6 pt-4 flex flex-wrap gap-2 border-b border-slate-100 pb-4">
              {ROOM_CATEGORIES.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className={`px-3 py-2 text-xs font-medium rounded-xs transition-colors cursor-pointer ${
                    selectedRoom.id === room.id
                      ? 'bg-[#1f335c] text-white'
                      : 'bg-[#f7fafb] text-[#475569] hover:text-[#00afc0]'
                  }`}
                >
                  {t.rooms[room.id]?.name ?? room.name}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 aspect-[4/3] overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={selectedRoom.image}
                  alt={localizedSelectedRoom?.name ?? selectedRoom.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs font-medium text-[#00afc0] tabular-nums">
                  {localizedSelectedRoom?.roomSize ?? selectedRoom.roomSize} ·{' '}
                  {localizedSelectedRoom?.roomCount ?? selectedRoom.roomCount} ·{' '}
                  {localizedSelectedRoom?.location ?? selectedRoom.location}
                </p>
                <h4 className="font-sans font-normal tracking-[0.04em] text-2xl text-[#1f335c]">
                  {localizedSelectedRoom?.name ?? selectedRoom.name}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {localizedSelectedRoom?.fullDescription ?? selectedRoom.fullDescription}
                </p>
                <p className="text-xs text-[#596575]">
                  <strong>{t.roomsSection.bedConfigLabel}</strong>{' '}
                  {localizedSelectedRoom?.bedType ?? selectedRoom.bedType}
                </p>
                <div className="pt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#00afc0] hover:bg-[#1f335c] cursor-pointer"
                  >
                    {t.common.checkAvailability}
                  </button>
                  {onOpenAccommodation && (
                    <button
                      type="button"
                      onClick={() => {
                        setRoomsModalOpen(false);
                        onOpenAccommodation(selectedRoom.id);
                      }}
                      className="min-h-[44px] px-4 py-2.5 text-xs font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors cursor-pointer"
                    >
                      {t.roomsSection.openAccommodationPage}
                    </button>
                  )}
                  <a
                    href={selectedRoom.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#1f335c] border border-slate-200"
                  >
                    <span>{t.common.officialRoomPage}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dining Explorer Modal */}
      {diningModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.diningModal.header}
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDiningModalOpen(false)}
        >
          <div
            className="bg-white max-w-3xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between gap-4">
              <h3 className="font-sans font-normal text-lg sm:text-xl uppercase tracking-[0.08em] text-[#1f335c]">
                {t.diningModal.header}
              </h3>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setDiningModalOpen(false)}
                className="w-10 h-10 bg-slate-100 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 sm:px-6 pt-4 flex flex-wrap gap-2 border-b border-slate-100 pb-4">
              {DINING_VENUES.map((venue) => (
                <button
                  key={venue.id}
                  type="button"
                  onClick={() => setSelectedVenue(venue)}
                  className={`px-3 py-2 text-xs font-medium rounded-xs transition-colors cursor-pointer ${
                    selectedVenue.id === venue.id
                      ? 'bg-[#1f335c] text-white'
                      : 'bg-[#f7fafb] text-[#475569] hover:text-[#00afc0]'
                  }`}
                >
                  {t.dining[venue.id]?.name ?? venue.name}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 aspect-[4/3] overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={selectedVenue.image}
                  alt={localizedSelectedVenue?.name ?? selectedVenue.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs font-medium text-[#00afc0]">
                  {localizedSelectedVenue?.tag ?? selectedVenue.tag}
                </p>
                <h4 className="font-sans font-normal tracking-[0.04em] text-2xl text-[#1f335c]">
                  {localizedSelectedVenue?.name ?? selectedVenue.name}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {localizedSelectedVenue?.fullDescription ?? selectedVenue.fullDescription}
                </p>
                <p className="text-xs text-[#596575] tabular-nums">
                  <strong>{t.diningModal.hoursLabel}</strong>{' '}
                  {localizedSelectedVenue?.timing ?? selectedVenue.timing}
                </p>
                <div className="pt-3">
                  <a
                    href={selectedVenue.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#00afc0] hover:bg-[#1f335c]"
                  >
                    <span>{t.common.fullVenuePage}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* General Info Modal */}
      {infoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={infoModal.title}
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInfoModalKey(null)}
        >
          <div
            className="bg-white max-w-xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-100">
              <ImageWithFallback
                src={infoModal.image}
                alt={infoModal.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setInfoModalKey(null)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 text-[#1f335c] hover:bg-[#00afc0] hover:text-white flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00afc0] mb-1">
                {infoModal.kicker}
              </p>
              <h3 className="font-sans font-normal tracking-[0.04em] text-2xl text-[#1f335c] mb-3">
                {infoModal.title}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed mb-4">{infoModal.description}</p>
              <ul className="space-y-2 mb-5">
                {infoModal.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-[#394554]">
                    <Check className="w-4 h-4 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
                <a
                  href={infoModal.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#00afc0] hover:bg-[#1f335c]"
                >
                  <span>{t.common.visitOfficialPage}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setInfoModalKey(null)}
                  className="min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1f335c] border border-slate-200 cursor-pointer"
                >
                  {t.common.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Special Offer Modal */}
      {activeOffer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={localizedActiveOffer?.title ?? activeOffer.title}
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveOffer(null)}
        >
          <div
            className="bg-white max-w-xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-100">
              <ImageWithFallback
                src={activeOffer.image}
                alt={localizedActiveOffer?.title ?? activeOffer.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setActiveOffer(null)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 text-[#1f335c] hover:bg-[#00afc0] hover:text-white flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#00afc0] mb-1 tabular-nums">
                {localizedActiveOffer?.validity ?? activeOffer.validity}
              </p>
              <h3 className="font-sans font-normal tracking-[0.04em] text-2xl text-[#1f335c] mb-3">
                {localizedActiveOffer?.title ?? activeOffer.title}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed mb-4">
                {localizedActiveOffer?.summary ?? activeOffer.summary}
              </p>
              <ul className="space-y-2 mb-5">
                {(localizedActiveOffer?.highlights ?? activeOffer.highlights).map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#394554]">
                    <Check className="w-4 h-4 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#00afc0] hover:bg-[#1f335c] cursor-pointer"
                >
                  {t.common.bookNow}
                </button>
                <a
                  href={activeOffer.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#1f335c] border border-slate-200"
                >
                  <span>{t.common.officialOfferDetails}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {currentGalleryItem && galleryIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentGalleryItem.title}
          className="fixed inset-0 z-50 bg-[#081523]/92 flex items-center justify-center p-4"
          onClick={() => setGalleryIdx(null)}
        >
          <button
            type="button"
            aria-label={t.common.close}
            onClick={() => setGalleryIdx(null)}
            className="absolute top-4 right-4 w-11 h-11 bg-white/15 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryIdx((galleryIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            className="absolute left-4 w-11 h-11 bg-white/15 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryIdx((galleryIdx + 1) % GALLERY_ITEMS.length);
            }}
            className="absolute right-4 w-11 h-11 bg-white/15 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {currentGalleryItem.video ? (
              <video
                key={currentGalleryItem.video}
                src={currentGalleryItem.video}
                poster={currentGalleryItem.image}
                controls
                autoPlay
                loop
                playsInline
                preload="auto"
                aria-label={currentGalleryItem.title}
                className="max-h-[76vh] w-auto max-w-full object-contain bg-black"
              >
                <source src={currentGalleryItem.video} type="video/mp4" />
              </video>
            ) : (
              <img
                src={currentGalleryItem.image}
                alt={currentGalleryItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-auto object-contain"
              />
            )}
            <p className="mt-3 text-sm text-white">
              <span className="text-[#6ce6f2]">
                {t.gallery.categories[currentGalleryItem.category] ?? currentGalleryItem.category}
              </span>{' '}
              · <span>{currentGalleryItem.title}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
