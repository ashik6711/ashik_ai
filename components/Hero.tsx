import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import Robot3D from './Robot3D';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black">
      
      {/* Background Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left space-y-6 order-2 lg:order-1"
        >
          <div className="inline-block px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-display tracking-widest mb-4">
            SYSTEM ONLINE
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white font-display leading-tight">
            Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Ashik</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-400 font-light font-display">
            Front-End Developer
          </h2>
          
          <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
            I build modern, responsive, and interactive web experiences. 
            Merging artistic design with robust engineering to create the future of the web.
          </p>
          
          <div className="flex items-center space-x-6 pt-4">
            <a href="#projects" className="group relative px-8 py-3 bg-white text-black font-bold font-display clip-path-polygon hover:bg-cyan-400 transition-colors duration-300">
              <span className="relative z-10 flex items-center">
                VIEW WORK <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            
            <div className="flex space-x-4">
              <a href="#" className="p-2 border border-gray-700 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-gray-700 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-gray-700 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Content: 3D Robot */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full h-[500px] lg:h-[700px] relative order-1 lg:order-2 flex items-center justify-center"
        >
            <div className="absolute inset-0 bg-cyan-500/20 blur-[100px] rounded-full opacity-20 animate-pulse"></div>
            <Robot3D />
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-cyan-400 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
