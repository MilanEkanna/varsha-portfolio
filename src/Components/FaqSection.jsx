import React, { useEffect } from 'react';


const FaqSection = () => {
      useEffect(() => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
                
            });
        }, []);
const faqs = [
  {
    question: 'What are your core skills in Data Analytics and related tools?',
    answer: 'I specialize in Data Analytics using Python, Pandas, NumPy, Matplotlib, Plotly, and MS Excel. I build interactive dashboards with Power BI, perform Exploratory Data Analysis (EDA), generate actionable insights, and work with databases like SQL Server and PostgreSQL for structured data analysis. My focus is on delivering data-driven solutions that help in decision-making and business strategy.',
  },
  {
    question: 'What tech stack and tools do you specialize in?',
    answer: 'I specialize in Data Analytics. My analytics stack includes Python, Pandas, NumPy, Matplotlib, Plotly, Power BI, SQL Server, PostgreSQL, MS Excel, and EDA. For web projects, I use MERN stack (MongoDB, Express, React, Node), Next.js, REST APIs, and Canva for design. Vaishagri projects combine clean, accessible front-end design with data-driven decision-making.',
  },
  {
    question: 'Are you available for freelance or remote full-time roles?',
    answer: 'Absolutely. I’m open to freelance projects, short-term contracts (3+ months), and full-time remote opportunities — especially roles where I can contribute to Data Analytics, web development, or entrepreneurial projects like Vaishagri.',
  },
  {
    question: 'How do you handle communication and project timelines?',
    answer: 'I prioritize clear, timely communication via email, WhatsApp, Slack, or Zoom. I follow Agile practices with weekly syncs, shared Trello/Notion boards, and GitHub for transparency. I commit only to realistic deadlines and always deliver on time.',
  },
  {
    question: 'Where are you based, and what are your working hours?',
    answer: 'I’m based in Purvanchal, U.P., India (IST). Typical working hours are 9 AM–6 PM, but I’m flexible for overlapping time zones with EU, UK, or US teams.',
  },
  {
    question: 'Tell me more about Vaishagri.',
    answer: 'Vaishagri is a premium saree brand founded in 2025. Our philosophy: _"Saree that speaks Bhartiya Parampara."_ We focus on curated, handpicked saree collections, blending tradition with modern e-commerce experience. As a proud daughter of Purvanchal, I aim to bring the essence of Indian heritage to every customer through Vaishagri, combining elegance, culture, and a seamless shopping experience.',
  },
  {
    question: 'What types of data projects have you worked on?',
    answer: 'I have worked on HR analytics, IPL analytics, population dashboards, and Amazon product analysis, using Python, Power BI, SQL, and visualization libraries to generate actionable insights for decision-making.',
  },
  {
    question: 'How do you approach SQL and database management?',
    answer: 'I write optimized queries, perform joins, aggregations, subqueries, and create views in SQL Server and PostgreSQL. I also design relational databases and generate analytics-ready datasets for dashboards and reports.',
  },
  {
    question: 'Can you create interactive dashboards?',
    answer: 'Yes! I use Power BI and Plotly to create interactive, visually appealing dashboards that allow stakeholders to explore data dynamically and gain insights quickly.',
  },
  {
    question: 'Do you perform data cleaning and preprocessing?',
    answer: 'Absolutely. I use Python (Pandas, NumPy) and SQL to clean, transform, and normalize datasets, ensuring accuracy and consistency before analysis and visualization.',
  },
  {
    question: 'How do you handle data visualization?',
    answer: 'I create meaningful visualizations using Matplotlib, Plotly, and Power BI. I focus on clarity, storytelling, and actionable insights, making complex datasets easy to understand.',
  },
  {
    question: 'Do you analyze large datasets?',
    answer: 'Yes, I have experience working with datasets of 100K+ records. I optimize queries and use efficient Python operations to handle large-scale analytics tasks effectively.',
  },
  {
    question: 'How do you apply statistical analysis in projects?',
    answer: 'I use statistical techniques to identify trends, correlations, and outliers in datasets, enabling data-driven decisions and predictive insights in both business and operational contexts.',
  },
  {
    question: 'How do you integrate analytics into business solutions?',
    answer: 'I combine data visualization, SQL insights, and dashboard reporting to provide actionable intelligence. For Vaishagri, this includes analyzing sales trends, customer behavior, and inventory optimization.',
  },
  {
    question: 'How does Vaishagri incorporate data-driven decisions?',
    answer: 'Vaishagri leverages analytics to understand customer preferences, optimize inventory, plan collections, and track e-commerce performance. This ensures each saree collection resonates with the brand’s vision and customer expectations.',
  }
];



  return (
    <section className="py-4 " id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Frequently Asked <span className="text-amber-600">Questions</span>
          </h2>
        </div>

        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border-l-4 border-amber-500 pl-2 pr-3">
              {/* Question */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-amber-100 text-amber-800 font-semibold">
                    {index + 1}
                  </span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                </div>
              </div>

              {/* Answer */}
              <div className="mt-4 ml-12">
                <div className="bg-[#452829] border border-amber-200 rounded-lg p-4 sm:p-5">
                  <p className="text-amber-100">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;