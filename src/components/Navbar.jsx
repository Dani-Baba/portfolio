import { useState, useEffect } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sticky blur header toggle on scroll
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

  // 🚀 TIMED SMOOTH SCROLL ENGINE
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

  // Click handler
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
        ? 'bg-slate-950/80 backdrop-blur-xl py-4 border-slate-900/80 shadow-[0_10px_30px_rgba(0,0,0,0.3)]' 
        : 'bg-transparent py-6 border-transparent'
    }`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleScrollClick(e, 'home')}
          className="text-xl md:text-2xl font-mono font-extrabold tracking-wider text-white group"
        >
          DANISH<span className="text-cyan-400 group-hover:text-blue-500 transition-colors">.</span>
        </a>

        {/* 💻 Desktop View Navigation & CV Button */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleScrollClick(e, link.id)}
              className="text-sm font-mono font-semibold tracking-widest text-slate-400 hover:text-white transition-colors duration-300 relative py-1.5 group"
            >
              {link.name}
              {/* FIXED: Hover line gradient fix via inline style */}
              <span 
                style={{
                  backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6)"
                }}
                className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
              ></span>
            </a>
          ))}

          {/* 🔥 Premium CV Download Button (Desktop) */}
          <a
            href="/cv.pdf" // 👈 Public folder mein pari file ka exact path
            download="Muhammad_Danish_CV.pdf" // 👈 User ke computer par is naam se save hogi
            className="text-xs font-mono font-bold tracking-widest text-cyan-400 border border-cyan-500/40 hover:bg-cyan-500/10 px-4 py-2 rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            RESUME ↓
          </a>
        </div>

        {/* 📱 Mobile Responsive Hamburger Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex md:hidden flex-col justify-center items-center w-9 h-9 space-y-1.5 z-50 focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          <span className={`block h-0.5 w-6 bg-slate-200 rounded-sm transition-all duration-300 transform origin-center ${
            isOpen ? 'rotate-45 translate-y-2 bg-cyan-400' : ''
          }`}></span>
          <span className={`block h-0.5 w-5 bg-slate-200 rounded-sm transition-all duration-300 ${
            isOpen ? 'opacity-0 translate-x-3' : ''
          }`}></span>
          <span className={`block h-0.5 w-6 bg-slate-200 rounded-sm transition-all duration-300 transform origin-center ${
            isOpen ? '-rotate-45 -translate-y-2 bg-cyan-400' : ''
          }`}></span>
        </button>

      </div>

      {/* 📱 Mobile Slide-Down Dropdown Menu */}
      <div className={`fixed inset-x-0 top-0 bg-slate-950/98 backdrop-blur-2xl border-b border-slate-900/80 transition-all duration-500 flex flex-col justify-center px-8 pt-28 pb-12 md:hidden z-40 ${
        isOpen 
          ? 'opacity-100 translate-y-0 pointer-events-auto' 
          : 'opacity-0 -translate-y-10 pointer-events-none'
      }`}>
        <div className="flex flex-col space-y-7">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleScrollClick(e, link.id)}
              className="text-xl font-mono font-bold tracking-widest text-slate-300 hover:text-cyan-400 transition-colors border-b border-slate-900/60 pb-3"
            >
              {link.name}
            </a>
          ))}

          {/* 🔥 FIXED: Mobile Resume Button background gradient fix via inline style */}
          <a
            href="/cv.pdf"
            download="Muhammad_Danish_CV.pdf"
            style={{
              backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6)"
            }}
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