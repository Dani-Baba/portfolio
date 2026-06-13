// function About() {
//   return (
//     <section
//       id="about"
//       className="py-24 px-6 max-w-3xl mx-auto relative overflow-hidden"
//     >
//       {/* Ambient Cyber Glow Behind Card */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-linear-to-tr from-cyan-500/5 via-blue-500/5 to-transparent blur-[160px] rounded-full pointer-events-none"></div>

//       {/* Section Title */}
//       <div className="text-center mb-16">
//         <h2 className="text-4xl font-extrabold tracking-tight text-white inline-block relative group">
//           <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500 font-sans">
//             About Me
//           </span>
//           <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-500 group-hover:w-full"></span>
//         </h2>
//       </div>

//       {/* Full Width Elegant Bio Card */}
//       <div className="w-full p-8 md:p-12 bg-slate-950/90 border border-slate-800/60 rounded-3xl backdrop-blur-2xl relative overflow-hidden group hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-10">
//         {/* Top Kinetic Scan Line */}
//         <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

//         <div className="flex items-center gap-3 mb-8">
//           <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold border border-cyan-500/20 text-xs font-mono shadow-inner">
//             INFO
//           </div>
//           <h3 className="text-2xl font-extrabold text-slate-100 tracking-wide font-sans">
//             My Profile
//           </h3>
//         </div>

//         {/* Simple & Humble Typography */}
//         <div className="text-slate-200 text-base md:text-lg leading-relaxed font-semibold tracking-wide space-y-6 font-sans">
//           <p>
//             Hi, I’m <span className="text-cyan-400 font-bold">Muhammad Danish</span> —a
//             passionate Developer and Computer Science graduate from{" "}
//             <span className="text-slate-100 font-bold ">
//               Kohat University of Science & Technology (KUST)
//             </span>
//             . I love building responsive, clean, and user-friendly websites
//             using HTML, CSS, JavaScript, and React.js.
//           </p>
//           <p>
//             Recently, I focused on expanding my skills into full-stack
//             development by working on{" "}
//             <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500 font-bold">
//               NutriSmart
//             </span>
//             , a web application where I integrated React.js with Firebase to
//             handle smooth user experiences and secure authentication. I
//             genuinely enjoy solving coding problems, improving the details of my
//             designs, and learning new technologies to keep growing.
//           </p>
//           <p>
//             Looking ahead, I am highly interested in further exploring
//             Artificial Intelligence and Data Science for my future career. I am
//             always eager to learn, collaborate, and take on new challenges as a
//             developer.
//           </p>
//         </div>

//         {/* Bottom Status Element */}
//         <div className="mt-12 pt-6 border-t border-slate-900/60 flex items-center justify-between text-xs font-mono text-slate-400">
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
//             <span>OPEN FOR ROLES</span>
//           </div>
//           <span className="text-slate-600">KUST_GRAD</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default About;



function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 px-4 sm:px-6 max-w-5xl mx-auto relative overflow-hidden"
    >
      {/* Ambient Cyber Glow Behind Card - Scaled for mobile and desktop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-150 md:h-150 bg-linear-to-tr from-cyan-500/5 via-blue-500/5 to-transparent blur-[80px] md:blur-[180px] rounded-full pointer-events-none"></div>

      {/* Section Title */}
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white inline-block relative group">
          <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500 font-sans">
            About Me
          </span>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-500 group-hover:w-full"></span>
        </h2>
      </div>

      {/* Full Width Elegant Horizontal Bio Card - Highly Responsive */}
      <div className="w-full p-6 sm:p-8 md:p-12 bg-slate-950/90 border border-slate-800/60 rounded-2xl md:rounded-3xl backdrop-blur-2xl relative overflow-hidden group hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-10">
        {/* Top Kinetic Scan Line */}
        <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

        <div className="flex items-center gap-3 mb-6 md:mb-8">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold border border-cyan-500/20 text-[10px] md:text-xs font-mono shadow-inner shrink-0">
            INFO
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-slate-100 tracking-wide font-sans">
            My Profile
          </h3>
        </div>

        {/* Simple & Humble Typography with Fluid Text Resizing */}
        <div className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed font-semibold tracking-wide space-y-5 md:space-y-6 font-sans max-w-none breakdown-words whitespace-normal">
          <p>
            Hi, I’m <span className="text-cyan-400 font-bold">Muhammad Danish</span>—a
            passionate Developer and Computer Science graduate from{" "}
            <span className="text-slate-100 font-bold">
              Kohat University of Science & Technology (KUST)
            </span>
            . I love building responsive, clean, and user-friendly websites
            using HTML, CSS, JavaScript, and React.js.
          </p>
          <p>
            Recently, I focused on expanding my skills into full-stack
            development by working on{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500 font-bold">
              NutriSmart
            </span>
            , a web application where I integrated React.js with Firebase to
            handle smooth user experiences and secure authentication. I
            genuinely enjoy solving coding problems, improving the details of my
            designs, and learning new technologies to keep growing.
          </p>
          <p>
            Looking ahead, I am highly interested in further exploring
            Artificial Intelligence and Data Science for my future career. I am
            always eager to learn, collaborate, and take on new challenges as a
            developer.
          </p>
        </div>

        {/* Bottom Status Element - Adjusted for small screens stacking */}
        <div className="mt-8 md:mt-12 pt-4 md:pt-6 border-t border-slate-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 text-[11px] md:text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>OPEN FOR ROLES</span>
          </div>
          <span className="text-slate-600 self-end sm:self-auto">KUST_GRAD</span>
        </div>
      </div>
    </section>
  );
}

export default About;


