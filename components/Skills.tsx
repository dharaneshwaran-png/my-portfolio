import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

interface SkillCardProps {
  name: string;
  // Fix: Cannot find namespace 'JSX'. Use React.ReactElement instead.
  icon: React.ReactElement;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

const SkillCard: React.FC<SkillCardProps> = ({ name, icon }) => (
  <motion.div
    variants={itemVariants} 
    className="flex flex-col items-center justify-center p-6 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-white/30 dark:border-slate-700/50 shadow-md hover:shadow-lg hover:shadow-green-500/20 hover:-translate-y-1 transition-all duration-300"
  >
    <div className="w-16 h-16 mb-4 text-green-600 dark:text-green-500">{icon}</div>
    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{name}</h3>
  </motion.div>
);
// New, more modern icons
const skillsData = {
  frontend: [
    { name: 'HTML', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg> },
    { name: 'CSS', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM18 12l.813 2.846a4.5 4.5 0 003.09 3.09L24 18.75l-2.846.813a4.5 4.5 0 00-3.09 3.09L18 25.5l-.813-2.846a4.5 4.5 0 00-3.09-3.09L11.25 18l2.846-.813a4.5 4.5 0 003.09-3.09L18 12z" /></svg> },
    { name: 'JavaScript', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C13.18 7.061 14.285 7 15.39 7c1.104 0 2.208.06 3.314.182m-6.628 0v2.47m0 0a48.636 48.636 0 00-6 .37m6-.37a48.636 48.636 0 016 .37m-6 .37v2.47m6.628 0v2.47m-6.628 0l-5.25 11.25L3 21m9-3h7.5" /></svg> },
    { name: 'React', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 2.25a14.98 14.98 0 00-5.84 7.38m5.84 2.58a14.98 14.98 0 00-6.16 12.12A14.98 14.98 0 0015.59 21.75m0-14.37a14.98 14.98 0 00-5.84-7.38m5.84 7.38a14.98 14.98 0 016.16 12.12A14.98 14.98 0 019.63 21.75m0-14.37a14.98 14.98 0 01-5.84 7.38m5.84-2.58L15.59 2.25m-5.84 7.38L3.75 14.37m0-7.38L9.75 2.25" /></svg> },
  ],
  backend: [
    { name: 'Node.js', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg> },
    { name: 'Express', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.092 1.21-.138 2.43-.138 3.662v.512A48.678 48.678 0 007.5 12.512v.673A48.678 48.678 0 0012 13.5v.673A48.678 48.678 0 0016.5 12.512v-.673A48.678 48.678 0 0019.5 12v-.512z" /></svg> },
  ],
  tools: [
    { name: 'Git', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg> },
    { name: 'Power BI', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1.5-1.5m1.5 1.5l1.5-1.5m0 0l1.5 1.5m-4.5-1.5l1.5-1.5" /></svg> },
    { name: 'TensorFlow', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3.75H19.5M8.25 3.75V19.5M8.25 3.75C5.438 3.75 3.25 5.938 3.25 8.75c0 2.813 2.188 5 4.999 5h.001c2.813 0 5-2.187 5-5C13.25 5.938 11.063 3.75 8.25 3.75z" /></svg> },
  ]
};

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="My Tech Stack">
      <div className="space-y-16">
        <div>
          <h3 className="text-xl font-semibold text-center mb-8 text-slate-800 dark:text-slate-200">Frontend</h3>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skillsData.frontend.map(skill => <SkillCard key={skill.name} {...skill} />)}
          </motion.div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-center mb-8 text-slate-800 dark:text-slate-200">Backend</h3>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skillsData.backend.map(skill => <SkillCard key={skill.name} {...skill} />)}
          </motion.div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-center mb-8 text-slate-800 dark:text-slate-200">Tools & Technologies</h3>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skillsData.tools.map(skill => <SkillCard key={skill.name} {...skill} />)}
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default Skills;