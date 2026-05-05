import React, { Children } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Smartphone, MousePointer2, WifiOff, ArrowRight } from 'lucide-react';
import { AnimatedCard } from '../components/AnimatedCard';
const demos = [
{
  id: 'mobile-vs-responsive',
  title: 'Mobile-First vs Responsive',
  desc: 'Interactive comparison of layout strategies. See how UI adapts in real-time.',
  icon: Smartphone,
  path: '/demos/mobile-vs-responsive',
  color: 'bg-blue-500',
  image:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
},
{
  id: 'touch-vs-gesture',
  title: 'Touch vs Gesture',
  desc: 'Playground for tap interactions vs fluid swipe and drag gestures.',
  icon: MousePointer2,
  path: '/demos/touch-vs-gesture',
  color: 'bg-purple-500',
  image:
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop'
},
{
  id: 'offline-vs-pwa',
  title: 'Offline vs PWA',
  desc: 'Test network resilience, caching strategies, and app installation.',
  icon: WifiOff,
  path: '/demos/offline-vs-pwa',
  color: 'bg-green-500',
  image:
  'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop'
}];

export function Demos() {
  const navigate = useNavigate();
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Interactive Demos</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Explore core frontend concepts through hands-on comparisons. Select a
          module below to start the interactive experience.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {demos.map((demo) =>
        <motion.div key={demo.id} variants={itemVariants} className="h-full">
            <AnimatedCard
            onClick={() => navigate(demo.path)}
            className="group h-full flex flex-col overflow-hidden border-border/50 hover:border-border transition-colors">
            
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <motion.img
                src={demo.image}
                alt={demo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              
                <div
                className={`absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center text-white z-20 shadow-lg ${demo.color}`}>
                
                  <demo.icon size={20} />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col bg-card">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {demo.title}
                </h3>
                <p className="text-muted-foreground text-sm flex-1 leading-relaxed">
                  {demo.desc}
                </p>
                <div className="mt-6 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  Launch Demo{' '}
                  <ArrowRight
                  size={16}
                  className="ml-1 group-hover:translate-x-1 transition-transform" />
                
                </div>
              </div>
            </AnimatedCard>
          </motion.div>
        )}
      </motion.div>
    </div>);

}