import { useState, useEffect } from 'react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // Local storage se theme read karega, agar pehle use nahi kiya to default true (Dark) hoga
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true; 
  });

  // Jab bhi darkMode state change hogi, tab tab class aur localStorage filter update hoga
  useEffect(() => {
    if (darkMode) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-cyan-500/30 scroll-smooth transition-colors duration-500 ${
      darkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* 1. Navbar (Passing state and toggle functions as props) */}
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main className="pt-16 space-y-12">
        <Hero darkMode={darkMode} />
        <About darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>

      {/* 5. Footer Component */}
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;