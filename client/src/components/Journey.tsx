import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase } from "lucide-react";

export default function Journey() {
  const education = [
    {
      degree: "MASTER OF COMPUTER SCIENCE & AI",
      concentration: "ML & DATA ANALYST",
      period: "2024 - 2026",
      institution: "Illinois Institute of Technology, Chicago, IL",
      description: "Currently pursuing masters with specialization in Data Analytics and AI/ML"
    },
    {
      degree: "BACHELOR OF TECHNOLOGY & ELECTRONICS & COMMUNICATIONS ENGINEERING",
      period: "2020 - 2024",
      institution: "Heritage Institute of Technology, Kolkata, India",
      description: "Graduated with a GPA of 3.3"
    }
  ];

  const experience = [
    {
      title: "ENGINEER INTERN",
      period: "JUNE 2023 - JULY 2023",
      company: "Ardent Computech Pvt. Ltd.",
      responsibilities: [
        "Assisted the team in developing a full-stack hotel booking system utilizing React, Node.js, and MongoDB (MERN stack), which features real-time availability, secure payments, and an admin dashboard for efficient management.",
        "Implemented natural language processing for chatbot customer service and collaborative filtering for a recommendation engine.",
        "Performed data analysis and feature engineering to train ML models, enabling data-driven optimizations for personalized user experiences. Automated parts of the recommendation workflow to streamline analytics and improve guest satisfaction."
      ]
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-black text-white depth-container relative">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-8 relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-3d">
          Experience & Education
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Section */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-white" />
              <h3 className="text-3xl font-bold">Education</h3>
            </div>
            
            <div className="space-y-6 border-l-2 border-white/20 pl-6">
              {education.map((edu, index) => (
                <Card 
                  key={index} 
                  className="bg-white/5 border-white/10 p-6 shadow-3d card-3d glow-border"
                  data-testid={`card-education-${index}`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-white mt-2 -ml-9 ring-4 ring-black"></div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-white mb-1">
                        {edu.degree}
                        {edu.concentration && (
                          <span className="text-white/60"> | {edu.concentration}</span>
                        )}
                      </h4>
                      <Badge variant="secondary" className="mb-3">
                        {edu.period}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-white/80 italic mb-2">{edu.institution}</p>
                  <p className="text-white/70">{edu.description}</p>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Professional Experience Section */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-8 h-8 text-white" />
              <h3 className="text-3xl font-bold">Professional Experience</h3>
            </div>
            
            <div className="space-y-6 border-l-2 border-white/20 pl-6">
              {experience.map((exp, index) => (
                <Card 
                  key={index} 
                  className="bg-white/5 border-white/10 p-6 shadow-3d card-3d glow-border"
                  data-testid={`card-experience-${index}`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-white mt-2 -ml-9 ring-4 ring-black"></div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-white mb-1">
                        {exp.title}
                      </h4>
                      <Badge variant="secondary" className="mb-3">
                        {exp.period}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-white/80 italic mb-4">{exp.company}</p>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-white/70 flex gap-2">
                        <span className="text-white/40 mt-1.5">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}