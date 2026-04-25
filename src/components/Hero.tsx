
import { motion } from 'framer-motion';
import { Youtube, ArrowRight, Sparkles } from 'lucide-react';
import { CONFIG } from '../config';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-neutral-100 dark:bg-neutral-800 px-4 py-2 rounded-full text-neutral-600 dark:text-neutral-300 text-sm font-medium mb-6">
            <Sparkles size={16} className="text-red-500" />
            <span>Welcome to the official website</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Hi, I'm <span className="gradient-text">{CONFIG.channelName}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {CONFIG.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="videos"
              smooth={true}
              duration={500}
              className="w-full sm:w-auto bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all cursor-pointer group"
            >
              <span>Explore Content</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a
              href={CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto border-2 border-red-500 text-red-500 px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
            >
              <Youtube size={20} />
              <span>YouTube Channel</span>
            </a>
          </div>
        </motion.div>

        {/* Floating Social Proof or Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {CONFIG.stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl font-bold text-neutral-900 dark:text-white">{stat.value}</span>
              <span className="text-neutral-500 text-sm uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
