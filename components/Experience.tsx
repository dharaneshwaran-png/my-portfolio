import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

const experienceData = [
    {
        role: 'Artificial Intelligence Intern',
        company: 'Code Core Global',
        date: 'Upcoming: Sep 2025 – Nov 2025',
        description: 'Eager to apply academic knowledge to build and train AI models, contributing to real-world machine learning projects and NLP-based chatbot enhancements.'
    },
    {
        role: 'Digital Marketing Intern',
        company: 'Joy Innovation',
        date: 'Jun 2024 - Jul 2024',
        description: 'Created and scheduled social media posts for Instagram and LinkedIn. Conducted keyword research and wrote SEO-optimized content to improve search rankings, and analyzed performance metrics.'
    },
];

const ExperienceItem: React.FC<typeof experienceData[0]> = ({ role, company, date, description }) => (
    <motion.div
        className="mb-10 ml-10"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
    >
        <span className="absolute flex items-center justify-center w-8 h-8 bg-green-200 rounded-full -left-4 ring-8 ring-slate-50 dark:ring-slate-900 dark:bg-green-900">
            <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
        </span>
        <h3 className="flex items-center mb-1 text-lg font-semibold text-slate-900 dark:text-white">
          {role} 
          <span className="text-green-600 dark:text-green-500 text-sm font-medium mr-2 px-2.5 py-0.5 rounded ml-3 bg-green-100 dark:bg-green-900/50">{company}</span>
        </h3>
        <time className="block mb-2 text-sm font-normal leading-none text-slate-500 dark:text-slate-400">{date}</time>
        <p className="text-base font-normal text-slate-600 dark:text-slate-300">{description}</p>
    </motion.div>
);

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Work Experience">
      <div className="relative border-l-2 border-green-300 dark:border-green-700/50 max-w-2xl mx-auto">
        {experienceData.map((job, index) => (
          <ExperienceItem key={index} {...job} />
        ))}
      </div>
    </Section>
  );
};

export default Experience;