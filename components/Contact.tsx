import React from 'react';
import Section from './Section';

const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/dharaneshwaran-png/villageconnect-ai-chatbot.git', icon: <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.839 9.492.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg> },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dharaneshwaran-s-k-569057316?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', icon: <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> },
    { name: 'Email', url: 'mailto:kuppuswamydharaneshwaran@gmail.com', icon: <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.003 5.884L10 11.882l7.997-5.998A2 2 0 0018 4H6a2 2 0 00-1.997 1.884zM18 8.118l-8 6-8-6V18a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg> },
];

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get in Touch">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-lg text-slate-700 dark:text-slate-300 mb-8">
          I'm always open to discussing new projects, creative ideas or opportunities to be part of an amazing team. Feel free to reach out!
        </p>

        <form className="space-y-6">
          <input type="text" placeholder="Your Name" required className="w-full p-3 rounded-md bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow" />
          <input type="email" placeholder="Your Email" required className="w-full p-3 rounded-md bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow" />
          <textarea placeholder="Your Message" rows={5} required className="w-full p-3 rounded-md bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"></textarea>
          <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-8 rounded-full hover:shadow-lg hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105">
            Send Message
          </button>
        </form>

        <div className="mt-12 flex justify-center space-x-6">
            {socialLinks.map(link => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name} className="text-slate-500 dark:text-slate-400 hover:text-green-600 dark:hover:text-green-500 transition-transform hover:scale-110 h-8 w-8">
                    {link.icon}
                </a>
            ))}
        </div>
      </div>
    </Section>
  );
};

export default Contact;