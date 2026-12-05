import React, { useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Option4HorizontalScrollTemplate } from './Option4HorizontalScrollTemplate';
import { OPT4_OFFERS_SCROLL_BLOCKS, OfferScrollBlockItem } from './option4OffersScrollData';

interface Option4OffersScrollSectionProps {
  offers?: OfferScrollBlockItem[];
  onSelectOfferBlock: (offer: OfferScrollBlockItem) => void;
}

export const Option4OffersScrollSection: React.FC<Option4OffersScrollSectionProps> = ({
  offers = OPT4_OFFERS_SCROLL_BLOCKS,
  onSelectOfferBlock,
}) => {
  const { t } = useLanguage();

  const localizedOffers = useMemo(
    () =>
      offers.map((offer) => {
        const localized = t.offers[offer.offerId];
        return localized
          ? {
              ...offer,
              title: localized.shortTitle,
              description: localized.scrollDescription,
            }
          : offer;
      }),
    [offers, t.offers]
  );

  return (
    <Option4HorizontalScrollTemplate
      sectionId="opt4-offers-scroll"
      heading={t.offersSection.title}
      paragraphs={[t.offersSection.p1, t.offersSection.p2]}
      items={localizedOffers}
      regionLabel="Special offers horizontal showcase"
      prevAriaLabel="Scroll offers left"
      nextAriaLabel="Scroll offers right"
      cardClassName="w-[74vw] sm:w-[310px] lg:w-[calc(39%-10px)]"
      imageAspectClassName="aspect-[3/4] sm:aspect-[4/4.4]"
      onSelectItem={onSelectOfferBlock}
    />
  );
};
