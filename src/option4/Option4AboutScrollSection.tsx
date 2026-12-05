import React, { useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Option4HorizontalScrollTemplate } from './Option4HorizontalScrollTemplate';
import { AboutScrollBlockItem, OPT4_ABOUT_SCROLL_BLOCKS } from './option4AboutScrollData';

interface Option4AboutScrollSectionProps {
  items?: AboutScrollBlockItem[];
  onSelectAboutBlock: (item: AboutScrollBlockItem) => void;
}

export const Option4AboutScrollSection: React.FC<Option4AboutScrollSectionProps> = ({
  items = OPT4_ABOUT_SCROLL_BLOCKS,
  onSelectAboutBlock,
}) => {
  const { t } = useLanguage();

  const localizedItems = useMemo(
    () =>
      items.map((item) => {
        const localized = t.faqSection.items[item.id];
        return localized
          ? { ...item, title: localized.title, description: localized.description }
          : item;
      }),
    [items, t.faqSection.items]
  );

  return (
    <Option4HorizontalScrollTemplate
      sectionId="opt4-about-scroll"
      heading={t.faqSection.title}
      paragraphs={[t.faqSection.subtitle]}
      items={localizedItems}
      regionLabel="FAQ about the resort and Zanzibar horizontal showcase"
      prevAriaLabel="Scroll FAQ section left"
      nextAriaLabel="Scroll FAQ section right"
      cardClassName="w-[calc(50%-10px)] shrink-0"
      imageAspectClassName="h-[333px] sm:h-[347px]"
      rowGapClassName="gap-5"
      onSelectItem={onSelectAboutBlock}
    />
  );
};
