import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Globe, Zap } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Code className="w-6 h-6 text-cyan-400" />,
      title: 'Clean Code',
      desc: 'Writing scalable, maintainable, and efficient code is my standard.'
    },
    {
      icon: <Globe className="w-6 h-6 text-purple-400" />,
      title: 'Global Scale',
      desc: 'Building applications that perform seamlessly across the globe.'
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-400" />,
      title: 'High Performance',
      desc: 'Optimizing for speed and smooth 60fps interactions.'
    },
    {
      icon: <User className="w-6 h-6 text-green-400" />,
      title: 'User Centric',
      desc: 'Designing interfaces that are intuitive and accessible.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 font-display">
              Orchestrating the Digital Future
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I am a passionate Front-End Engineer dedicated to crafting digital experiences that feel alive. 
              With a strong foundation in React and modern JavaScript ecosystems, I transform static designs into immersive, interactive realities.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              My approach merges technical precision with creative flair. Whether it's a complex dashboard or a 3D product showcase, 
              I ensure every pixel serves a purpose and every interaction feels instant.
            </p>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.4 }}
             className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl hover:border-cyan-500/50 transition-colors group"
              >
                <div className="mb-4 bg-gray-800 w-12 h-12 rounded-lg flex items-center justify-center group-hover:bg-gray-700 transition-colors">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2 font-display">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
