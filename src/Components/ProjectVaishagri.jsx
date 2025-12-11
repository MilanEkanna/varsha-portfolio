import React, { useEffect } from 'react';

const features = [
  {
    title: 'Vaishagri Brand Website',
    description: 'Designed and developed Vaishagri’s online presence using Google Sites, showcasing premium saree collections with seamless navigation, cultural storytelling, and modern aesthetics.'
  },
  {
    title: 'Product Catalog Management',
    description: 'Created structured product pages for sarees with high-quality images, detailed descriptions, and categorization to enhance user experience and facilitate easy browsing.'
  },
  {
    title: 'Customer Engagement & Contact',
    description: 'Integrated contact forms, WhatsApp links, and email options to facilitate direct customer communication and inquiries, ensuring prompt and personalized service.'
  },
  {
    title: 'Social Media Integration',
    description: 'Linked Vaishagri social channels (Instagram, Facebook, Pinterest) with website pages, allowing seamless promotion of saree collections and brand storytelling.'
  },
  {
    title: 'SEO Optimization',
    description: 'Implemented SEO-friendly structure, metadata, and content to improve visibility of Vaishagri in search engines and attract organic traffic to the site.'
  },
  {
    title: 'Analytics & Insights',
    description: 'Connected Google Analytics to track visitor behavior, engagement, and sales inquiries. Used insights to refine content and product display strategies.'
  }
];

// Tech stack used — clean & brand-focused
const techStack = [
  'Google Sites', 'Google Forms', 'Google Analytics', 'Canva', 'Instagram', 'Facebook', 'Pinterest', 'SEO Tools', 'WhatsApp Business', 'Email Communication'
];

const ProjectVaishagri = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  return (
    <section className="p-4 sm:p-6 lg:p-8 mx-auto max-w-6xl mb-16">
      <div className="text-center mb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center 
                       text-[#FBF3D1] bg-[#452829] 
                       py-2 px-6 
                       w-fit mx-auto 
                       shadow-md transition-all duration-300 hover:scale-105">
          ✦ Vaishagri | Features & Journey
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-8">

        <div className="md:w-2/5 flex flex-col items-center">
          <div className="mb-4 w-full flex justify-center">
            <img
              src="https://res.cloudinary.com/db39f2k2p/image/upload/v1765484518/vaishagri_ss_xahasf.png"
              alt="Vaishagri Website Screenshot"
              className=" w-full max-w-xs md:max-w-none shadow-lg border-4 border-[#452829]"
            />
          </div>

          {/* UI Label */}
          <div className="text-center mb-3">
            <span className="inline-block bg-[#452829] text-[#FBF3D1] px-3 py-1 rounded-full text-xl font-medium mb-4 mt-6">
              Vaishagri ~ The Fashion Edits
            </span>
          </div>

          {/* Tech Stack */}
          <div className="text-left max-w-2xl mx-auto">
            <h3 className="text-sm font-semibold text-[#452829] uppercase tracking-wider mb-2">
              <span className="inline-block mr-1">✦</span> Tools & Platforms Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center justify-center 
                   bg-[#452829]/10 text-[#452829] font-medium 
                   text-xs px-3 py-1.5 rounded-lg 
                   transition-all duration-200 
                   hover:bg-[#452829]/20 hover:scale-[1.02]
                   border border-[#452829]/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Features */}
        <div className="md:w-3/5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="h-full p-4 border-2 border-[#452829] border-t-0 border-l-0 
                           rounded-br-xl bg-[#F5F5F0] hover:bg-[#FDE7B3] transition-colors"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#452829] mb-2">{feature.title}</h3>
                <p className="text-gray-700 text-md leading-relaxed font-serif">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectVaishagri;
