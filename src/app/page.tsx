// app/page.tsx

import React from 'react';
import Link, { } from 
  'next/link';

// --- Data ---
const userData = {
  name: "HAFIZ SAJID SYED",
  title: "Frontend Developer & UI/UX Enthusiast",
  bio: "Building stunning, high-performance web experiences with Next.js and Tailwind CSS. Specializing in modern, responsive design and robust code architecture.",
  socials: {
    github: "https://github.com", 
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
};

const projects = [
  {
    id: 1,
    title: "Modern UI/UX Website",
    description: "A fully responsive, sleek website built with Next.js 13, React.js, and Tailwind CSS, focusing on optimal performance.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript"],
    link: "#",
  },
  {
    id: 2,
    title: "Headless CMS Portfolio",
    description: "A customizable, markdown-based portfolio and blog with Tina CMS integration for easy content management.",
    tech: ["React", "shadcn/ui", "Tina CMS"],
    link: "#",
  },
  {
    id: 3,
    title: "3D Portfolio Website",
    description: "An immersive portfolio using Next.js, Three.js, and Tailwind CSS, incorporating 3D models and smooth animations.",
    tech: ["Next.js", "Three.js", "Framer Motion"],
    link: "#",
  },
];

// --- Components ---

// Project Card Component
const ProjectCard: React.FC<{ project: typeof projects[0] }> = ({ project }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 border border-gray-700">
    <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
    <p className="text-gray-400 mb-4">{project.description}</p>
    <div className="flex flex-wrap gap-2 mb-4">
      {project.tech.map((tech) => (
        <span key={tech} className="px-3 py-1 text-sm font-medium bg-gray-700 text-teal-400 rounded-full">
          {tech}
        </span>
      ))}
    </div>
    <Link href={project.link} className="text-teal-400 hover:text-teal-300 flex items-center group">
      View Project  className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /
    </Link>
  </div>
);

// Hero Section Component
const HeroSection: React.FC = () => (
  <section className="text-center py-20 md:py-32 bg-gray-900">
    <div className="container mx-auto px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 animate-fadeIn">
        Hi, I'm <span className="text-teal-400">{userData.name}</span>
      </h1>
      <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">{userData.bio}</p>
      <div className="flex justify-center space-x-6">
        <Link href={userData.socials.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300">
           className="h-8 w-8" /
        </Link>
        <Link href={userData.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300">
           className="h-8 w-8" /
        </Link>
        <Link href={userData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300">
           className="h-8 w-8" /
        </Link>
      </div>
      <Link href="#contact" className="mt-10 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-gray-900 bg-teal-400 hover:bg-teal-300 transition duration-300">
        Get In Touch
      </Link>
    </div>
  </section>
);

// Projects Section Component
const ProjectsSection: React.FC = () => (
  <section id="projects" className="py-20 md:py-32 bg-gray-800">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-white text-center mb-16">Featured Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  </section>
);

// About Section Component
const AboutSection: React.FC = () => (
  <section id="about" className="py-20 md:py-32 bg-gray-900">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-white text-center mb-16">About Me</h2>
      <div className="max-w-4xl mx-auto text-gray-400 text-lg space-y-6">
        <p>
          I have extensive experience in building and deploying fully responsive, modern UI/UX websites. My approach focuses on clean code, reusable components, and a mobile-first philosophy.
        </p>
        <p>
          I am passionate about implementing advanced features like smooth animations using libraries such as Framer Motion and integrating robust backends with technologies like Tina CMS.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div className="flex items-start space-x-4">
             className="h-8 w-8 text-teal-400 shrink-0 mt-1" /
            <div>
              <h3 className="text-xl font-semibold text-white">Clean Code</h3>
              <p className="text-gray-400">Adhering to best practices for maintainable and scalable code.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
             className="h-8 w-8 text-teal-400 shrink-0 mt-1" /
            <div>
              <h3 className="text-xl font-semibold text-white">Performance</h3>
              <p className="text-gray-400">Optimizing applications for speed and efficiency using Next.js features.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
             className="h-8 w-8 text-teal-400 shrink-0 mt-1" /
            <div>
              <h3 className="text-xl font-semibold text-white">Modern UI</h3>
              <p className="text-gray-400">Creating visually appealing interfaces with Tailwind CSS and modern design.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Main Page Component
const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
      </main>
      {/* You can add a Footer component here as well */}
    </div>
  );
};

export default Home;