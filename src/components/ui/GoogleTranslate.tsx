'use client';

import { useEffect } from 'react';

export function GoogleTranslate() {
    useEffect(() => {
        // Initialize Google Translate
        const initGoogleTranslate = () => {
            // @ts-ignore - Google Translate global
            if (window.google?.translate?.TranslateElement) {
                // @ts-ignore
                new window.google.translate.TranslateElement(
                    {
                        pageLanguage: 'en',
                        autoDisplay: false,
                        includedLanguages: '', // All languages
                    },
                    'google_translate_element'
                );
            }
        };

        // Set up callback
        // @ts-ignore
        window.googleTranslateElementInit = initGoogleTranslate;

        // Load Google Translate script if not already loaded
        if (!document.getElementById('google-translate-script')) {
            const script = document.createElement('script');
            script.id = 'google-translate-script';
            script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            script.async = true;
            document.body.appendChild(script);
        } else {
            // If script already loaded, just initialize
            initGoogleTranslate();
        }
    }, []);

    return (
        <div
            id="google_translate_element"
            className="google-translate-wrapper"
        />
    );
}
