import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Journey from "@/components/Journey";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import DepthSection from "@/components/DepthSection";
import AnimatedBackground from "@/components/AnimatedBackground";

// Use simplified filenames for Mac
import project1 from '@assets/IMG_0240.jpg';
import project2 from '@assets/IMG_0241.jpg';
import project3 from '@assets/IMG_0245.jpg';
import project4 from '@assets/IMG_0243.jpg';
import project5 from '@assets/IMG_0244.jpg';
import project6 from '@assets/IMG_0242.jpg';
import profileImage from '@assets/IMG_8718.jpg';

export default function Portfolio() {
  const projects = [
    {
      id: '1',
      title: 'Voice-Activated Chat Bot with OpenAI GPT-3.5',
      description: 'Built an LLM-powered chatbot integrating Speech-to-Text (STT), GPT-3.5 API, and Text-to-Speech (TTS) for real-time interaction. Developed Flask backend and React frontend for user-friendly text/voice communication.',
      image: project1,
      tags: ['Python', 'Flask', 'React', 'OpenAI GPT-3.5', 'NLP'],
      githubUrl: 'https://github.com/rdas28/Simple-Chat-Bot',
    },
    {
      id: '2',
      title: 'CLRerNet on CULane: Lane Detection',
      description: 'Implemented CLRerNet on the CULane dataset (62K samples) for lane detection in autonomous driving. Integrated LaneIoU with DLA-34 + FPN backbone, achieving enhanced performance on challenging scenarios.',
      image: project2,
      tags: ['Python', 'Computer Vision', 'Docker', 'MMDetection', 'Deep Learning'],
      githubUrl: 'https://github.com/rdas28/CLRNet-CULane-Implementation',
    },
    {
      id: '3',
      title: 'RGB2Point – 3D Point Cloud Generation',
      description: 'Built RGB2Point, a CNN-based model to convert RGB images into 1024-point 3D point clouds. Applied in robotics, AR/VR, and 3D object recognition use cases with automated preprocessing pipeline.',
      image: project3,
      tags: ['Python', 'CNN', 'TensorFlow', '3D Vision', 'AR/VR'],
      githubUrl: 'https://github.com/rdas28/RGB2Point-Project',
    },
    {
      id: '4',
      title: 'Hotel Booking System (MERN Stack)',
      description: 'Developed a full-stack hotel booking system with real-time availability, secure payments, and admin dashboard. Implemented NLP chatbot and collaborative filtering for personalized recommendations.',
      image: project4,
      tags: ['React', 'Node.js', 'MongoDB', 'Express', 'NLP', 'ML'],
    },
    {
      id: '5',
      title: 'Identifying Hand-Written Letters',
      description: 'Developed a handwritten character recognition system using CNN with semi-supervised learning to improve accuracy through pseudo-labeling. Features confidence-based filtering, modular design with Vision Transformers, RNNs, and LSTMs, plus interactive GUI for real-time character input. Trained on MNIST dataset, optimized for edge deployment.',
      image: project5,
      tags: ['CNN', 'Deep Learning', 'MNIST', 'Vision Transformers', 'Python', 'TensorFlow'],
      githubUrl: 'https://github.com/rdas28/Identifying-Handwritten-Letters',
    },
    {
      id: '6',
      title: 'Sudoku Game',
      description: 'Built a modern, offline-capable Sudoku Progressive Web App with multiple difficulty levels, light/dark theme toggle, built-in timer, notes mode, and hint system. Features Service Workers for offline functionality, making it installable as a standalone app on desktop and mobile devices.',
      image: project6,
      tags: ['JavaScript', 'PWA', 'HTML5', 'CSS3', 'Service Workers', 'Web Development'],
      githubUrl: 'https://github.com/rdas28/Sudoku-Game',
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <DepthSection id="about">
          <About profileImage={profileImage} />
        </DepthSection>
        <DepthSection id="journey">
          <Journey />
        </DepthSection>
        <DepthSection id="projects">
          <Projects projects={projects} />
        </DepthSection>
        <DepthSection id="skills">
          <Skills />
        </DepthSection>
        <div id="contact">
          <ContactForm />
        </div>
        <Footer />
      </div>
    </div>
  );
}