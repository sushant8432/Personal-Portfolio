import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Calendar } from 'lucide-react';

const About: React.FC = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          >
            About <span className="gradient-text">Me</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
            I'm a passionate Computer Science student with a strong foundation in full-stack development
            and a keen interest in creating innovative digital solutions.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-gray-600 dark:text-gray-300">
                I'm currently pursuing a B.Tech in Computer Science Engineering at Tula's Institute, 
                Dehradun, where I've maintained a solid academic record while actively engaging in 
                practical learning experiences.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                My journey in technology spans across full-stack development, with expertise in 
                modern frameworks like React.js, Node.js, and database technologies. I'm passionate 
                about solving complex problems and have demonstrated this through competitive programming 
                on platforms like LeetCode.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Beyond coding, I've taken on leadership roles, serving as Treasurer for the OPTICA 
                Student Chapter, and have achieved recognition in hackathons, including being the 
                First Runner-Up at Hack the Future 1.0.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Info</h3>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-gray-600 dark:text-gray-300"
                >
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                    <MapPin className="text-purple-600 dark:text-purple-400" size={20} />
                  </div>
                  <span>Bhubaneswar, OD, India</span>
                </motion.div>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-gray-600 dark:text-gray-300"
                >
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                    <Mail className="text-purple-600 dark:text-purple-400" size={20} />
                  </div>
                  <a href="mailto:sushant.8432@gmail.com" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    sushant.8432@gmail.com
                  </a>
                </motion.div>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-gray-600 dark:text-gray-300"
                >
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                    <Phone className="text-purple-600 dark:text-purple-400" size={20} />
                  </div>
                  <a href="tel:+919151435700" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    +91 9151435700
                  </a>
                </motion.div>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-gray-600 dark:text-gray-300"
                >
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                    <Calendar className="text-purple-600 dark:text-purple-400" size={20} />
                  </div>
                  <span>Available for opportunities</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;