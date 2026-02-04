// src/components/LeftPanel.tsx
// This component renders content that changes based on the selected language.

import React from 'react';
import { type Language } from '../App';

// Define the component's props
interface LeftPanelProps {
    language: Language;
    direction: 'ltr' | 'rtl';
}

// Define the structure for our translation content
interface TranslationContent {
    heading: React.ReactNode;
    paragraph: string;
}

// Store translations in a record for easy lookup
const translations: Record<Language, TranslationContent> = {
    en: {
        heading: <>Modern UI,<br />Powered by Waterah</>,
        paragraph: "This layout demonstrates the power and flexibility of Tailwind CSS's flexbox utilities to create responsive and complex user interfaces with ease.",
    },
    ar: {
        heading: <>واجهة مستخدم حديثة،<br />مقدمة من وتيرة</>,
        paragraph: "يوضح هذا التصميم قوة ومرونة أدوات Flexbox في Tailwind CSS لإنشاء واجهات مستخدم متجاوبة ومعقدة بكل سهولة.",
    }
};

const LeftPanel: React.FC<LeftPanelProps> = ({ language, direction }) => {
    // Select the correct content based on the language prop
    const content = translations[language];

    return (
        // Left Panel Container
        // The button has been removed and is now managed by the parent App.tsx.
        // `justify-between` is removed to keep content at the top.
        <div
            dir={direction}
            className="flex flex-col h-full p-4 text-slate-900 dark:text-slate-200"
        >
            <div className={language === 'ar' ? 'lg:text-right' : 'lg:text-left'}>
                <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                    {content.heading}
                </h1>
                <p className="mt-4 text-sm md:text-base text-slate-700 dark:text-slate-400">
                    {content.paragraph}
                </p>
            </div>
        </div>
    );
};

export default LeftPanel;

