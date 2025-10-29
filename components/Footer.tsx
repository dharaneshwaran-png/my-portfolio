import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6 md:px-12 text-center text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} Dharaneshwaran S.K. All rights reserved.</p>
        <p className="text-sm mt-1">Built with React, Tailwind CSS, and Framer Motion.</p>
      </div>
    </footer>
  );
};

export default Footer;