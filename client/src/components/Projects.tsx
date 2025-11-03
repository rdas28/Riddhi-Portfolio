import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="py-24 md:py-32 bg-black text-white depth-container relative">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-3d">
          Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className="group overflow-visible bg-card border-white/10 transition-all duration-500 card-3d glow-border"
              style={{
                transform: `translateZ(${index % 2 === 0 ? '15px' : '25px'})`,
                animationDelay: `${index * 100}ms`,
              }}
              data-testid={`card-project-${project.id}`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="backdrop-blur-md bg-white/10"
                        onClick={() => window.open(project.githubUrl, '_blank')}
                        data-testid={`button-github-${project.id}`}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </Button>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className="text-white/70 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="border-white/20 text-white/80"
                      data-testid={`badge-tag-${tag}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}