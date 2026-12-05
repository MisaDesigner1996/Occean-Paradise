import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Plus, RotateCcw, Search, Tag, X } from 'lucide-react';
import {
  PageKey,
  SEARCH_PAGES,
  SearchResultItem,
  SeoTagsMap,
  SiteLayoutMode,
  clearSearchHighlights,
  highlightMatchInSection,
  loadSeoTagsMap,
  resetSeoTagsMap,
  saveSeoTagsMap,
  searchSiteContent,
} from '../utils/siteSearch';

import { useLanguage } from '../i18n/LanguageContext';

interface MenuSearchBarProps {
  layout: SiteLayoutMode;
  variant?: 'dark' | 'light';
  placeholder?: string;
  onBeforeNavigate?: (item: SearchResultItem) => void;
}

export const MenuSearchBar: React.FC<MenuSearchBarProps> = ({
  layout,
  variant = 'dark',
  placeholder,
  onBeforeNavigate,
}) => {
  const { t } = useLanguage();
  const effectivePlaceholder = placeholder ?? t.search.placeholder;
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [seoTags, setSeoTags] = useState<SeoTagsMap>(() => loadSeoTagsMap());
  const [tagEditorOpen, setTagEditorOpen] = useState(false);
  const [activeHighlightLabel, setActiveHighlightLabel] = useState<string | null>(null);
  const [newTagByPage, setNewTagByPage] = useState<Partial<Record<PageKey, string>>>({});

  const results = useMemo(
    () => searchSiteContent(query, seoTags, layout),
    [query, seoTags, layout]
  );

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectResult = (item: SearchResultItem) => {
    const searchTerm = query.trim();
    setOpen(false);
    if (onBeforeNavigate) {
      onBeforeNavigate(item);
    }

    window.setTimeout(() => {
      const count = highlightMatchInSection(item.selector, searchTerm);
      if (count > 0) {
        setActiveHighlightLabel(`Highlighted "${searchTerm}" in ${item.pageName}`);
      } else if (item.matchedTag) {
        setActiveHighlightLabel(`${item.pageName} · Tag "${item.matchedTag}"`);
      } else {
        setActiveHighlightLabel(item.pageName);
      }
    }, 80);
  };

  const handleClearQuery = () => {
    setQuery('');
    clearSearchHighlights();
    setActiveHighlightLabel(null);
    inputRef.current?.focus();
  };

  const handleAddTag = (pageKey: PageKey) => {
    const val = (newTagByPage[pageKey] || '').trim();
    if (!val) return;
    const existing = seoTags[pageKey] || [];
    if (existing.some((t) => t.toLowerCase() === val.toLowerCase())) {
      setNewTagByPage((prev) => ({ ...prev, [pageKey]: '' }));
      return;
    }
    const updated: SeoTagsMap = {
      ...seoTags,
      [pageKey]: [...existing, val],
    };
    setSeoTags(updated);
    saveSeoTagsMap(updated);
    setNewTagByPage((prev) => ({ ...prev, [pageKey]: '' }));
  };

  const handleRemoveTag = (pageKey: PageKey, tagToRemove: string) => {
    const updated: SeoTagsMap = {
      ...seoTags,
      [pageKey]: (seoTags[pageKey] || []).filter((t) => t !== tagToRemove),
    };
    setSeoTags(updated);
    saveSeoTagsMap(updated);
  };

  const handleResetTags = () => {
    const defaults = resetSeoTagsMap();
    setSeoTags(defaults);
  };

  const isDark = variant === 'dark';

  return (
    <>
      <div ref={containerRef} className="relative shrink-0">
        {/* Clean Search Icon Trigger inside Menu Bar */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close search' : 'Open search'}
          aria-expanded={open}
          className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${
            isDark
              ? 'text-white/95 hover:text-[#6ce6f2]'
              : 'text-[#1f335c] hover:text-[#00afc0]'
          }`}
        >
          {open ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
        </button>

        {/* Compact Search Box + Live Results Panel */}
        {open && (
          <div
            role="region"
            aria-label="Website search"
            className="fixed sm:absolute left-3 right-3 sm:left-auto sm:right-0 top-[58px] sm:top-full sm:mt-2 sm:w-[400px] max-h-[75vh] flex flex-col bg-white text-[#1e293b] border border-slate-200 shadow-2xl rounded-sm z-50 overflow-hidden"
          >
            {/* Compact Search Input Bar */}
            <div className="p-3 border-b border-slate-200 bg-white">
              <div className="flex items-center gap-2 h-10 px-3 rounded-xs border border-slate-300 bg-[#f7fafb] focus-within:bg-white focus-within:border-[#00afc0]">
                <Search className="w-4 h-4 text-[#00afc0] shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    const next = e.target.value;
                    setQuery(next);
                    if (!next.trim()) {
                      clearSearchHighlights();
                      setActiveHighlightLabel(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && results.length > 0) {
                      e.preventDefault();
                      handleSelectResult(results[0]);
                    }
                  }}
                  placeholder={effectivePlaceholder}
                  aria-label="Search resort website"
                  className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-[#1f335c] placeholder:text-[#596575] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={handleClearQuery}
                    aria-label="Clear search"
                    className="shrink-0 flex items-center justify-center w-6 h-6 text-[#596575] hover:text-[#1f335c] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Meta Bar & SEO Tags Trigger */}
            <div className="px-3.5 py-2 bg-[#f7fafb] border-b border-slate-200 flex items-center justify-between text-[11px] text-[#596575]">
              <span>
                {query.trim().length > 0
                  ? results.length > 0
                    ? results.length === 1
                      ? t.search.matchingSingle
                      : `${results.length} ${t.search.matchingPlural}`
                    : t.search.searchResults
                  : t.search.typeToSearch}
              </span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setTagEditorOpen(true);
                }}
                className="inline-flex items-center gap-1 text-[#00afc0] hover:text-[#1f335c] font-medium cursor-pointer"
              >
                <Tag className="w-3 h-3" aria-hidden="true" />
                <span>{t.search.manageTags}</span>
              </button>
            </div>

            {/* Results List */}
            {query.trim().length > 0 && (
              <div className="overflow-y-auto divide-y divide-slate-100">
                {results.length > 0 ? (
                  results.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleSelectResult(item)}
                      className="w-full px-4 py-3 text-left hover:bg-[#f7fafb] transition-colors flex items-start justify-between gap-3 group cursor-pointer"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#00afc0]">
                            {item.pageName}
                          </span>
                          {item.matchedTag && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#f7fafb] border border-slate-200 text-[10px] text-[#596575] rounded-xs">
                              Tag: {item.matchedTag}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-[13px] font-medium text-[#1f335c] group-hover:text-[#00afc0] transition-colors">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#596575] leading-relaxed line-clamp-2">
                          {item.snippet}
                        </p>
                      </div>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#00afc0] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-6 text-center space-y-2">
                    <p className="text-xs sm:text-sm font-medium text-[#1f335c]">
                      {t.search.noResults}
                    </p>
                    <p className="text-[11px] text-[#596575]">{t.search.noResultsHint}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Discreet Clear-Highlight Pill when a match is actively highlighted on page */}
      {activeHighlightLabel && (
        <div className="fixed bottom-3 left-3 sm:left-5 z-40 inline-flex items-center gap-2 px-3 py-1.5 bg-[#1f335c] text-white text-xs rounded-full shadow-lg border border-white/15 max-w-[calc(100vw-24px)]">
          <span className="w-2 h-2 rounded-full bg-[#fef08a] shrink-0" aria-hidden="true" />
          <span className="truncate">{activeHighlightLabel}</span>
          <button
            type="button"
            onClick={() => {
              clearSearchHighlights();
              setActiveHighlightLabel(null);
            }}
            aria-label="Clear search highlight"
            className="p-0.5 hover:text-[#6ce6f2] cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Editable Page-Specific SEO Search Tags Modal */}
      {tagEditorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Page Search Tags & Hidden Keywords"
          className="fixed inset-0 z-[60] bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setTagEditorOpen(false)}
        >
          <div
            className="bg-white text-[#1e293b] max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-base sm:text-lg font-medium text-[#1f335c]">
                  Page SEO Search Tags &amp; Hidden Keywords
                </h3>
                <p className="text-xs text-[#596575]">
                  Add or edit searchable keywords for any section—included in search results even if
                  not shown in visible copy.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close tag editor"
                onClick={() => setTagEditorOpen(false)}
                className="w-10 h-10 bg-slate-100 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 space-y-4">
              {SEARCH_PAGES.map((page) => {
                const tags = seoTags[page.key] || [];
                const inputVal = newTagByPage[page.key] || '';
                return (
                  <div
                    key={page.key}
                    className="p-3.5 border border-slate-200 rounded-sm bg-[#f7fafb] space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#00afc0]">
                          {page.pageName}
                        </span>
                        <p className="text-xs font-medium text-[#1f335c]">{page.title}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-slate-200 text-[11px] text-[#1f335c] rounded-xs"
                        >
                          <span>{tag}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(page.key, tag)}
                            aria-label={`Remove tag ${tag} from ${page.pageName}`}
                            className="text-[#596575] hover:text-[#a92c3c] cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleAddTag(page.key);
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={inputVal}
                        onChange={(e) =>
                          setNewTagByPage((prev) => ({ ...prev, [page.key]: e.target.value }))
                        }
                        placeholder={`Add hidden keyword for ${page.pageName}...`}
                        className="flex-1 h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-xs text-[#1f335c] focus:outline-none focus:border-[#00afc0]"
                      />
                      <button
                        type="submit"
                        className="h-9 px-3 inline-flex items-center gap-1 text-xs font-medium bg-[#1f335c] hover:bg-[#00afc0] text-white rounded-xs cursor-pointer shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </form>
                  </div>
                );
              })}
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleResetTags}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#596575] hover:text-[#1f335c] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
              <button
                type="button"
                onClick={() => setTagEditorOpen(false)}
                className="min-h-[38px] px-5 text-xs font-semibold uppercase tracking-wider text-white bg-[#00afc0] hover:bg-[#1f335c] rounded-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
