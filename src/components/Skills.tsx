import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Database, PenTool as Tool } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'programming' | 'tools';
}

const Skills: React.FC = () => {
  const skills: Skill[] = [
    // Frontend
    { name: 'HTML5', level: 90, category: 'frontend' },
    { name: 'CSS3', level: 85, category: 'frontend' },
    { name: 'JavaScript', level: 75, category: 'frontend' },
    { name: 'React.js', level: 80, category: 'frontend' },
    
    // Backend
    { name: 'Node.js', level: 75, category: 'backend' },
    { name: 'Express.js', level: 80, category: 'backend' },
    
    // Programming & Database
    { name: 'C++', level: 85, category: 'programming' },
    { name: 'Data Structures & Algorithms', level: 80, category: 'programming' },
    { name: 'MySQL', level: 75, category: 'programming' },
    { name: 'MongoDB', level: 70, category: 'programming' },
    { name: 'OOP', level: 85, category: 'programming' },
    { name: 'Computer Networks', level: 70, category: 'programming' },
    { name: 'Operating Systems', level: 70, category: 'programming' },
    
    // Tools
    { name: 'Docker', level: 65, category: 'tools' },
    { name: 'Postman', level: 80, category: 'tools' },
    { name: 'GitHub', level: 85, category: 'tools' },
  ];

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: Code, color: 'from-blue-500 to-purple-600' },
    { id: 'backend', name: 'Backend', icon: Server, color: 'from-green-500 to-teal-600' },
    { id: 'programming', name: 'Programming', icon: Database, color: 'from-orange-500 to-red-600' },
    { id: 'tools', name: 'Tools', icon: Tool, color: 'from-pink-500 to-rose-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-12"
        >
          {categories.map((category) => {
            const categorySkills = skills.filter(skill => skill.category === category.id);
            const IconComponent = category.icon;
            
            return (
              <motion.div
                key={category.id}
                variants={itemVariants}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-xl"
              >
                <div className="flex items-center mb-8">
                  <div className={`p-3 bg-gradient-to-r ${category.color} rounded-lg mr-4`}>
                    <IconComponent className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {category.name}
                  </h3>
                </div>

                <div className="space-y-6">
                  {categorySkills.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <motion.div
                          className={`h-3 bg-gradient-to-r ${category.color} rounded-full`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;