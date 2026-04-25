
import { motion } from 'framer-motion';
import { CONFIG } from '../config';
import { Mail, Youtube, Twitter, Github, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-4">Let's <span className="text-red-500">Connect</span></h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-12 text-lg">
              Have a question, a project idea, or just want to say hi? Feel free to reach out through any of these platforms!
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <a 
                href={CONFIG.youtubeUrl}
                className="flex items-center space-x-4 p-6 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 hover:border-red-500/30 transition-all group"
              >
                <div className="bg-red-500/10 p-3 rounded-xl text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Youtube size={24} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500">YouTube</p>
                  <p className="font-bold dark:text-white">{CONFIG.channelName}</p>
                </div>
              </a>
              
              <a 
                href={`mailto:${CONFIG.contactEmail}`}
                className="flex items-center space-x-4 p-6 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 hover:border-green-500/30 transition-all group"
              >
                <div className="bg-green-500/10 p-3 rounded-xl text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Email</p>
                  <p className="font-bold dark:text-white">Send Message</p>
                </div>
              </a>
            </div>

            <div className="flex space-x-4">
              {[
                { icon: Twitter, url: CONFIG.socialLinks.twitter },
                { icon: Github, url: CONFIG.socialLinks.github },
                { icon: Youtube, url: CONFIG.socialLinks.youtube }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.url}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-red-500 hover:text-white transition-all"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-100 dark:border-neutral-800 shadow-xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 opacity-70">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 opacity-70">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 opacity-70">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
                ></textarea>
              </div>
              <button 
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-red-500/20 active:scale-[0.98]"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
