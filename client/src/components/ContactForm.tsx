import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const socialLinks = [
  { icon: <SiGithub className="w-5 h-5" />, label: "GitHub", url: "https://github.com/rdas28", testId: "link-github" },
  { icon: <SiLinkedin className="w-5 h-5" />, label: "LinkedIn", url: "https://www.linkedin.com/in/riddhidas2801/", testId: "link-linkedin" },
];

  return (
    <section className="py-24 md:py-32 bg-black text-white depth-container relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center text-3d">
          Connect With Me
        </h2>
        
        <p className="text-xl text-white/70 mb-16 text-center leading-relaxed max-w-2xl mx-auto">
          Feel free to reach out for collaborations, opportunities, or just a friendly chat about data science and ML!
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
          <div style={{ transform: 'translateZ(25px)' }}>
            <Card className="p-8 bg-white/5 border-white/20 shadow-3d-lg card-3d glow-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-white/80">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                      placeholder="John Doe"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-white/80">
                      Your Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                      placeholder="john@example.com"
                      data-testid="input-email"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2 text-white/80">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                    placeholder="Let's collaborate!"
                    data-testid="input-subject"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-white/80">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 resize-none"
                    placeholder="Tell me about your project or idea..."
                    data-testid="input-message"
                  />
                </div>
                
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-white text-black hover:bg-white/90"
                  data-testid="button-send-message"
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
          
          <div className="space-y-6" style={{ transform: 'translateZ(20px)' }}>
            <Card className="p-6 bg-white/5 border-white/20 shadow-3d card-3d">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-white/60 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Address</h3>
                  <p className="text-white/70">Chicago, IL 60616</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-white/5 border-white/20 shadow-3d card-3d">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-white/60 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Call Me</h3>
                  <a href="tel:+18624353015" className="text-white/70 hover:text-white transition-colors">
                    +1 (862) 435-3015
                  </a>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-white/5 border-white/20 shadow-3d card-3d">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-white/60 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Email Me</h3>
                  <a href="mailto:riddhidas2001@gmail.com" className="text-white/70 hover:text-white transition-colors">
                    riddhidas2001@gmail.com
                  </a>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-white/5 border-white/20 shadow-3d card-3d">
              <h3 className="font-semibold text-lg mb-4">Connect on Social</h3>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <Button
                    key={link.label}
                    size="icon"
                    variant="outline"
                    className="border-white/20 hover:border-white/40"
                    onClick={() => window.open(link.url, '_blank')}
                    aria-label={link.label}
                    data-testid={link.testId}
                  >
                    {link.icon}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}