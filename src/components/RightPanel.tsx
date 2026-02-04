// src/components/RightPanel.tsx
// This component renders a slideshow on desktop and a scrollable list on mobile.

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { type Language } from '../App';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons'; // Import new icons

// Define the structure for a slide
interface Slide {
    image: string;
    title: string;
    description: string;
}

// Store slide data for each language in a separate array
const slideTranslations: Record<Language, Slide[]> = {
    en: [
        {
            image: 'https://placehold.co/600x400/a4def2/333?text=Slide+1',
            title: 'Seamlessly Integrated',
            description: 'The entire UI, including the navigation, main content, and interactive elements, is housed within a single, unified glass container for a cohesive look and feel.'
        },
        {
            image: 'https://placehold.co/600x400/377387/eee?text=Slide+2',
            title: 'Fully Responsive',
            description: 'Using a mobile-first approach, the layout gracefully adapts from a stacked, single-column view on small screens to a multi-column layout on desktops.'
        },
        {
            image: 'https://placehold.co/600x400/4BABE0/fff?text=Slide+3',
            title: 'Dark Mode Ready',
            description: 'With a simple toggle, the interface switches between light and dark themes, ensuring optimal readability and aesthetic appeal in any lighting condition.'
        }
    ],
    ar: [
        {
            image: 'https://placehold.co/600x400/a4def2/333?text=Slide+1',
            title: 'متكامل بسلاسة',
            description: 'واجهة المستخدم بأكملها، بما في ذلك التنقل والمحتوى الرئيسي والعناصر التفاعلية، موجودة داخل حاوية زجاجية واحدة وموحدة لإضفاء مظهر وإحساس متماسك.'
        },
        {
            image: 'https://placehold.co/600x400/377387/eee?text=Slide+2',
            title: 'متجاوب بالكامل',
            description: 'باستخدام نهج الهاتف المحمول أولاً، يتكيف التصميم برشاقة من عرض عمود واحد مكدس على الشاشات الصغيرة إلى تخطيط متعدد الأعمدة على أجهزة سطح المكتب.'
        },
        {
            image: 'https://placehold.co/600x400/4BABE0/fff?text=Slide+3',
            title: 'جاهز للوضع الداكن',
            description: 'بضغطة زر بسيطة، تتحول الواجهة بين السمات الفاتحة والداكنة، مما يضمن سهولة القراءة المثلى والجاذبية الجمالية في أي حالة إضاءة.'
        }
    ]
};

// Define the component's props
interface RightPanelProps {
    language: Language;
    direction: 'ltr' | 'rtl';
}

const RightPanel: React.FC<RightPanelProps> = ({ language, direction }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = slideTranslations[language];
    const intervalRef = useRef<number | null>(null);

    // --- Timer and Navigation Logic ---

    // Function to start or reset the automatic slide timer.
    // Wrapped in `useCallback` to prevent it from being recreated on every render.
    // This allows it to be safely used as a dependency in the `useEffect` hook.
    const startTimer = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = window.setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 5000);
    }, [slides.length]);

    // Effect to manage the timer's lifecycle
    useEffect(() => {
        // We also reset the slide to the first one when the language changes.
        setCurrentSlide(0);
        startTimer();
        // Cleanup on component unmount
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [startTimer, language]); // Added startTimer to the dependency array.

    // Handlers for manual navigation
    const handlePrev = () => {
        setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
        startTimer(); // Reset timer on manual action
    };

    const handleNext = () => {
        setCurrentSlide(prev => (prev + 1) % slides.length);
        startTimer(); // Reset timer on manual action
    };

    const handleGoTo = (index: number) => {
        setCurrentSlide(index);
        startTimer(); // Reset timer on manual action
    };

    return (
        // --- Main Container ---
        // Added `group` for hover effects on desktop.
        <div dir={direction} className="group flex flex-col space-y-8 lg:space-y-0 p-4 h-full lg:relative lg:overflow-hidden">

            {/* Slides container */}
            <div className="lg:relative flex-grow">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`flex flex-col items-center justify-center text-center transition-opacity duration-1000 ease-in-out py-4 lg:absolute lg:inset-4 ${index === currentSlide ? 'lg:opacity-100' : 'lg:opacity-0'}`}
                    >
                        <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white pb-4">{slide.title}</h2>
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-auto max-w-sm rounded-lg shadow-2xl"
                            onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/ccc/333?text=Image+Error'; }}
                        />
                        <p className="mt-2 py-2 text-slate-700 dark:text-slate-400 max-w-md">
                            {slide.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* --- Slideshow Controls (Desktop Only) --- */}
            <div className="hidden lg:block">
                {/* Arrow Buttons */}
                <button
                    onClick={handlePrev}
                    className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full 
                            bg-cyan-500 dark:bg-cyan-800 hover:bg-cyan-400 dark:hover:bg-cyan-900 
                            text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Previous slide"
                >
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>
                <button
                    onClick={handleNext}
                    className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full 
                            bg-cyan-500 dark:bg-cyan-800 hover:bg-cyan-400 dark:hover:bg-cyan-900 
                            text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Next slide"
                >
                    <ChevronRightIcon className="w-6 h-6" />
                </button>

                {/* Dots Indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleGoTo(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-cyan-500 scale-125' : 'dark:bg-cyan-800 bg-cyan-200 dark:hover:bg-white/75 hover:bg-gray-300'}`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RightPanel;

