'use client';

import { useState, useRef, useEffect } from 'react';

const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'sw', name: 'Kiswahili', flag: '🇰🇪' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
];

export function LanguageSelector() {
    const [selectedLang, setSelectedLang] = useState('en');
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Load saved language preference
    useEffect(() => {
        const saved = localStorage.getItem('acef-language');
        if (saved) setSelectedLang(saved);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLanguageChange = (code: string) => {
        setSelectedLang(code);
        localStorage.setItem('acef-language', code);
        setIsOpen(false);
        // TODO: Integrate with your i18n library (next-intl, react-i18next, etc.)
        console.log('Language changed to:', code);
    };

    const currentLanguage = languages.find(lang => lang.code === selectedLang) || languages[0];

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Select language"
                title="Change language"
            >
                <span className="text-xl leading-none">{currentLanguage.flag}</span>
                <span className="hidden sm:inline text-sm font-medium text-gray-700 dark:text-gray-300">
                    {currentLanguage.code.toUpperCase()}
                </span>
                <span className="material-symbols-outlined text-[18px] text-gray-600 dark:text-gray-400">
                    expand_more
                </span>
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => handleLanguageChange(lang.code)}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${selectedLang === lang.code
                                    ? 'bg-primary/10 dark:bg-primary/20 text-primary font-semibold'
                                    : 'text-gray-700 dark:text-gray-300'
                                }`}
                        >
                            <span className="text-xl leading-none">{lang.flag}</span>
                            <span className="text-sm">{lang.name}</span>
                            {selectedLang === lang.code && (
                                <span className="material-symbols-outlined text-primary text-[18px] ml-auto">
                                    check
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
