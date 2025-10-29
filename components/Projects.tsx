import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

const projectsData = [
  {
    title: 'VillageConnect AI Chatbot',
    description: 'An AI-powered chatbot designed to provide information and support for rural communities, built with modern web technologies.',
    tags: ['React', 'TypeScript', 'Vite', 'AI'],
    liveUrl: 'https://villageconnect-ai-chatbot.vercel.app/',
    githubUrl: 'https://github.com/dharaneshwaran-png/villageconnect-ai-chatbot.git',
    imageUrl: 'public/images/viilage bot.jpeg',
  },
];

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ProjectCard: React.FC<typeof projectsData[0]> = ({ title, description, tags, liveUrl, githubUrl, imageUrl }) => (
  <motion.div 
    variants={cardVariants}
    className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/30 dark:border-slate-700/50 shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col group"
  >
    <div className="overflow-hidden">
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"/>
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-700 dark:text-slate-300 mb-4 flex-grow">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map(tag => (
          <span key={tag} className="bg-green-100 text-green-800 dark:bg-green-900/70 dark:text-green-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">{tag}</span>
        ))}
      </div>
    </div>
    <div className="p-6 bg-slate-100/50 dark:bg-slate-700/30 mt-auto">
        <div className="flex justify-start space-x-4">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 font-semibold transition-colors">GitHub</a>
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-500 font-semibold transition-colors">Live Demo</a>
        </div>
    </div>
  </motion.div>
);

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="My Projects">
      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        transition={{ staggerChildren: 0.2 }}
      >
        {projectsData.map(project => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </motion.div>
    </Section>
  );
};

export default Projects;