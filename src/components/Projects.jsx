// function Projects() {
//   // 📝 JUB BHI NAYA PROJECT BANANA HO, BUS IS ARRAY KE ANDAR EK NAYA {} OBJECT ADD KAR DENA
//   const projects = [
//     {
//       title: "NutriSmart",
//       tag: "FEATURED • FULL STACK",
//       desc: "An AI-powered Fitness and Nutrition web application designed to help users manage their health goals smoothly. Integrated robust state management with seamless user experiences.",
//       tech: ["React.js", "Firebase Auth", "Firestore", "Tailwind CSS","Grok Api"],
//       link: "https://nutrismart-app.vercel.app", 
//       image: "https://api.microlink.io?url=https%3A%2F%2Fnutrismart-app.vercel.app&screenshot=true&embed=screenshot.url", 
//       projectCode: "PROJ_01"
//     }
//     /* 💡 Naya project add karne ke liye bas niche wale code se comment (//) hata dena:
//     ,{
//       title: "My New Project Name",
//       tag: "FRONT END • DESIGN",
//       desc: "Your new project description goes here...",
//       tech: ["React.js", "Tailwind CSS"],
//       link: "https://your-new-app.vercel.app",
//       image: "https://api.microlink.io?url=https%3A%2F%2Fyour-new-app.vercel.app&screenshot=true&embed=screenshot.url",
//       projectCode: "PROJ_02"
//     }
//     */
//   ];

//   return (
//     <section id="projects" className="py-16 md:py-24 px-4 sm:px-6 max-w-5xl mx-auto relative overflow-hidden">
//       {/* Ambient Background Glow */}
//       <div className="absolute top-1/3 right-1/4 w-72 h-72 md:w-125 md:h-125 bg-linear-to-bl from-cyan-500/5 via-blue-500/5 to-transparent blur-[80px] md:blur-[180px] rounded-full pointer-events-none"></div>

//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white inline-block relative group">
//           <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500 font-sans">
//             Featured Projects
//           </span>
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-500 group-hover:w-full"></span>
//         </h2>
//         <p className="text-slate-400 text-sm md:text-base font-semibold font-sans mt-3 tracking-wide">
//           A showcase of full-stack engineering and intelligent software design.
//         </p>
//       </div>

//       {/* Projects Display - Dynamic Vertical List */}
//       <div className="space-y-12 relative z-10">
//         {projects.map((project, index) => (
//           <div
//             key={index}
//             className="w-full bg-slate-950/90 border border-slate-800/60 rounded-2xl md:rounded-3xl backdrop-blur-2xl p-5 md:p-6 flex flex-col justify-between relative overflow-hidden group hover:border-cyan-500/30 hover:-translate-y-1.5 transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
//           >
//             {/* Top Kinetic Scan Line */}
//             <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

//             <div>
//               {/* Clickable Image Container - Clear and Visible without Hover */}
//               <a 
//                 href={project.link} 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="block w-full h-48 md:h-85 rounded-xl overflow-hidden mb-6 relative border border-slate-900 bg-slate-900/10"
//               >
//                 {/* Overlay removed so the screenshot is 100% bright immediately */}
//                 <img 
//                   src={project.image} 
//                   alt={project.title} 
//                   className="w-full h-full object-cover md:object-top group-hover:scale-[1.02] transition-transform duration-700" 
//                   loading="lazy"
//                 />
//               </a>

//               {/* Tag and Headline */}
//               <div className="flex items-center justify-between mb-4">
//                 <span className={`text-[10px] md:text-xs font-mono font-bold tracking-widest bg-slate-900/90 px-3 py-1 rounded-md border border-slate-800 text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500`}>
//                   {project.tag}
//                 </span>
//                 <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-cyan-400 transition-colors duration-300"></span>
//               </div>

//               {/* Title */}
//               <h3 className="text-xl md:text-2xl font-extrabold text-slate-100 tracking-wide font-sans mb-3 md:mb-4 group-hover:text-white transition-colors">
//                 {project.title}
//               </h3>

//               {/* Description */}
//               <p className="text-slate-300 text-sm md:text-base leading-relaxed font-semibold tracking-wide font-sans mb-6">
//                 {project.desc}
//               </p>
//             </div>

//             {/* Bottom Tech Badges & CTA */}
//             <div>
//               <div className="flex flex-wrap gap-2 mb-6">
//                 {project.tech.map((techItem, techIndex) => (
//                   <span
//                     key={techIndex}
//                     className="text-[11px] font-mono font-bold text-slate-400 bg-slate-900/40 px-2.5 py-1 rounded-lg border border-slate-900/80"
//                   >
//                     {techItem}
//                   </span>
//                 ))}
//               </div>

