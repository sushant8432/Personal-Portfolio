import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
  description?: string;
}

const Education: React.FC = () => {
  const educationData: EducationItem[] = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Tula\'s Institute',
      location: 'Dehradun',
      duration: '2022 – 2026',
      grade: 'CGPA: 7.0/10',
      description: 'Pursuing comprehensive education in computer science fundamentals, programming, and modern technologies.'
    },
    {
      degree: '12th Grade (Science Stream)',
      institution: 'Little Flower School',
      location: 'Gorakhpur',
      duration: '2022',
      grade: '76.2%',
      description: 'Completed higher secondary education with focus on Physics, Chemistry, and Mathematics.'
    },
    {
      degree: '10th Grade',
      institution: 'Monnet DAV Public School',
      location: 'Chhattisgarh',
      duration: '2020',
      grade: '78.2%',
      description: 'Completed secondary education with strong academic performance across all subjects.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My academic journey in computer science and technology
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 to-blue-600"></div>

          {educationData.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12'
              } md:w-1/2 ml-16`}
            >
              {/* Timeline Node */}
              <motion.div
                whileHover={{ scale: 1.2 }}
                className={`absolute w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full ${
                  index % 2 === 0 ? 'md:-left-3' : 'md:-right-3'
                } -left-[2.75rem] top-6 border-4 border-white dark:border-gray-900 shadow-lg`}
              ></motion.div>

              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                      <GraduationCap className="text-purple-600 dark:text-purple-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {item.degree}
                      </h3>
                      <p className="text-purple-600 dark:text-purple-400 font-semibold">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 text-sm font-semibold mb-2">
                      {item.grade}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin size={16} className="mr-2" />
                    <span className="text-sm">{item.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Calendar size={16} className="mr-2" />
                    <span className="text-sm">{item.duration}</span>
                  </div>
                </div>

                {item.description && (
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;