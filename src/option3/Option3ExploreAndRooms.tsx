import React from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import { ROOM_CATEGORIES, RoomCategory } from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { EXPLORE_ITEMS, ExploreCardItem, LanguageCode, OPTION3_COPY } from './option3Data';
import { HorizontalScrollRow, ResortCard } from './Option3Primitives';
import { useLanguage } from '../i18n/LanguageContext';

interface Option3ExploreAndRoomsProps {
  lang: LanguageCode;
  activeExplore: ExploreCardItem | null;
  onSelectExplore: (item: ExploreCardItem | null) => void;
  activeRoom: RoomCategory | null;
  onSelectRoom: (room: RoomCategory | null) => void;
  onScrollToBooking: () => void;
}

export const Option3ExploreAndRooms: React.FC<Option3ExploreAndRoomsProps> = ({
  lang,
  activeExplore,
  onSelectExplore,
  activeRoom,
  onSelectRoom,
  onScrollToBooking,
}) => {
  const t = OPTION3_COPY[lang].sections;
  const { t: globalT } = useLanguage();
  const localizedRoom = activeRoom ? globalT.rooms[activeRoom.id] : undefined;

  return (
    <>
      {/* 4. EXPLORE (horizontal scroll cards) */}
      <section id="opt3-explore" className="py-8 sm:py-10 lg:py-16 bg-[#f7fafb] border-t border-slate-200/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 mb-4 lg:mb-2">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
            {t.exploreKicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-medium text-[#1f335c] leading-tight">
            {t.exploreTitle}
          </h2>
        </div>

        <HorizontalScrollRow ariaLabel="Explore Ocean Paradise Resort">
          {EXPLORE_ITEMS.map((item) => (
            <ResortCard
              key={item.id}
              image={item.image}
              alt={`${item.title} at Ocean Paradise Resort & Spa Zanzibar`}
              meta={item.kicker}
              title={item.title}
              description={item.summary}
              primaryActionLabel={t.details}
              onPrimaryAction={() => onSelectExplore(item)}
            />
          ))}
        </HorizontalScrollRow>
      </section>

      {/* 5. ROOMS (horizontal scroll cards, same card style) */}
      <section id="opt3-rooms" className="py-8 sm:py-10 lg:py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 mb-4 lg:mb-2">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
            {t.roomsKicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-medium text-[#1f335c] leading-tight">
            {t.roomsTitle}
          </h2>
        </div>

        <HorizontalScrollRow ariaLabel="Resort Rooms and Suites">
          {ROOM_CATEGORIES.map((room) => {
            const loc = globalT.rooms[room.id];
            return (
              <ResortCard
                key={room.id}
                image={room.image}
                alt={`${loc?.name ?? room.name} chalet at Ocean Paradise Resort & Spa Zanzibar`}
                meta={`${loc?.roomSize ?? room.roomSize} · ${loc?.view ?? room.view}`}
                title={loc?.name ?? room.name}
                description={loc?.shortDescription ?? room.shortDescription}
                secondaryActionLabel={t.details}
                onSecondaryAction={() => onSelectRoom(room)}
                primaryActionLabel={t.bookNow}
                onPrimaryAction={onScrollToBooking}
                isPrimaryAccent
              />
            );
          })}
        </HorizontalScrollRow>
      </section>

      {/* Explore Detail Modal */}
      {activeExplore && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opt3-explore-modal-title"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => onSelectExplore(null)}
        >
          <div
            className="bg-white max-w-xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-60 bg-slate-100">
              <ImageWithFallback
                src={activeExplore.image}
                alt={activeExplore.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close details"
                onClick={() => onSelectExplore(null)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
                {activeExplore.kicker}
              </p>
              <h3
                id="opt3-explore-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#1f335c] mb-3"
              >
                {activeExplore.title}
              </h3>
              <p className="text-base text-[#394554] leading-relaxed mb-4">
                {activeExplore.details}
              </p>

              <ul className="space-y-2 mb-6">
                {activeExplore.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#394554]">
                    <Check className="w-4 h-4 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <a
                  href={activeExplore.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] rounded-sm"
                >
                  <span>{activeExplore.actionLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectExplore(null)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#1f335c] border border-slate-200 rounded-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Room Detail Modal */}
      {activeRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opt3-room-modal-title"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => onSelectRoom(null)}
        >
          <div
            className="bg-white max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-slate-100">
              <ImageWithFallback
                src={activeRoom.image}
                alt={localizedRoom?.name ?? activeRoom.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label={globalT.common.close}
                onClick={() => onSelectRoom(null)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-7">
              <p className="text-xs font-medium text-[#596575] tabular-nums mb-1">
                {localizedRoom?.roomSize ?? activeRoom.roomSize} · {localizedRoom?.roomCount ?? activeRoom.roomCount} · {localizedRoom?.location ?? activeRoom.location}
              </p>
              <h3
                id="opt3-room-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#1f335c] mb-3"
              >
                {localizedRoom?.name ?? activeRoom.name}
              </h3>
              <p className="text-base text-[#394554] leading-relaxed mb-5">
                {localizedRoom?.fullDescription ?? activeRoom.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#f7fafb] border border-slate-200 rounded-sm text-sm mb-5">
                <div>
                  <p className="text-xs font-semibold text-[#596575]">{globalT.accommodationPage.bedConfig}</p>
                  <p className="text-[#1f335c] font-medium mt-0.5">{localizedRoom?.bedType ?? activeRoom.bedType}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#596575]">{globalT.accommodationPage.maxOccupancy}</p>
                  <p className="text-[#1f335c] font-medium mt-0.5">{localizedRoom?.maxOccupancy ?? activeRoom.maxOccupancy}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#596575]">{globalT.accommodationPage.outdoorSpace}</p>
                  <p className="text-[#1f335c] font-medium mt-0.5">{localizedRoom?.outdoorSpace ?? activeRoom.outdoorSpace}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#596575]">{globalT.accommodationPage.interconnecting}</p>
                  <p className="text-[#1f335c] font-medium mt-0.5">{localizedRoom?.interconnecting ?? activeRoom.interconnecting}</p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {(localizedRoom?.features ?? activeRoom.features).map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-[#394554]">
                    <Check className="w-4 h-4 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onSelectRoom(null);
                    onScrollToBooking();
                  }}
                  className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] rounded-sm cursor-pointer"
                >
                  {t.bookNow}
                </button>
                <a
                  href={activeRoom.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#1f335c] border border-slate-200 hover:border-[#00afc0] rounded-sm"
                >
                  <span>{globalT.common.officialRoomPage}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
