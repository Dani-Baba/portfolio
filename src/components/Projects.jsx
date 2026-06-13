function Projects({ darkMode }) {
  const projects = [
    {
      title: "NutriSmart",
      tag: "FEATURED • FULL STACK",
      desc: "An AI-powered Fitness and Nutrition web application designed to help users manage their health goals smoothly. Integrated robust state management with seamless user experiences.",
      tech: ["React.js", "Firebase Auth", "Firestore", "Tailwind CSS","Grok AI"],
      link: "https://nutrismart-app.vercel.app", 
      useApiSnapshot: true,
      imagePath: "img1.jpg",        
      projectCode: "PROJ_01"
    }
  ];

  return (
    <section id="projects" className="py-16 md:py-24 px-4 sm:px-6 max-w-5xl mx-auto relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-72 h-72 md:w-125 md:h-125 bg-linear-to-bl from-cyan-500/5 via-blue-500/5 to-transparent blur-[80px] md:blur-[180px] rounded-full pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight inline-block relative group">
          <span 
            style={{
              backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block"
            }}
            className="font-sans"
          >
            Featured Projects
          </span>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-500 group-hover:w-full"></span>
        </h2>
        <p className={`text-sm md:text-base font-semibold font-sans mt-3 tracking-wide ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          A showcase of full-stack engineering and intelligent software design.
        </p>
      </div>

      {/* Projects Display - Dynamic Vertical List */}
      <div className="space-y-12 relative z-10">
        {projects.map((project, index) => {
          const displayImage = project.useApiSnapshot 
            ? `https://api.microlink.io?url=${encodeURIComponent(project.link)}&screenshot=true&embed=screenshot.url`
            : project.imagePath;

          return (
            <div
              key={index}
              className={`w-full border rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col justify-between relative overflow-hidden group hover:border-cyan-500/30 hover:-translate-y-1.5 transition-all duration-500 shadow-xl ${
                darkMode ? 'bg-slate-950/90 border-slate-800/60 shadow-black/50' : 'bg-white border-slate-200 shadow-slate-200'
              }`}
            >
              {/* Top Kinetic Scan Line */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              <div>
                {/* Clickable Image Container */}
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`block w-full h-48 md:h-85 rounded-xl overflow-hidden mb-6 relative border ${
                    darkMode ? 'border-slate-900 bg-slate-900/10' : 'border-slate-200 bg-slate-100'
                  }`}
                >
                  <img 
                    src={displayImage} 
                    alt={project.title} 
                    className="w-full h-full object-cover md:object-top group-hover:scale-[1.02] transition-transform duration-700" 
                    loading="lazy"
                  />
                </a>

                {/* Tag and Headline */}
                <div className="flex items-center justify-between mb-4">
                  <span 
                    style={{
                      backgroundImage: "linear-gradient(to right, #fbbf24, #f97316)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      color: "transparent",
                      display: "inline-block"
                    }}
                    className={`text-[10px] md:text-xs font-mono font-bold tracking-widest px-3 py-1 rounded-md border ${
                      darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {project.tag}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full group-hover:bg-cyan-400 transition-colors duration-300 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></span>
                </div>

                {/* Title */}
                <h3 className={`text-xl md:text-2xl font-extrabold tracking-wide font-sans mb-3 md:mb-4 transition-colors ${darkMode ? 'text-slate-100 group-hover:text-white' : 'text-slate-800 group-hover:text-black'}`}>
                  {project.title}
                </h3>

                {/* Description */}
                <p className={`text-sm md:text-base leading-relaxed font-semibold tracking-wide font-sans mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {project.desc}
                </p>
              </div>

              {/* Bottom Tech Badges & CTA */}
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((techItem, techIndex) => (
                    <span
                      key={techIndex}
                      className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg border ${
                        darkMode ? 'text-slate-400 bg-slate-900/40 border-slate-900/80' : 'text-slate-600 bg-slate-100 border-slate-200'
                      }`}
                    >
                      {techItem}
                    </span>
                  ))}
                </div>

                {/* Project Action Link */}
                <div className={`pt-4 border-t flex items-center justify-between ${darkMode ? 'border-slate-900/60' : 'border-slate-100'}`}>
                  <a
                    href={project.link}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`inline-flex items-center gap-2 text-xs md:text-sm font-mono font-bold transition-colors group/link ${
                      darkMode ? 'text-slate-400 hover:text-cyan-400' : 'text-slate-500 hover:text-cyan-600'
                    }`}
                  >
                    VIEW PROJECT
                    <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
                  </a>
                  <span className={darkMode ? 'text-slate-600' : 'text-slate-400'}>
                    {project.projectCode}
                  </span>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;