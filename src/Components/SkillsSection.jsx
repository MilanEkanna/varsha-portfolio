import React from 'react';

// Skill list with clean icons (no trailing spaces)
const skills = [
  // Core Basics
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },

  // Programming & Libraries
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
  { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
  { name: 'Matplotlib', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' },
  { name: 'Plotly', icon: 'https://simpleicons.org/icons/plotly.svg' },

  // Analytics Concepts (No official icons, using SimpleIcons or placeholders)
  { name: 'Data Visuals', icon: 'https://cdni.iconscout.com/illustration/premium/thumb/businessman-working-on-data-visualization-illustration-svg-download-png-10402649.png' },
  { name: 'Statistical Analysis', icon: 'https://imgs.search.brave.com/YW7JL_n28JDi15WCl8C_yOOwkAlnC984FL6c1Sjpkic/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG5p/Lmljb25zY291dC5j/b20vaWxsdXN0cmF0/aW9uL3ByZW1pdW0v/dGh1bWIvZGF0YS12/aXN1YWxpemF0aW9u/LWlsbHVzdHJhdGlv/bi1zdmctZG93bmxv/YWQtcG5nLTY0MjQ2/NDEucG5n' },

  // Databases
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'SQL Server', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' },

  // Tools & Platforms
  { name: 'MS Excel', icon: 'https://imgs.search.brave.com/Vnfvrzbp4pv9IjAcoM4selFpzkttBCbInakUYV3rRc8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy83/LzczL01pY3Jvc29m/dF9FeGNlbF8yMDEz/LTIwMTlfbG9nby5z/dmc' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Canva', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg' },
];




// Single Skill Card (compact, uniform)
const SkillCard = ({ skill }) => (
  <div className="flex flex-col items-center justify-center min-w-[110px] px-3 py-6 bg-[#452829] rounded-full shadow-sm whitespace-nowrap">
    <img
      src={skill.icon}
      alt={skill.name}
      className="w-9 h-9 mb-1.5"
      loading="lazy"
    />
    <span className="text-[11px] font-medium text-[#FAE9C3] leading-tight">
      {skill.name}
    </span>
  </div>
);

// Marquee Component
const SkillsMarquee = () => {

  const duplicatedSkills = [...skills, ...skills, ...skills];

  return (
    <section className="w-full py-8 overflow-hidden  relative">
      <h2
          className="text-2xl sm:text-2xl font-bold text-center 
             text-[#FBF3D1] bg-[#452829] 
             py-2 px-4 
             w-fit
             mx-auto mb-16
             shadow-md transition-all duration-300 hover:scale-110"
      >
        My Skills :
      </h2>

      {/* Left fade mask */}
      <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-[#FAE9C3] to-transparent z-10 pointer-events-none"></div>
      {/* Right fade mask */}
      <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-[#FAE9C3] to-transparent z-10 pointer-events-none"></div>

      {/* Marquee container */}
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {duplicatedSkills.map((skill, idx) => (
            <div key={idx} className="flex-shrink-0 mx-3">
              <SkillCard skill={skill} />
            </div>
          ))}
        </div>
      </div>

       
      {/* ✅ Optimized smooth animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          display: flex;
          /* ✅ Critical for performance */
          will-change: transform;
          transform: translateZ(0); /* forces GPU layer */
          animation: marquee 10s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }

        /* Prevent layout shift on low-DPR screens */
        @media (prefers-reduced-motion: no-preference) {
          .animate-marquee {
            animation-timing-function: linear;
          }
        }
      `}</style>
      
    </section>
  );
};

export default SkillsMarquee;