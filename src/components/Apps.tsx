
import { motion } from 'framer-motion';
import { CONFIG } from '../config';
import { ExternalLink, Code, Smartphone, Palette, FileText } from 'lucide-react';

const iconMap: Record<string, any> = {
  'Web App': Code,
  'App': Smartphone,
  'Design': Palette,
  'Blog': FileText
};

const Apps = () => {
  return (
    <section id="apps" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Apps & <span className="text-green-500">Projects</span></h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Tools, experiments, and projects I've built. Most of these are featured in my videos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONFIG.projects.map((project, index) => {
            const Icon = iconMap[project.category] || Code;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-neutral-800 rounded-3xl p-6 border border-neutral-100 dark:border-neutral-700 hover:border-green-500/50 dark:hover:border-green-500/50 transition-all duration-300 group shadow-sm hover:shadow-xl"
              >
                <div className="relative h-48 mb-6 rounded-2xl overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm p-2 rounded-lg text-green-500 shadow-sm">
                    <Icon size={20} />
                  </div>
                </div>
                
                <span className="text-xs font-bold text-green-500 uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold mb-3 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <a 
                  href={project.link}
                  className="flex items-center space-x-2 text-neutral-900 dark:text-white font-semibold hover:text-green-500 transition-colors"
                >
                  <span>View Project</span>
                  <ExternalLink size={16} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Apps;
