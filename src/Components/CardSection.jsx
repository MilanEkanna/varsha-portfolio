import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const CardSection = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'

    });
  }, []);
  const navigate = useNavigate()
  const projects = [
    {
      id: 1,
      title: "Vaishagri - The Fashion Edits",
      description: "An entrepreneurial saree brand website showcasing premium handpicked collections, focused on user experience, product presentation, and brand identity.",
      githubUrl: "https://www.vaishagri.com",
      liveUrl: "https://www.vaishagri.com",
      imageUrl: "https://res.cloudinary.com/db39f2k2p/image/upload/v1765484518/vaishagri_ss_xahasf.png"
    },
    {
      id: 2,
      title: "Population Dashboard",
      description: "A Power BI dashboard analyzing population distribution, growth trends, age-group segmentation, and demographic insights using interactive visualizations.",
      githubUrl: "https://github.com/varshasingh24/POPULATION_DASHHBOARD.git",
      liveUrl: "https://example.com",
      imageUrl: "https://res.cloudinary.com/db39f2k2p/image/upload/v1765484722/population-dashboard_zh9nee.png"
    },
    {
      id: 3,
      title: "HR Data Analytics",
      description: "A data analytics project exploring employee distribution, salary structure, tax comparison, and retention trends through detailed dashboards and statistical insights.",
      githubUrl: "https://github.com/varshasingh24/HR_data_visualization.git",
      liveUrl: "https://example.com",
      imageUrl: "https://res.cloudinary.com/db39f2k2p/image/upload/v1765484848/hr_data_visuali_cb6qte.png"
    },
    {
      id: 4,
      title: "IPL Data Analytics",
      description: "Interactive analytics dashboard highlighting match results, team performance, player statistics, and season trends using Power BI and Python visualizations.",
      githubUrl: "https://github.com/varshasingh24/IPL-Data-Analysis.git",
      liveUrl: "https://example.com",
      imageUrl: "https://res.cloudinary.com/db39f2k2p/image/upload/v1765485007/ipl_xg1yrm.png"
    },
    {
      id: 5,
      title: "Amazon Product Analysis",
      description: "Data-driven analysis of Amazon products focusing on pricing trends, customer ratings, sales insights, and product competitiveness using Python and visualization libraries.",
      githubUrl: "https://github.com/varshasingh24/Amazonstore_dashboard.git",
      liveUrl: "https://example.com",
      imageUrl: "https://res.cloudinary.com/db39f2k2p/image/upload/v1765485186/amazon_yyrzpk.png"
    },
    {
      id: 6,
      title: "MS SQL Project",
      description: "A SQL Server–based analytics project involving complex queries, joins, stored procedures, and insights generation from structured datasets for business reporting.",
      githubUrl: "https://github.com/varshasingh24/MSSQL-Project.git",
      liveUrl: "https://example.com",
      imageUrl: "https://res.cloudinary.com/db39f2k2p/image/upload/v1765485180/mspro_jgbkxi.png"
    }
  ];

  return (
    <div><main className="flex-grow py-8 sm:py-12 px-4 sm:px-6 lg:px-8 m-2 font-serif ">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-2xl sm:text-2xl font-bold  
             text-[#FBF3D1] bg-[#452829] 
             py-2 px-4 
             w-fit
             mx-auto mb-16
             shadow-md "
        >
          See My Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8  ">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#452829]  shadow-md overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg "
            >
              <div className="h-40 sm:h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover border-4  border-[#452829]"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[#FFE1AF] animate-bounce mb-2">{project.title}</h3>
                <p className="text-[#FFE1AF] mb-4 text-sm sm:text-base line-clamp-3">{project.description}</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#FFE1AF] text-[#452829] font-bold py-2 px-3 sm:px-4 rounded-lg  transition-colors text-center text-sm sm:text-base"
                  >
                    GitHub
                  </a>
                  
                  {project.id === 1 && (<>
                  <button onClick={() => navigate('/project-detail')} className="flex-1 bg-[#FFE1AF] text-[#452829] font-bold py-2 px-3 sm:px-4 rounded-lg  transition-colors text-center text-sm sm:text-base">Detail</button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-indigo-600 text-white py-2 px-3 sm:px-4 rounded-lg hover:bg-indigo-700 transition-colors text-center text-sm sm:text-base"
                    >
                      Live View
                    </a>
                  </>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main></div>
  )
}

export default CardSection








