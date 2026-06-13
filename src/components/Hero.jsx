import profileImg from "../assets/profile.jpg"; // Tumhari image ka import

function Hero() {
  return (
    <section id="home" className="min-h-[90vh] flex flex-col md:flex-row justify-center items-center gap-12 px-6 max-w-5xl mx-auto relative overflow-hidden pt-24 md:pt-12">
      {/* Background Glow Effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      
      {/* Left Side: Intro Text */}
      <div className="flex-1 text-center md:text-left order-2 md:order-1 space-y-6">
        <p className="text-sm font-semibold tracking-widest text-cyan-400 uppercase">
          Available for Freelance & Full-Time Roles
        </p>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Hi, I am <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-indigo-500">
            Muhammad Danish
          </span>
        </h1>
        
        <p className="text-base md:text-lg text-slate-400 max-w-xl font-medium leading-relaxed">
          A Full-Stack Developer specializing in building scalable web applications, modern interfaces, and intelligent AI integrated features.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <a 
            href="#projects" 
            className="px-6 py-3 bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/20 hover:opacity-90 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            View My Work
          </a>
          <a 
            href="#contact" 
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl border border-slate-700/60 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Let's Talk
          </a>
        </div>
      </div>

      {/* Right Side: Animated Image Card */}
      <div className="flex-1 flex justify-center order-1 md:order-2">
        <div className="relative group cursor-pointer">
          {/* Outer Rotating Glow Bound (Hover par chamke ga) */}
          <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-blue-600 rounded-2xl blur-md opacity-40 group-hover:opacity-100 transition duration-500 group-hover:duration-200"></div>
          
          {/* Main Image Container */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 transform transition-all duration-500 group-hover:scale-[1.03] group-hover:rotate-2 shadow-2xl">
            <img 
              src={profileImg} 
              alt="Muhammad Danish" 
              className="w-full h-full object-cover grayscale-20% group-hover:grayscale-0 transition-all duration-500"
              onError={(e) => {
                // Agar image na miley to ye backup avatar show karega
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