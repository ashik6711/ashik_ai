import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

const projectData: Project[] = [
  {
    id: 1,
    title: 'Neon Commerce',
    category: 'E-Commerce',
    image: 'https://picsum.photos/600/400?random=1',
    description: 'A futuristic headless e-commerce platform built with Next.js and Shopify.',
    techStack: ['Next.js', 'Tailwind', 'Shopify API']
  },
  {
    id: 2,
    title: 'Cyber Dashboard',
    category: 'SaaS App',
    image: 'https://picsum.photos/600/400?random=2',
    description: 'Real-time analytics dashboard with heavy data visualization and dark mode.',
    techStack: ['React', 'D3.js', 'Firebase']
  },
  {
    id: 3,
    title: 'AI Architect',
    category: 'AI Tool',
    image: 'https://picsum.photos/600/400?random=3',
    description: 'Generative AI interface for creating architectural layouts from text.',
    techStack: ['TypeScript', 'Gemini API', 'Three.js']
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-black relative">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(rgba(20,20,20,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(20,20,20,0.5)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Projects</span>
          </h2>
          <p className="text-gray-400">A selection of my recent digital creations.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all duration-300"
            >
              {/* Image Overlay */}
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <a href="#" className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-cyan-500 hover:text-black transition-colors">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-cyan-500 hover:text-black transition-colors">
                        <ExternalLink className="w-5 h-5" />
                    </a>
                </div>
              </div>

              <div className="p-6">
                <div className="text-xs text-cyan-400 font-display mb-2 uppercase tracking-wider">{project.category}</div>
                <h3 className="text-xl font-bold text-white mb-2 font-display">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                        <span key={tech} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded border border-gray-700">
                            {tech}
                        </span>
                    ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
