import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Code, Target } from 'lucide-react';

interface Achievement {
  title: string;
  description: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
  category: string;
  highlight: string;
}

const Achievements: React.FC = () => {
  const achievements: Achievement[] = [
    {
      title: 'First Runner-Up - Hack the Future 1.0',
      description: 'Secured second place in a competitive hackathon by developing an innovative solution within tight time constraints, demonstrating strong problem-solving and teamwork skills.',
      icon: Trophy,
      category: 'Competition',
      highlight: '2025'
    },
    {
      title: 'Treasurer - OPTICA Student Chapter',
      description: 'Led financial operations and budget management for the student organization, organizing technical events and workshops while fostering collaboration among members.',
      icon: Users,
      category: 'Leadership',
      highlight: '2023-2024'
    },
    {
      title: 'LeetCode Problem Solving',
      description: 'Successfully solved 120+ algorithmic problems with a consistent 103+ day streak, earning 4 badges and demonstrating dedication to continuous learning and skill improvement.',
      icon: Code,
      category: 'Programming',
      highlight: '120+ Problems'
    },
    {
      title: 'Academic Excellence',
      description: 'Maintaining strong academic performance while actively participating in extracurricular activities, technical projects, and professional development initiatives.',
      icon: Target,
      category: 'Academic',
      highlight: '7.0 CGPA'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Highlighting significant milestones and accomplishments in my academic and professional journey
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-8"
        >
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 dark:opacity-10">
                  <IconComponent size={128} className="text-purple-600" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center">
                      <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg mr-4">
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <div>
                        <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 text-xs font-semibold rounded-full">
                          {achievement.category}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        {achievement.highlight}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {achievement.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold gradient-text mb-2"
            >
              120+
            </motion.div>
            <p className="text-gray-600 dark:text-gray-400">Problems Solved</p>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold gradient-text mb-2"
            >
              103+
            </motion.div>
            <p className="text-gray-600 dark:text-gray-400">Day Streak</p>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl md:text-5xl font-bold gradient-text mb-2"
            >
              5+
            </motion.div>
            <p className="text-gray-600 dark:text-gray-400">Certifications</p>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-4xl md:text-5xl font-bold gradient-text mb-2"
            >
              2+
            </motion.div>
            <p className="text-gray-600 dark:text-gray-400">Live Projects</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;