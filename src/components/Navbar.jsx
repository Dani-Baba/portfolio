import { useState, useEffect } from 'react';

function Navbar({ darkMode, toggleTheme }) { // 👈 Theme props yahan receive ho rahe hain
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothScrollTo = (targetElement, duration) => {
    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    let startTime = null;

    const easeInOutCubic = (t) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = easeInOutCubic(Math.min(timeElapsed / duration, 1));
      
      window.scrollTo(0, startPosition + distance * run);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  const handleScrollClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false); 
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      smoothScrollTo(targetElement, 1000); 
    }
  };

  const navLinks = [
    { name: 'HOME', id: 'home' },
    { name: 'ABOUT', id: 'about' },
    { name: 'PROJECTS', id: 'projects' },
    { name: 'CONTACT', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
      scrolled 
        ? darkMode 
          ? 'bg-slate-950/80 backdrop-blur-xl py-4 border-slate-900/80 shadow-[0_10px_30px_rgba(0,0,0,0.3)]' 
          : 'bg-white/80 backdrop-blur-xl py-4 border-slate-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.05)]'
        : 'bg-transparent py-6 border-transparent'
    }`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleScrollClick(e, 'home')}
          className={`text-xl md:text-2xl font-mono font-extrabold tracking-wider group transition-colors ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}
        >
          DANISH<span className="text-cyan-400 group-hover:text-blue-500 transition-colors">.</span>
        </a>

        {/* 💻 Desktop View Navigation, Theme Toggle & CV Button */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleScrollClick(e, link.id)}
              className={`text-sm font-mono font-semibold tracking-widest transition-colors duration-300 relative py-1.5 group ${
                darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {link.name}
              <span 
                style={{ backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6)" }}
                className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
              ></span>
            </a>
          ))}

          {/* ☀️/🌙 Theme Toggle Icon Button (Desktop) */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-xl border transition-all duration-300 cursor-pointer ${
              darkMode 
                ? 'bg-slate-900/50 border-slate-800 text-amber-400 hover:bg-slate-800' 
                : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200'
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? (
              // Sun Icon for Light Mode
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.58 1.58m12.42 12.42l1.58 1.58M3 12h2.25m13.5 0H21M4.22 19.78l1.58-1.58M18.14 5.86l1.58-1.58M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
              </svg>
            ) : (
              // Moon Icon for Dark Mode
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            )}
          </button>

          {/* Premium CV Download Button */}
          <a
            href="/cv.pdf"
            download="Muhammad_Danish_CV.pdf"
            className={`text-xs font-mono font-bold tracking-widest px-4 py-2 rounded-lg transition-all duration-300 border ${
              darkMode 
                ? 'text-cyan-400 border-cyan-500/40 hover:bg-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.1)]' 
                : 'text-cyan-600 border-cyan-600/40 hover:bg-cyan-600/5'
            }`}
          >
            RESUME ↓
          </a>
        </div>

        {/* 📱 Mobile UI Controls (Toggle + Hamburger) */}
        <div className="flex items-center space-x-4 md:hidden z-50">
          {/* Theme Switcher for Mobile Screen */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-xl border transition-all duration-300 cursor-pointer ${
              darkMode ? 'bg-slate-900 border-slate-800 text-amber-400' : 'bg-slate-100 border-slate-200 text-indigo-600'
            }`}
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.58 1.58m12.42 12.42l1.58 1.58M3 12h2.25m13.5 0H21M4.22 19.78l1.58-1.58M18.14 5.86l1.58-1.58M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col justify-center items-center w-9 h-9 space-y-1.5 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <span className={`block h-0.5 w-6 rounded-sm transition-all duration-300 transform origin-center ${
              isOpen ? 'rotate-44 translate-y-2 bg-cyan-400' : darkMode ? 'bg-slate-200' : 'bg-slate-800'
            }`}></span>
            <span className={`block h-0.5 w-5 rounded-sm transition-all duration-300 ${
              isOpen ? 'opacity-0 translate-x-3' : darkMode ? 'bg-slate-200' : 'bg-slate-800'
            }`}></span>
            <span className={`block h-0.5 w-6 rounded-sm transition-all duration-300 transform origin-center ${
              isOpen ? '-rotate-44 -translate-y-2 bg-cyan-400' : darkMode ? 'bg-slate-200' : 'bg-slate-800'
            }`}></span>
          </button>
        </div>

      </div>

      {/* 📱 Mobile Slide-Down Dropdown Wrapper */}
      <div className={`fixed inset-x-0 top-0 border-b transition-all duration-500 flex flex-col justify-center px-8 pt-28 pb-12 md:hidden z-40 ${
        isOpen 
          ? 'opacity-100 translate-y-0 pointer-events-auto' 
          : 'opacity-0 -translate-y-10 pointer-events-none'
      } ${
        darkMode ? 'bg-slate-950/98 border-slate-900/80' : 'bg-white/98 border-slate-200/80'
      }`}>
        <div className="flex flex-col space-y-7">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleScrollClick(e, link.id)}
              className={`text-xl font-mono font-bold tracking-widest pb-3 border-b transition-colors ${
                darkMode 
                  ? 'text-slate-300 hover:text-cyan-400 border-slate-900/60' 
                  : 'text-slate-700 hover:text-cyan-600 border-slate-200'
              }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="/cv.pdf"
            download="Muhammad_Danish_CV.pdf"
            style={{ backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6)" }}
            className="text-center font-mono font-bold tracking-widest text-slate-950 py-3 rounded-xl shadow-lg mt-4 text-sm"
          >
            DOWNLOAD RESUME ↓
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;