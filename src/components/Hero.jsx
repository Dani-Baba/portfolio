import profileImg from "../assets/profile.jpg"; // Tumhari image ka import

function Hero({ darkMode }) { // 👈 Props mein darkMode receive kar rahe hain
  return (
    <section id="home" className="min-h-[90vh] flex flex-col md:flex-row justify-center items-center gap-12 px-6 max-w-5xl mx-auto relative overflow-hidden pt-24 md:pt-12">
      
      {/* Dynamic Background Glow Effect - Adjusted opacity for both modes */}
      <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none transition-all duration-500 ${
        darkMode ? 'bg-cyan-500/10 blur-[130px]' : 'bg-cyan-500/5 blur-[100px]'
      }`}></div>
      
      {/* Left Side: Intro Text */}
      <div className="flex-1 text-center md:text-left order-2 md:order-1 space-y-6">
        <p className="text-sm font-semibold tracking-widest text-cyan-500 uppercase">
          Available for Freelance & Full-Time Roles
        </p>
        
        {/* Dynamic Heading Color */}
        <h1 className={`text-4xl md:text-6xl font-extrabold tracking-tight leading-tight transition-colors duration-500 ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Hi, I am <br />
          {/* Native Inline CSS Gradient */}
          <span 
            style={{
              backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6, #6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block"
            }}
          >
            Muhammad Danish
          </span>
        </h1>
        
        {/* Dynamic Description Text */}
        <p className={`text-base md:text-lg max-w-xl font-medium leading-relaxed transition-colors duration-500 ${
          darkMode ? 'text-slate-400' : 'text-slate-600'
        }`}>
          A Full-Stack Developer specializing in building scalable web applications, modern interfaces, and intelligent AI integrated features.
        </p>
        
        {/* Call To Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          {/* View My Work Button */}
          <a 
            href="#projects" 
            style={{
              backgroundImage: "linear-gradient(to right, #06b6d4, #2563eb)"
            }}
            className="px-6 py-3 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/20 hover:opacity-90 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm font-mono tracking-wider"
          >
            View My Work
          </a>
          
          {/* Let's Talk Button - Completely Dynamic styling for modes */}
          <a 
            href="#contact" 
            className={`px-6 py-3 font-semibold rounded-xl border transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm font-mono tracking-wider ${
              darkMode 
                ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800' 
                : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200 shadow-sm'
            }`}
          >
            Let's Talk
          </a>
        </div>
      </div>

      {/* Right Side: Animated Image Card */}
      <div className="flex-1 flex justify-center order-1 md:order-2">
        <div className="relative group cursor-pointer">
          {/* Outer Rotating Glow Bound */}
          <div 
            style={{
              backgroundImage: "linear-gradient(to right, #06b6d4, #2563eb)"
            }}
            className="absolute -inset-1 rounded-2xl blur-md opacity-30 group-hover:opacity-100 transition duration-500 group-hover:duration-200"
          ></div>
          
          {/* Main Image Container - Dynamic colors for backgrounds and borders */}
          <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border transform transition-all duration-500 group-hover:scale-[1.03] group-hover:rotate-2 shadow-2xl ${
            darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'
          }`}>
            <img 
              src={profileImg} 
              alt="Muhammad Danish" 
              className="w-full h-full object-cover grayscale-20 group-hover:grayscale-0 transition-all duration-500"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&h=400&q=80";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;