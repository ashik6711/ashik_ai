import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'React / Next.js', level: 95, color: 'bg-cyan-400' },
  { name: 'TypeScript', level: 90, color: 'bg-blue-500' },
  { name: 'Tailwind CSS', level: 98, color: 'bg-teal-400' },
  { name: 'Three.js / WebGL', level: 75, color: 'bg-purple-500' },
  { name: 'Node.js', level: 80, color: 'bg-green-500' },
  { name: 'UI / UX Design', level: 85, color: 'bg-pink-500' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
            Technical <span className="text-purple-500">Arsenal</span>
          </h2>
          <p className="text-gray-400">Tools and technologies I use to build the extraordinary.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-6"
            >
              <div className="flex justify-between mb-2 font-display">
                <span className="text-gray-200 font-medium">{skill.name}</span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className={`h-2.5 rounded-full ${skill.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
