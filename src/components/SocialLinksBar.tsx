import React from 'react';
import { RESORT_CONTACT } from '../data/resortData';

export interface SocialPlatformItem {
  id: 'facebook' | 'instagram' | 'twitter' | 'linkedin' | 'google' | 'youtube';
  label: string;
  href: string;
}

export const SOCIAL_MEDIA_LINKS: SocialPlatformItem[] = [
  { id: 'facebook', label: 'Facebook', href: RESORT_CONTACT.facebook },
  { id: 'instagram', label: 'Instagram', href: RESORT_CONTACT.instagram },
  { id: 'twitter', label: 'Twitter (X)', href: RESORT_CONTACT.twitter },
  { id: 'linkedin', label: 'LinkedIn', href: RESORT_CONTACT.linkedin },
  { id: 'google', label: 'Google', href: RESORT_CONTACT.google },
  { id: 'youtube', label: 'YouTube', href: RESORT_CONTACT.youtube },
];

export const SocialIconSvg: React.FC<{ id: SocialPlatformItem['id']; className?: string }> = ({
  id,
  className = 'w-4 h-4',
}) => {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.3.2-.5.5-.5z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${className} fill-none stroke-current`}
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M18.9 3H22l-6.8 7.8L23 21h-6.2l-4.9-6.4L6.3 21H3.2l7.3-8.3L1 3h6.3l4.4 5.8L18.9 3zm-1.1 16h1.7L6.3 4.9H4.5L17.8 19z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M6.5 8.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 10h3v9H5v-9zm5 0h2.9v1.3h.1c.4-.8 1.5-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8V19h-3v-4c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V19h-3v-9z" />
        </svg>
      );
    case 'google':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2.1 3v2.5h3.4c2-1.8 3-4.5 3-7.3zM12 22c2.7 0 5-.9 6.7-2.4l-3.4-2.5c-.9.6-2 1-3.3 1-2.5 0-4.7-1.7-5.5-4H3v2.6C4.7 20 8.1 22 12 22zM6.5 14.1c-.2-.6-.3-1.3-.3-2.1s.1-1.5.3-2.1V7.3H3C2.4 8.7 2 10.3 2 12s.4 3.3 1 4.7l3.5-2.6zM12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8C16.9 3 14.7 2 12 2 8.1 2 4.7 4 3 7.3l3.5 2.6c.8-2.3 3-4 5.5-4z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.4 12 10 15.2z" />
        </svg>
      );
  }
};

interface FooterSocialLinksProps {
  variant?: 'arch-light' | 'editorial-list' | 'classic-list' | 'dark-grid';
  align?: 'center-sm-end' | 'start';
  showTags?: boolean;
}

export const FooterSocialLinks: React.FC<FooterSocialLinksProps> = ({
  variant = 'arch-light',
  align = 'center-sm-end',
  showTags = true,
}) => {
  if (variant === 'dark-grid') {
    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {SOCIAL_MEDIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              className="w-10 h-10 rounded-sm bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center transition-colors"
            >
              <SocialIconSvg id={item.id} className="w-4 h-4" />
            </a>
          ))}
        </div>
        {showTags && (
          <p className="text-xs text-[#6ce6f2] tracking-normal normal-case">
            {RESORT_CONTACT.socialHandle} · {RESORT_CONTACT.socialHashtag}
          </p>
        )}
      </div>
    );
  }

  if (variant === 'editorial-list' || variant === 'classic-list') {
    return (
      <div className="space-y-3">
        <div className="space-y-2 text-sm text-[#596575]">
          {SOCIAL_MEDIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-[#394554] hover:text-[#00afc0] transition-colors"
            >
              <SocialIconSvg id={item.id} className="w-4 h-4 text-[#00afc0] shrink-0" />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
        {showTags && (
          <div className="pt-1 text-xs text-[#00afc0] font-medium space-y-0.5 normal-case tracking-normal">
            <p>{RESORT_CONTACT.socialHandle}</p>
            <p className="text-[#596575]">{RESORT_CONTACT.socialHashtag}</p>
          </div>
        )}
      </div>
    );
  }

  const justifyClass =
    align === 'start' ? 'justify-start' : 'justify-center sm:justify-end';
  const textAlignClass = align === 'start' ? 'text-left' : 'text-center sm:text-right';

  return (
    <div className="space-y-2">
      <div className={`flex flex-wrap items-center ${justifyClass} gap-2 pt-1`}>
        {SOCIAL_MEDIA_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:border-[#00afc0] hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center transition-colors"
          >
            <SocialIconSvg id={item.id} className="w-3.5 h-3.5" />
          </a>
        ))}
      </div>
      {showTags && (
        <p
          className={`text-[11px] font-normal tracking-normal normal-case text-[#00afc0] ${textAlignClass}`}
        >
          <span>{RESORT_CONTACT.socialHandle}</span>
          <span className="text-slate-400 mx-1.5" aria-hidden="true">
            ·
          </span>
          <span className="text-[#596575]">{RESORT_CONTACT.socialHashtag}</span>
        </p>
      )}
    </div>
  );
};
