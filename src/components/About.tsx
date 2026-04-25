
import { motion } from 'framer-motion';
import { CONFIG } from '../config';
import { Youtube, User, Heart, Coffee } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-neutral-900 text-white overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-500/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-red-500/20 text-red-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <User size={16} />
              <span>The Creator</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Who is <span className="text-red-500">{CONFIG.channelName}</span>?
            </h2>
            <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
              {CONFIG.aboutText}
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Youtube, title: 'Content Focus', text: 'Daily uploads about tech and gaming.' },
                { icon: Heart, title: 'Passion', text: 'Dedicated to helping others learn and grow.' },
                { icon: Coffee, title: 'Consistency', text: 'Building a community since 2009.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="bg-neutral-800 p-3 rounded-xl text-red-500">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-neutral-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border-8 border-neutral-800 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000" 
                alt="Creator Workspace" 
                className="w-full h-auto"
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-8 -left-8 bg-green-500 p-8 rounded-3xl shadow-xl z-20 hidden md:block">
              <p className="text-4xl font-bold text-white">17</p>
              <p className="text-green-100 font-medium">Years Active</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
