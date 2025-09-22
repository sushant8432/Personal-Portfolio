import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  year: string;
  description: string;
  credentialUrl?: string;
}

const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      title: 'Database Administration (Oracle)',
      issuer: 'RCPL India',
      year: '2024',
      description: 'Comprehensive training in Oracle database management, covering installation, configuration, backup, recovery, and performance optimization.',
    },
    {
      title: 'Networking Essentials',
      issuer: 'Cisco - ICT Academy',
      year: '2024',
      description: 'Fundamental networking concepts including network protocols, routing, switching, and network security principles.',
    },
    {
      title: 'Cybersecurity Analyst Simulation',
      issuer: 'TATA Forage',
      year: '2025',
      description: 'Hands-on experience in cybersecurity analysis, threat detection, incident response, and security assessment methodologies.',
    },
    {
      title: 'Software Engineering Simulation',
      issuer: 'Electronic Arts Forage',
      year: '2025',
      description: 'Practical exposure to software development lifecycle, agile methodologies, and game development processes.',
    },
    {
      title: 'Technology Simulation',
      issuer: 'Deloitte',
      year: '2025',
      description: 'Technology consulting experience covering digital transformation, data analytics, and enterprise solutions.',
    },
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="certifications" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="gradient-text">Certifications</span> & Training
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Professional certifications and specialized training programs that enhance my expertise
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg mr-4">
                  <Award className="text-white" size={24} />
                </div>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Calendar size={16} className="mr-1" />
                  {cert.year}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {cert.title}
              </h3>
              
              <p className="text-purple-600 dark:text-purple-400 font-semibold mb-4">
                {cert.issuer}
              </p>

              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                {cert.description}
              </p>

              {cert.credentialUrl && (
                <motion.a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold text-sm transition-colors"
                >
                  View Credential
                  <ExternalLink size={16} className="ml-1" />
                </motion.a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;