// src/components/MyJourney.jsx
import React from 'react';
import { AcademicCapIcon, BriefcaseIcon, RocketLaunchIcon, SparklesIcon, EyeIcon } from '@heroicons/react/24/outline';

const MyJourney = () => {
  // Enhanced data with an 'icon' field for visual appeal
const journeyData = [
  {
    date: 'Apr 2016 - Apr 2017',
    title: '#SSC — Manasthali Education Center, Ballia',
    desc: 'Completed my Secondary School Certificate (SSC) at Manasthali Education Center, Ballia. During this foundational year, I developed a strong interest in technology and problem-solving. It was here that I cultivated curiosity for computers and basic programming concepts, which later influenced my career in IT and data analytics. This period also strengthened my discipline and academic commitment.',
    icon: AcademicCapIcon
  },
  {
    date: 'Apr 2018 - Apr 2019',
    title: '#HSC — Devasthali Vidyapeeth, Ballia',
    desc: 'Completed Higher Secondary Certificate (HSC) with 72.6% marks, focusing on science subjects. These years were crucial for building analytical thinking and understanding logical problem solving. I started exploring basic computer programming and data concepts, laying the groundwork for my engineering studies.',
    icon: AcademicCapIcon
  },
  {
    date: 'Nov 2020',
    title: '#Admission at IMS Engineering College',
    desc: 'Started my B.Tech in Information Technology at IMS Engineering College, Ghaziabad. This marked the beginning of my formal journey into computer science, web development, and programming. I gained exposure to foundational subjects like data structures, algorithms, databases, and software engineering principles, which became the base for future hands-on projects.',
    icon: AcademicCapIcon
  },
  {
    date: '2020–2022',
    title: '#Early College Projects & Learning',
    desc: 'During the initial years of college, I worked on small web and programming projects, experimenting with HTML, CSS, and JavaScript. I explored relational databases and wrote basic SQL queries to handle data. Simultaneously, I began learning Python for basic data manipulation and analysis, cultivating an early interest in data-driven decision making and problem-solving.',
    icon: SparklesIcon
  },
  {
    date: '2022–2023',
    title: '#Advanced Learning & Mini Projects',
    desc: 'I advanced my skills in Python, Pandas, NumPy, and data visualization libraries such as Matplotlib and Plotly. Built mini-projects analyzing datasets and creating visual dashboards. Explored Django framework for creating web-based analytics solutions. Learned to clean and process raw data, perform exploratory data analysis (EDA), and present insights effectively, preparing for real-world data projects.',
    icon: SparklesIcon
  },
  {
    date: 'Jul 2023 - Sep 2023',
    title: '#Data Analyst Apprenticeship — ICT Academy, Noida',
    desc: 'Worked as a Data Analyst Apprentice at ICT Academy. Handled large datasets (100K+ records) and applied Python libraries for analysis. Built interactive dashboards using Power BI to visualize trends and metrics. Implemented machine learning algorithms for supervised learning tasks. Developed Django-based web interfaces to integrate analytics solutions. Learned teamwork, project reporting, and the importance of actionable insights in decision-making.',
    icon: BriefcaseIcon
  },
  {
    date: 'Nov 2023 - Mar 2024',
    title: '#Capstone & College Projects',
    desc: 'Completed multiple college projects applying Python, SQL, and data visualization skills. Analyzed complex datasets, created dashboards, and automated reporting processes. Focused on exploratory data analysis (EDA), statistical analysis, and delivering meaningful insights to guide decisions. These projects strengthened my technical problem-solving and project management abilities.',
    icon: AcademicCapIcon
  },
  {
    date: 'Apr 2024',
    title: '#Campus Placement & Selection at Integer Telecom Services',
    desc: 'Selected as Graduate Engineer Trainee at Integer Telecom Services, Noida. This opportunity allowed me to bridge academic learning with industry-level challenges. I prepared for placement rigorously and gained exposure to network troubleshooting, AWS cloud services, and client communication. Securing this role was a major confidence booster.',
    icon: BriefcaseIcon
  },
  {
    date: 'Jul 2024 – Oct 2024',
    title: '#Graduate Engineer Trainee — Integer Telecom Services',
    desc: 'Worked in a real-world production environment addressing over 20 technical issues weekly, reducing downtime by 20%. Implemented AWS-based troubleshooting strategies, improving visibility and decreasing response time by 30%. Contributed to network expansion by supporting AT&T site operations. Acquired soft skills including communication, teamwork, and time management. Expanded my understanding of enterprise-level problem-solving and operational efficiency.',
    icon: BriefcaseIcon
  },
  {
    date: 'Late 2024',
    title: '#Skills Acquisition & Learning in 2024',
    desc: '2024 was a transformative year where I mastered Python, Pandas, NumPy, Matplotlib, Plotly, Power BI, SQL Server, and PostgreSQL. I created data dashboards, performed statistical analysis, and applied EDA to multiple datasets. Simultaneously, strengthened my full-stack development skills in MERN stack, Next.js, Tailwind CSS, and WebSockets/MQTT. Learned state management with Redux, RTK Query, Zustand, and Recoil. This period laid a solid foundation for analytics and web development expertise.',
    icon: SparklesIcon
  },
  {
    date: 'Early 2025',
    title: '#The Idea of Vaishagri',
    desc: 'Conceived Vaishagri — a premium saree brand rooted in Indian tradition. Inspired by my Purvanchal heritage, I envisioned a platform blending handcrafted, curated saree collections with modern e-commerce experience. Focused on product quality, aesthetics, and cultural storytelling, planning to deliver value to customers while preserving traditional craftsmanship.',
    icon: SparklesIcon
  },
  {
    date: 'Mid 2025',
    title: '#Launch of Vaishagri',
    desc: 'Turned the dream into reality by officially launching Vaishagri. Philosophy: _"Saree that speaks Bhartiya Parampara."_ Focused on providing elegant, handpicked saree collections, combining tradition with a seamless online shopping experience. Managed design, marketing, and operations while ensuring the brand conveys Indian cultural essence to every customer.',
    icon: RocketLaunchIcon
  },
  {
    date: '2025',
    title: '#Entrepreneurial Skills & Business Learning',
    desc: 'Learned entrepreneurship hands-on: business planning, inventory management, customer engagement, digital marketing, and e-commerce operations. Applied data analytics to track sales, optimize stock, and understand customer behavior. Developed the ability to merge technical, creative, and business skills to make Vaishagri successful.',
    icon: SparklesIcon
  },
  {
    date: '2025+',
    title: '#Forward Journey with Vaishagri',
    desc: 'Continuing to expand Vaishagri’s presence and product range. Using analytics, Python, SQL, and Power BI to optimize operations, understand trends, and improve customer experience. Combining entrepreneurial vision with technical expertise for sustained brand growth and innovation. Always exploring ways to innovate while maintaining cultural authenticity.',
    icon: RocketLaunchIcon
  },
  {
    date: 'Future',
    title: '#Looking Ahead',
    desc: 'Looking forward to growth as a Data Analyst, Full-Stack Developer, and Entrepreneur. Aiming to leverage technology, analytics, and business acumen to deliver impactful solutions, scale Vaishagri, and contribute meaningfully to projects that blend tradition, technology, and innovation.',
    icon: SparklesIcon
  }
];



  return (
    <section className="journey-section">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-[#452829]">
          ✦ My Journey as Data Analyst & Entrepreneur 
        </h2>
        <p className="text-[#452829] mt-4 max-w-2xl mx-auto opacity-80">
          <em>Not always straight — but every turn taught me something new.</em>
        </p>
      </div>

      {/* Desktop View Timeline (Hidden on mobile) */}
      <div className="hidden md:block relative">
        {/* The central timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#6d4a45] h-full" aria-hidden="true"></div>

        <div className="relative z-10 space-y-12">
          {journeyData.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const Icon = item.icon; // Get the icon component

            return (
              <div key={idx} className={`flex items-center ${isEven ? 'justify-start' : 'justify-end'}`}>
                {/* Timeline Card */}
                <div className={`w-1/2 p-4 ${isEven ? 'pr-12' : 'pl-12'}`}>
                    <div className="journey-card">
                        <span className="text-2xl font-semibold text-[#FFD08A] p-1 rounded-xl border-4 border-double border-[#FFD08A] pr-4 pl-4">{item.date}</span>
                        <h3 className="text-lg md:text-xl font-bold text-[#FFE1AF] mt-6">{item.title}</h3>
                        <p className="text-[#E6C29E] mt-3 leading-relaxed">{item.desc}</p>
                    </div>
                </div>

                {/* Timeline Icon/Marker */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                    <div className="timeline-marker">
                        <Icon className="w-5 h-5 text-[#452829]" />
                    </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile View — Simplified vertical with mini path */}
      <div className="md:hidden space-y-8 relative">
        <div className="absolute left-4 top-0 bottom-0 w-1 bg-[#6d4a45] " aria-hidden="true"></div>
        {journeyData.map((item, idx) => {
            const Icon = item.icon;
            return (
                <div key={idx} className="relative pl-12 mr-4">
                    <div className="absolute left-0 top-0">
                        <div className="mobile-timeline-marker">
                            <Icon className="w-4 h-4 text-[#452829]" />
                        </div>
                    </div>
                    <div className="journey-card-mobile">
                        <span className="text-xs font-semibold text-[#FFD08A]">{item.date}</span>
                        <h3 className="text-lg font-bold text-[#FFE1AF] mt-1">{item.title}</h3>
                        <p className="text-[#E6C29E] mt-2 leading">{item.desc}</p>
                    </div>
                </div>
            );
        })}
      </div>

      <style jsx>{`
        /* --- General Section Styling --- */
        .journey-section {
          padding: 1rem 1rem;
          max-width: 72rem; /* max-w-6xl */
          margin-left: auto;
          margin-right: auto;
          padding-top: 1rem;
          padding-bottom: 1rem;
        }

        /* --- Shared Card Styling (Desktop & Mobile) --- */
        .journey-card {
          background-color: #452829; /* A deep brown/maroon */
          border-radius: 0.75rem; /* rounded-xl */
          padding: 1.5rem; /* p-6 */
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* shadow-lg */
          border: 1px solid #6d4a45;
          /* Add interactive transition */
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }

        .journey-card:hover {
            transform: scale(1.03);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        /* --- Desktop Timeline Marker (The circle with the icon) --- */
        .timeline-marker {
          width: 50px;
          height: 50px;
          background-color: #FFD08A; /* A light yellow/gold accent color */
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 4px solid white; /* White border to stand out against the line */
          box-shadow: 0 0 0 3px #452829; /* A subtle glow/border effect */
          z-index: 20;
        }

        /* --- Mobile Timeline Marker --- */
        .mobile-timeline-marker {
          width: 32px;
          height: 32px;
          background-color: #FFD08A;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid white;
          box-shadow: 0 0 0 2px #452829;
          z-index: 20;
          left: -16px; /* Adjust position to align with the timeline line */
          top: 0;
        }

        /* --- Mobile View Specific Styling --- */
        .journey-card-mobile {
            background-color: #452829;
            border-radius: 0.75rem;
            padding: 1.25rem; /* p-5 */
            border: 1px solid #6d4a45;
        }
      `}</style>
    </section>
  );
};

export default MyJourney;