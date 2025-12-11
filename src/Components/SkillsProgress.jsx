import React from 'react'

const SkillsProgress = () => {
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

  return (
    <div className=" flex flex-col items-center gap-3 p-16 pb-8 pt-2 mt-16 ">
         <h4 className=" text-3xl font-serif font-semibold text-[#452829] mb-8">
          <span >My Expertise</span>
          
        </h4>
        
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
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
  )
}

export default SkillsProgress