//               {/* Project Action Link */}
//               <div className="pt-4 border-t border-slate-900/60 flex items-center justify-between">
//                 <a
//                   href={project.link}
//                   target="_blank" 
//                   rel="noopener noreferrer" 
//                   className="inline-flex items-center gap-2 text-xs md:text-sm font-mono font-bold text-slate-400 hover:text-cyan-400 transition-colors group/link"
//                 >
//                   VIEW PROJECT
//                   <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
//                 </a>
//                 <span className="text-[10px] font-mono text-slate-600">
//                   {project.projectCode}
//                 </span>
//               </div>
//             </div>

//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Projects;

////////////////////////////////////////////////////

function Projects() {
  // 📝 PROJECTS ARRAY: Yahan aap apni marzi se API snapshot ya custom image choose kar sakte hain
  const projects = [
    {
      title: "NutriSmart",
      tag: "FEATURED • FULL STACK",
      desc: "An AI-powered Fitness and Nutrition web application designed to help users manage their health goals smoothly. Integrated robust state management with seamless user experiences.",
      tech: ["React.js", "Firebase Auth", "Firestore", "Tailwind CSS","Grok AI"], //
      link: "https://nutrismart-app.vercel.app", 
      
      // CONFIGURATION FOR IMAGE:
      useApiSnapshot: true, // 👈 Agar true hoga, to niche wali link ka automatic screenshot banega
      imagePath: "img1.jpg",        // 👈 Agar useApiSnapshot false ho, to yahan apna image path dalein (e.g., "/nutrismart.png")
      
      projectCode: "PROJ_01"
    }
    /* 💡 Naya project jab custom image ke sath add karna ho, to aese likhna:
    ,{
      title: "My Custom Image Project",
      tag: "UI / UX DESIGN",
      desc: "This project uses a manual high-quality screenshot from the public folder.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com",
      useApiSnapshot: false,  // 👈 API snapshot band kar di
      imagePath: "/portfolio-snap.png", // 👈 Public folder mein rakhi hui image ka path de diya
      projectCode: "PROJ_02"
    }
    */
  ];

  return (
    <section id="projects" className="py-16 md:py-24 px-4 sm:px-6 max-w-5xl mx-auto relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-72 h-72 md:w-125 md:h-125 bg-linear-to-bl from-cyan-500/5 via-blue-500/5 to-transparent blur-[80px] md:blur-[180px] rounded-full pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white inline-block relative group">
          <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500 font-sans">
            Featured Projects
          </span>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-500 group-hover:w-full"></span>
        </h2>
        <p className="text-slate-400 text-sm md:text-base font-semibold font-sans mt-3 tracking-wide">
          A showcase of full-stack engineering and intelligent software design.
        </p>
      </div>

      {/* Projects Display - Dynamic Vertical List */}
      <div className="space-y-12 relative z-10">
        {projects.map((project, index) => {
          // 🤖 CONDITION LOGIC: Check kar raha hai k API snapshot use karni hai ya custom image path
          const displayImage = project.useApiSnapshot 
            ? `https://api.microlink.io?url=${encodeURIComponent(project.link)}&screenshot=true&embed=screenshot.url`
            : project.imagePath;

          return (
            <div
              key={index}
              className="w-full bg-slate-950/90 border border-slate-800/60 rounded-2xl md:rounded-3xl backdrop-blur-2xl p-5 md:p-6 flex flex-col justify-between relative overflow-hidden group hover:border-cyan-500/30 hover:-translate-y-1.5 transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            >
              {/* Top Kinetic Scan Line */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              <div>
                {/* Clickable Image Container */}
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full h-48 md:h-85 rounded-xl overflow-hidden mb-6 relative border border-slate-900 bg-slate-900/10"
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
                  <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest bg-slate-900/90 px-3 py-1 rounded-md border border-slate-800 text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500">
                    {project.tag}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-cyan-400 transition-colors duration-300"></span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-extrabold text-slate-100 tracking-wide font-sans mb-3 md:mb-4 group-hover:text-white transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-semibold tracking-wide font-sans mb-6">
                  {project.desc}
                </p>
              </div>

              {/* Bottom Tech Badges & CTA */}
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((techItem, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-[11px] font-mono font-bold text-slate-400 bg-slate-900/40 px-2.5 py-1 rounded-lg border border-slate-900/80"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>

                {/* Project Action Link */}
                <div className="pt-4 border-t border-slate-900/60 flex items-center justify-between">
                  <a
                    href={project.link}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 text-xs md:text-sm font-mono font-bold text-slate-400 hover:text-cyan-400 transition-colors group/link"
                  >
                    VIEW PROJECT
                    <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
                  </a>
                  <span className="text-[10px] font-mono text-slate-600">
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