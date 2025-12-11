import React, { useEffect } from 'react';
import ResumeDownload from './ResumeDownload'; // ← make sure this exists
import TargetCursor from './TargetCursor';

const AboutSection = () => {
  const skillsData = [
    { name: 'Python', level: 85 },
    { name: 'Pandas', level: 80 },
    { name: 'NumPy', level: 80 },
    { name: 'Matplotlib', level: 75 },
    { name: 'Plotly', level: 70 },
    { name: 'MS Excel', level: 90 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'SQL Server', level: 75 },
    { name: 'Exploratory Data Analysis (EDA)', level: 85 },
    { name: 'Statistical Analysis', level: 80 },
    { name: 'Data Cleaning', level: 90 },
    { name: 'Data Visualization', level: 85 },
    { name: 'Canva Design', level: 80 },
    { name: 'Business Understanding', level: 75 },
    { name: 'Problem Solving', level: 85 }
  ];

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  return (
    <div className="w-full min-h-screen flex items-center scroll-smooth ">
      <div className="w-full lg:w-[80%] mx-auto px-4 sm:px-10 lg:px-0 flex flex-col gap-4 pt-10 pb-20 dark:text-white">
        {/* Title */}
        <div className="flex flex-col gap-2 mb-2 md:mb-4">
          <h2 className="text-4xl font-serif font-semibold text-[#452829] ">
            About Me
          </h2>
          <span className="w-16 h-[4px] bg-[#452829] rounded"></span>
          <span className="w-8 h-[4px] bg-[#452829] rounded"></span>
        </div>

        <h4 className="text-xl font-semibold border w-fit bg-[#452829] text-[#FBF3D1] p-2 ">
          I'm <span>Varsha Singh, an engineer having a mindset of Entrepreneur. </span>
        </h4>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          I am <strong>Varsha Singh</strong>, a proud daughter of <strong>Purvanchal</strong> and an <strong>Aspiring Data Analyst</strong> passionate about transforming data into meaningful insights.  <br /><br />
          Alongside my analytics journey, I am the <strong>Founder of Vaishagri – The Fashion Edits, established in 2025</strong>, a modern saree brand dedicated to celebrating Indian traditions.
          Our philosophy is encapsulated in the tagline: <strong><em>"Saree that speaks Bhartiya Parampara"</em></strong> .  <br /><br />
          At Vaishagri, we curate handpicked collections with intricate craftsmanship, premium fabrics, and contemporary aesthetics, bringing the perfect blend of tradition and modernity to saree enthusiasts worldwide.  
          We focus on empowering women, promoting sustainable fashion, and creating a cultural experience through every drape.  
          I enjoy combining creativity, business strategy, and analytics to grow Vaishagri while also leveraging Python, Power BI, and other data tools to derive actionable insights in my professional work. <br />
        </p>

        <div className="w-full flex flex-col lg:flex-row gap-6 sm:gap-4 lg:gap-6 justify-between">
          {/* Left Column: Personal Info + Buttons */}
          <div className="w-full flex flex-col items-stretch gap-2">
            <h1 className='text-2xl font-serif font-semibold text-[#452829]'>My Details</h1>
            <span className="w-16 h-[4px] bg-[#452829] rounded"></span>

            <div className="flex flex-col sm:flex-row gap-2 md:gap-6 items-center justify-between font-serif">
              <ul className="w-full text-gray-900 dark:text-gray-200">
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
  <span className="font-bold">Website:</span> 
  <a 
    href="https://www.vaishagri.com" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="text-blue-700 hover:underline ml-1 underline"
  >
    vaishagri.com
  </a>
</li>
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">College:</span> IMS Engineering College
                </li>
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">Degree:</span> B.Tech in IT
                </li>
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">CGPA:</span> 8.2 
                </li>
                
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">Location:</span> Greater Noida India
                </li>
              </ul>

              <ul className="w-full text-gray-900 dark:text-gray-200 font-serif">
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                 <span className="font-bold">Email:</span> 
  <a 
    href="mailto:singh.varsha2402@gmail.com" 
    className="text-blue-600 hover:underline ml-1"
  >
    singh.varsha2402@gmail.com
  </a>
                </li>
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">Phone:</span> +91 635-5520-918
                </li>
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">Employment:</span> Open to Work
                </li>
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">Birthday:</span> 24-Feb
                </li>
                <li className="py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="font-bold">Freelance:</span> Available
                </li>
              </ul>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start mt-4">
              <ResumeDownload />
              
            </div>
          </div>

          {/* Right Column: Skills */}
          <div className="w-full flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-2">
            <h1 className='text-2xl font-serif font-semibold text-[#452829]'>My Skills</h1>

            {skillsData.map((skill, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <div className="w-full flex justify-between font-semibold text-sm">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="h-full bg-[#452829] rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
