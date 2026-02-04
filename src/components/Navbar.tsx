// src/components/Navbar.tsx
// This component renders the top navigation bar with a fully responsive layout.

import React from 'react';
// Assuming the Icons component exists at this path as per the original file.
import { SunIcon, MoonIcon, LanguageIcon } from './Icons';
import { type Language } from '../App'; // Import the Language type

// --- Logo Imports ---
// Import all logo variants for both light and dark themes.
// Using descriptive names for clarity.
import logoENLight from '../assets/waterah-en.png';
import logoARLight from '../assets/waterah-ar.png';
import logoENDark from '../assets/waterah-en-dark.png';
import logoARDark from '../assets/waterah-ar-dark.png';


// --- Component Props Interface ---
interface NavbarProps {
    isDarkMode: boolean;
    toggleTheme: () => void;
    language: Language;
    toggleLanguage: () => void;
    direction: 'ltr' | 'rtl';
}

// --- Localized Navigation Links ---
// A dictionary for navigation links. This is a scalable pattern for i18n.
const navLinkTranslations: Record<Language, string[]> = {
    en: ['Home', 'Features', 'About', 'Contact'],
    ar: ['الرئيسية', 'منتجانا', 'من نحن', 'تواصل معنا'],
};

// --- Logo Configuration ---
// Define a type for the themes to ensure type safety.
type Theme = 'light' | 'dark';

// A nested dictionary to map theme and language to the correct logo.
// This scalable structure makes it easy to add more themes or languages in the future.
const logoMap: Record<Theme, Record<Language, string>> = {
    light: {
        en: logoENLight,
        ar: logoARLight,
    },
    dark: {
        en: logoENDark,
        ar: logoARDark,
    },
};


const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme, language, toggleLanguage, direction }) => {
    const navLinks = navLinkTranslations[language];

    // --- Dynamic Logo Selection Logic ---
    // 1. Determine the current theme key ('light' or 'dark') from the isDarkMode prop.
    const currentTheme: Theme = isDarkMode ? 'dark' : 'light';
    // 2. Select the appropriate logo from the map using the current theme and language.
    const currentLogo = logoMap[currentTheme][language];

    // Reusable button component for theme and language toggles to reduce repetition.
    const ActionButton: React.FC<{ onClick: () => void; ariaLabel: string; children: React.ReactNode; }> = ({ onClick, ariaLabel, children }) => (
        <button
            onClick={onClick}
            className="p-2 rounded-full bg-black/10 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-black/20 dark:hover:bg-white/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
            aria-label={ariaLabel}
        >
            {children}
        </button>
    );

    return (
        // --- Main Navbar Container ---
        // `dir="ltr"` is added to force the flexbox layout to be Left-to-Right,
        // preventing the items from reordering when the page language is RTL.
        <nav dir="ltr" className="flex-none flex flex-wrap items-center p-4 lg:p-5 border-b border-slate-900/10 dark:border-white/10">

            {/* --- Language Toggle Button --- */}
            <div className="order-1 lg:order-3 lg:px-3">
                <div className="hidden lg:flex"> {/* Desktop version with text */}
                    <ActionButton onClick={toggleLanguage} ariaLabel="Toggle language">
                        {/* `dir={direction}` is added here to ensure the text inside this button respects the language direction. */}
                        <div dir={direction} className="flex items-center gap-x-2 px-1">
                            <LanguageIcon className="w-5 h-5" />
                            <span className="text-sm font-semibold uppercase">{language}</span>
                        </div>
                    </ActionButton>
                </div>
                <div className="lg:hidden"> {/* Mobile version (icon only) */}
                    <ActionButton onClick={toggleLanguage} ariaLabel="Toggle language">
                        <LanguageIcon />
                    </ActionButton>
                </div>
            </div>

            {/* --- App Logo --- */}
            <div className="order-2 lg:order-1 flex-grow lg:flex-grow-0 text-center">
                {/*
                    The logo's `src` is now dynamically selected from our `logoMap`.
                    The `key` is updated to a unique combination of language and theme state,
                    ensuring React properly re-renders the image on any relevant change.
                */}
                <img
                    key={`${language}-${currentTheme}`}
                    src={currentLogo}
                    alt="App Logo"
                    // `h-8` controls the height, and `w-auto` maintains the aspect ratio.
                    className="h-8 w-auto inline-block scale-300 lg:px-5"
                />
            </div>

            {/* --- Theme Toggle Button --- */}
            <div className="order-3 lg:order-4">
                <ActionButton onClick={toggleTheme} ariaLabel="Toggle dark mode">
                    {isDarkMode ? <SunIcon /> : <MoonIcon />}
                </ActionButton>
            </div>

            {/* --- Navigation Links --- */}
            {/* `dir={direction}` ensures the text within the links aligns correctly for the current language. */}
            <div dir={direction} className="w-full order-4 lg:order-2 lg:w-auto lg:flex-grow mt-4 lg:mt-0">
                <div className="flex items-center justify-center space-x-6 lg:space-x-8">
                    {navLinks.map((link) => (
                        <div key={link} className="group relative inline-block">
                            <a
                                href="#"
                                className="font-medium text-slate-500 dark:text-slate-300 transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(56,189,248,0.5)] hover:text-slate-800 dark:hover:text-slate-100"
                            >
                                {link}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
