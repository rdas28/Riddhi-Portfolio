import { Card } from "@/components/ui/card";

interface AboutProps {
  profileImage: string;
}

export default function About({ profileImage }: AboutProps) {
  return (
    <section className="py-24 md:py-32 bg-black text-white depth-container relative">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-8 relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-3d">
          About Me
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
          <div className="flex justify-center">
            <Card className="overflow-hidden w-full max-w-md aspect-square bg-card border-white/10 card-3d shadow-3d-lg glow-border" style={{ transform: 'translateZ(30px)' }}>
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover object-center"
                data-testid="img-profile"
              />
            </Card>
          </div>
          
          <div className="space-y-6" style={{ transform: 'translateZ(20px)' }}>
            <div className="p-6 bg-white/5 border border-white/10 rounded-lg shadow-3d">
              <h3 className="text-2xl font-semibold mb-3">Hey there!</h3>
              <p className="text-white/70 leading-relaxed text-lg">
                I'm a Master's student in Computer Science at Illinois Institute of Technology, graduating May 2026. With hands-on experience in data science, feature engineering, and distributed computing, I specialize in automating data analysis and building ML models that translate insights into business impact.
              </p>
            </div>
            
            <div className="p-6 bg-white/5 border border-white/10 rounded-lg shadow-3d">
              <h4 className="text-xl font-semibold mb-3 text-white/90">What I Bring</h4>
              <p className="text-white/70 leading-relaxed">
                I thrive in collaborative, mentorship-driven environments focused on innovation and growth. With a solution-oriented mindset and strong analytical skills, I measure deliverable results and seek opportunities that emphasize learning, cross-functional collaboration, and high-impact contributions to organizational goals.
              </p>
            </div>
            
            <div className="p-6 bg-white/5 border border-white/10 rounded-lg shadow-3d">
              <h4 className="text-xl font-semibold mb-3 text-white/90">Beyond Work</h4>
              <p className="text-white/70 leading-relaxed">
                As the former Photography Club Head at Heritage Institute of Technology, I developed leadership skills while fostering creativity in team members. I bring this same passion for visual storytelling and attention to detail to my technical work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}