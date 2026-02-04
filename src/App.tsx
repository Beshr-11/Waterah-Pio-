// src/App.tsx

import { useState, useEffect } from 'react';
import CustomAnimatedBackground from './components/CustomAnimatedBackground';
import Navbar from './components/Navbar';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import GlassCard from './components/GlassCard';

// Define theme configurations for the background
const lightTheme = {
  baseColor: '#ffffff',
  waveColor: '#e0ffff',//e0ffff
  shapeColor: '#3C8BB5',
};

const darkTheme = {
  baseColor: '#07141D',
  waveColor: '#102D3B', //0C242D
  shapeColor: '#377387',
};

// Define available languages. This can be expanded for a full i18n solution.
export type Language = 'en' | 'ar';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode
  const [language, setLanguage] = useState<Language>('en'); // Default to English
  const currentTheme = isDarkMode ? darkTheme : lightTheme;

  // Set text direction based on the current language. 'rtl' for Arabic.
  const direction = language === 'ar' ? 'rtl' : 'ltr';

  // Effect to toggle the 'dark' class on the root <html> element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Effect to set the document's direction attribute for global styling.
  useEffect(() => {
    document.documentElement.setAttribute('dir', direction);
  }, [direction]);

  // Handler to toggle the language.
  const toggleLanguage = () => {
    setLanguage(prevLang => prevLang === 'en' ? 'ar' : 'en');
  };

  const MoreInfoButton = (
    <div className={`group relative inline-block w-fit self-center ${language === 'ar' ? 'lg:self-end' : 'lg:self-start'}`}>
      <div className="absolute -inset-1 rounded-full bg-gradient-to-r
                      from-cyan-200 via-white to-cyan-500 dark:from-cyan-700 dark:via-gray-500 dark:to-cyan-600 
                      opacity-0 blur-lg transition-all duration-500 group-hover:opacity-70 group-hover:scale-110"></div>
      <button
        className="relative px-8 py-3 bg-gradient-to-r from-cyan-500 to-cyan-200 dark:from-cyan-700 dark:to-cyan-500 text-white font-bold rounded-full transition-all duration-300 ease-in-out 
                      active:scale-90 focus:outline-none focus:ring-2 dark:focus:ring-cyan-200 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-transparent"
      >
        {language === 'en' ? 'More Info' : 'المزيد من المعلومات'}
      </button>
    </div>
  );


  return (
    <div className="w-full min-h-screen font-sans">
      <CustomAnimatedBackground
        key={isDarkMode ? 'dark' : 'light'}
        baseColor={currentTheme.baseColor}
        waveColor={currentTheme.waveColor}
        shapeColor={currentTheme.shapeColor}
        shapeCount={25}
        minSize={50}
        maxSize={300}
        minSpeed={36}
        maxSpeed={60}
        minOpacity={0.8}
        maxOpacity={1}
        shapeBorderRadius={0}
      />

      {/* --- Main Layout Container --- */}
      {/* On mobile: `items-start` aligns the card to the top. */}
      {/* On desktop (`lg`): `items-center` vertically centers the card. */}
      <main className="w-screen min-h-screen flex justify-center items-start lg:items-center py-3 pb-10">
        {/* --- Glass Card Container --- */}
        {/* On mobile: `h-auto` allows height to grow, `min-h-[95vh]` ensures it's tall enough initially. */}
        {/* On desktop (`lg`): `h-[85vh]` and `w-3/4` reduce the size to create more external whitespace. */}
        <GlassCard className="glass-card flex flex-col w-[95%] lg:w-3/4 max-w-7xl h-auto lg:h-[85vh] lg:overflow-hidden">
          <Navbar
            isDarkMode={isDarkMode}
            toggleTheme={() => setIsDarkMode(!isDarkMode)}
            language={language}
            toggleLanguage={toggleLanguage}
            direction={direction}
          />

          {/* --- Main Content Area --- */}
          {/* On mobile: This will grow and push the container's height down. */}
          {/* On desktop (`lg`): This will fill the available fixed space. */}
          <div className="flex-grow flex flex-col lg:flex-row lg:overflow-hidden">
            {/* Left Panel */}
            <div className="lg:basis-2/5 flex flex-col justify-between">
              <LeftPanel language={language} direction={direction} />
              {/* Button is rendered here ONLY on large screens */}
              <div className="hidden lg:block p-4">
                {MoreInfoButton}
              </div>
            </div>

            <div className="hidden lg:block w-px bg-slate-900/10 dark:bg-white/10"></div>

            {/* Right Panel */}
            <div className="lg:basis-3/5">
              <RightPanel language={language} direction={direction} />
            </div>
          </div>

          {/* Button is rendered here ONLY on small screens */}
          {/* It's pushed to the bottom by the flex-grow of the content area above. */}
          <div className="lg:hidden flex-none flex justify-center p-4 mt-auto">
            {MoreInfoButton}
          </div>
        </GlassCard>
      </main>
    </div>
  );
}

export default App;

