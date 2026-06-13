import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer"; // Naya component import kiya

function App() {
  return (
    <div className="bg-slate-900 min-h-screen text-white font-sans antialiased selection:bg-cyan-500/30 scroll-smooth">
      {/* 1. Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="pt-16 space-y-12">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      {/* 5. Footer Component */}
      <Footer />
    </div>
  );
}

export default App;