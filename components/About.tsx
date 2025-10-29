import React from 'react';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <p className="text-center text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
        I am a passionate and detail-oriented Bachelor of Computer Applications student from Hindustan Institute of Technology and Science. With a strong foundation in web development and a growing interest in AI and Digital Innovation, I am eager to build impactful digital solutions. Outside of coding, I enjoy the strategic thrill of football and the creative escape of music. My goal is to leverage my technical skills to create intuitive and engaging user experiences.
      </p>
    </Section>
  );
};

export default About;