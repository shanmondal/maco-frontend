'use client';

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Search, X, Package, Building2, ChevronRight } from 'lucide-react';
import { searchCatalog, SearchResultItem } from '@/shared/lib/search';

interface NavSearchProps {
  className?: string;
  placeholder?: string;
  onSelectCallback?: () => void;
}

export default function NavSearch({
  className = '',
  placeholder = 'Search products or principals...',
  onSelectCallback,
}: NavSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update suggestions when query changes
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsOpen(false);
      setSelectedIndex(-1);
      return;
    }

    const matches = searchCatalog(query, 7);
    setResults(matches);
    setIsOpen(true);
    setSelectedIndex(-1);
  }, [query]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (item: SearchResultItem) => {
      setIsOpen(false);
      setQuery('');
      setSelectedIndex(-1);
      if (onSelectCallback) {
        onSelectCallback();
      }
      router.push(item.href);
    },
    [router, onSelectCallback]
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || results.length === 0) {
      if (e.key === 'ArrowDown' && query.trim()) {
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < results.length) {
        handleSelect(results[selectedIndex]);
      } else if (results.length > 0) {
        handleSelect(results[0]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    setSelectedIndex(-1);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Search Input Container */}
      <div className="relative flex items-center w-full">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 pointer-events-none" />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim() && results.length > 0) {
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-expanded={isOpen}
          aria-autocomplete="list"
          role="combobox"
          className="h-10 w-full rounded-full border border-slate-300 bg-slate-50/50 pl-10 pr-9 text-sm text-slate-800 placeholder-slate-400 transition-all duration-200 focus:border-[#0066B3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066B3]/20"
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Controlled Search Results Popover */}
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-[calc(100vw-2.5rem)] sm:w-[480px] max-h-[460px] overflow-y-auto rounded-2xl border border-slate-200 bg-white/98 p-2.5 shadow-2xl backdrop-blur-md transition-all">
          {results.length > 0 ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <span>Suggestions ({results.length})</span>
                <span className="text-[10px] font-normal text-slate-400">Press ↑↓ to navigate, Enter to select</span>
              </div>

              {results.map((item, index) => {
                const isSelected = index === selectedIndex;
                const isProduct = item.type === 'product';

                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`flex items-center gap-3.5 rounded-xl p-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/90 text-[#0066B3] shadow-xs'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {/* Thumbnail Image / Icon */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1 shadow-xs overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-contain"
                          width={44}
                          height={44}
                        />
                      ) : isProduct ? (
                        <Package className="h-5 w-5 text-[#0066B3]" />
                      ) : (
                        <Building2 className="h-5 w-5 text-[#F58220]" />
                      )}
                    </div>

                    {/* Title & Metadata */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold text-slate-900">
                          {item.title}
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${
                            isProduct
                              ? 'bg-blue-100/90 text-[#0066B3]'
                              : 'bg-orange-100/90 text-[#F58220]'
                          }`}
                        >
                          {isProduct ? `by ${item.principalName}` : 'Principal'}
                        </span>
                      </div>

                      {item.subtitle && (
                        <p className="line-clamp-1 text-xs text-slate-500 mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>

                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center text-sm text-slate-500">
              No matching products or principals found for &quot;<span className="font-semibold text-slate-700">{query}</span>&quot;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
