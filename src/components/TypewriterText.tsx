import React, { useState, useEffect } from 'react';

const TypewriterText: React.FC = () => {
  const titles = [
    'Full Stack Developer',
    'Problem Solver',
    'UI/UX Enthusiast',
    'Tech Innovator',
  ];

  const [currentTitle, setCurrentTitle] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(100);

  useEffect(() => {
    const handleType = () => {
      const current = titles[currentIndex];
      
      if (isDeleting) {
        setCurrentTitle(prev => prev.slice(0, prev.length - 1));
        setTypeSpeed(50);
      } else {
        setCurrentTitle(prev => current.slice(0, prev.length + 1));
        setTypeSpeed(100);
      }

      if (!isDeleting && currentTitle === current) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && currentTitle === '') {
        setIsDeleting(false);
        setCurrentIndex(prev => (prev + 1) % titles.length);
      }
    };

    const timer = setTimeout(handleType, typeSpeed);
    return () => clearTimeout(timer);
  }, [currentTitle, currentIndex, isDeleting, typeSpeed, titles]);

  return (
    <span>
      {currentTitle}
      <span className="animate-pulse text-purple-600 dark:text-purple-400">|</span>
    </span>
  );
};

export default TypewriterText;