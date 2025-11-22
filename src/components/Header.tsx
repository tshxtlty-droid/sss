import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';

interface HeaderProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const Header = ({ currentLanguage, onLanguageChange }: HeaderProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const langMap: Record<Language, string> = { tr: 'TR', en: 'EN', ru: 'RU' };
  const langOptions: { lang: Language; flag: string; name: string }[] = [
    { lang: 'tr', flag: '🇹🇷', name: 'Türkçe' },
    { lang: 'en', flag: '🇬🇧', name: 'English' },
    { lang: 'ru', flag: '🇷🇺', name: 'Русский' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header className="main-header">
      <div className="container">
        <div className="brand">
          <img src="/logo.svg" alt="Lumi Coffee Logo" className="logo-img" />
          <div className="language-selector" ref={dropdownRef}>
            <button
              className={`lang-button ${isDropdownOpen ? 'active' : ''}`}
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation();
                setIsDropdownOpen(!isDropdownOpen);
              }}
            >
              <i className="fa-solid fa-globe"></i>
              <span>{langMap[currentLanguage]}</span>
              <i className="fa-solid fa-chevron-down"></i>
            </button>
            <div className={`lang-dropdown ${isDropdownOpen ? 'active' : ''}`}>
              {langOptions.map((option) => (
                <button
                  key={option.lang}
                  className={`lang-option ${currentLanguage === option.lang ? 'selected' : ''}`}
                  onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    onLanguageChange(option.lang);
                    setIsDropdownOpen(false);
                  }}
                >
                  <span className="flag">{option.flag}</span>
                  <span>{option.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
