import { Code2, Database, Layout, Server, Smartphone, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Skill {
  icon: React.ReactNode;
  category: string;
  items: string[];
}

export default function Skills() {
  const skills: Skill[] = [
    {
      icon: <Code2 className="w-8 h-8" />,
      category: "Programming",
      items: ["Python", "R", "SQL", "C++", "JavaScript", "Node.js"],
    },
    {
      icon: <Database className="w-8 h-8" />,
      category: "Machine Learning & AI",
      items: ["TensorFlow", "CNN", "NLP", "Computer Vision", "Predictive Modeling"],
    },
    {
      icon: <Server className="w-8 h-8" />,
      category: "MLOps & Deployment",
      items: ["Docker", "Kubernetes", "Model Deployment", "Git", "AWS Cloud"],
    },
    {
      icon: <Layout className="w-8 h-8" />,
      category: "Data & Analytics",
      items: ["Matplotlib", "Data Cleaning", "Statistical Analysis", "Data Mining", "Distributed Computing"],
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      category: "Tools",
      items: ["MATLAB", "MongoDB", "MS Excel", "AutoCAD"],
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      category: "Full-Stack Development",
      items: ["React", "MERN Stack", "REST APIs", "Flask"],
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-black text-white depth-container relative">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-3d">
          Skills & Expertise
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
          {skills.map((skill, index) => (
            <Card
              key={skill.category}
              className="p-8 bg-card border-white/10 transition-all duration-500 card-3d glow-border"
              style={{
                transform: `translateZ(${20 + (index % 3) * 10}px)`,
                animationDelay: `${index * 80}ms`,
              }}
              data-testid={`card-skill-${skill.category.toLowerCase()}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="text-white/80">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold">{skill.category}</h3>
              </div>
              <ul className="space-y-2">
                {skill.items.map((item) => (
                  <li key={item} className="text-white/70 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}