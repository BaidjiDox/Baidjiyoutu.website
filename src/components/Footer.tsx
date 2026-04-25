
import { CONFIG } from '../config';
import { Youtube, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-green-500 rounded flex items-center justify-center text-white font-bold">
              B
            </div>
            <span className="font-bold text-neutral-900 dark:text-white">
              {CONFIG.channelName}
            </span>
          </div>
          
          <div className="flex items-center space-x-1 text-sm text-neutral-500">
            <span>Made with</span>
            <Heart size={14} className="text-red-500 fill-current" />
            <span>by {CONFIG.channelName} &copy; {new Date().getFullYear()}</span>
          </div>
          
          <div className="mt-4 md:mt-0">
            <a 
              href={CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-400 hover:text-red-500 transition-colors"
            >
              <Youtube size={18} />
              <span className="text-sm font-medium">Subscribe</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
