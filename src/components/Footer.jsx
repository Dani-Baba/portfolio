function Footer() {
  return (
    <footer className="py-12 mt-20 border-t border-slate-800/80 bg-slate-950/30 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm font-semibold text-slate-400">
          {/* FIXED: "Danish.Dev" logo gradient text transparency fix via inline style */}
          <span 
            style={{
              backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block"
            }}
          >
            Danish.Dev
          </span>
        </div>
        
        <div className="text-xs text-slate-500 font-medium">
          © {new Date().getFullYear()} Muhammad Danish. All rights reserved.
        </div>
        
        <div className="flex gap-4 text-xs text-slate-400">
          <a href="https://github.com/Dani-Baba" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/muhammad-danish-38096732a/" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;