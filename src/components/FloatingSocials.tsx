import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Code2 } from 'lucide-react';

const FloatingSocials: React.FC = () => {
  const socials = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/sushant-rout',
      icon: Linkedin,
      color: 'hover:bg-blue-600'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/Sushant0505',
      icon: Github,
      color: 'hover:bg-gray-800'
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/Sushant1812',
      icon: Code2,
      color: 'hover:bg-orange-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="fixed right-8 top-1/2 transform -translate-y-1/2 z-40 hidden lg:flex flex-col space-y-4"
    >
      {socials.map((social, index) => {
        const IconComponent = social.icon;
        return (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={{ scale: 1.2, x: -10 }}
            whileTap={{ scale: 0.9 }}
            className={`p-4 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-full shadow-lg ${social.color} hover:text-white transition-all duration-300 group`}
            title={social.name}
          >
            <IconComponent size={20} />
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
            >
              {social.name}
            </motion.div>
          </motion.a>
        );
      })}

      {/* Animated Line */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: 60 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="w-0.5 bg-gradient-to-b from-purple-600 to-blue-600 mx-auto"
      />
    </motion.div>
  );
};

export default FloatingSocials;