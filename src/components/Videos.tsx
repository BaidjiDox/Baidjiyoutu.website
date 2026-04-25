
import { motion } from 'framer-motion';
import { CONFIG } from '../config';
import { ExternalLink } from 'lucide-react';

const Videos = () => {
  return (
    <section id="videos" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">Latest <span className="text-red-500">Videos</span></h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Stay updated with the latest content from my channel. From coding tutorials to gaming highlights.
            </p>
          </div>
          <a 
            href={CONFIG.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 md:mt-0 text-red-500 font-semibold flex items-center space-x-2 hover:underline"
          >
            <span>View all on YouTube</span>
            <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CONFIG.featuredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg mb-4 bg-neutral-200 dark:bg-neutral-800">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-xl font-bold group-hover:text-red-500 transition-colors">
                {video.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;
