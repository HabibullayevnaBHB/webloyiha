import React, { Children } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Smartphone,
  MousePointer2,
  WifiOff,
  Sparkles,
  ArrowRight } from
'lucide-react';
import { RippleButton } from '../components/RippleButton';
import { ScrollReveal } from '../components/ScrollReveal';
const features = [
{
  icon: Smartphone,
  title: 'Mobile-First vs Responsive',
  desc: 'See how layouts adapt and why mobile-first is crucial for modern UX.',
  color: 'bg-blue-500/10 text-blue-500'
},
{
  icon: MousePointer2,
  title: 'Touch vs Gesture',
  desc: 'Experience the difference between simple taps and fluid swipe gestures.',
  color: 'bg-purple-500/10 text-purple-500'
},
{
  icon: WifiOff,
  title: 'Offline vs PWA',
  desc: 'Test offline capabilities and app-like installation experiences.',
  color: 'bg-green-500/10 text-green-500'
},
{
  icon: Sparkles,
  title: 'World-Class Animations',
  desc: '60fps micro-interactions and layout transitions powered by Framer Motion.',
  color: 'bg-amber-500/10 text-amber-500'
}];

export function Landing() {
  const navigate = useNavigate();
  // Floating shapes animation variants
  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };
  return (
    <div className="min-h-full flex flex-col relative overflow-hidden">
      {/* Background abstract shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-20 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        
        <motion.div
          variants={floatingVariants}
          animate="animate"
          style={{
            animationDelay: '2s'
          }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.5
          }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-sm font-medium mb-8">
          
          <Sparkles size={16} className="text-primary" />
          <span>Next-Gen UX Platform</span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {
              opacity: 0
            },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}>
          
          {'Modern Interactive Web App'.split(' ').map((word, i) =>
          <motion.span
            key={i}
            className="inline-block mr-4 last:mr-0"
            variants={{
              hidden: {
                opacity: 0,
                y: 20
              },
              visible: {
                opacity: 1,
                y: 0
              }
            }}>
            
              {word}
            </motion.span>
          )}
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.4,
            duration: 0.5
          }}
          className="text-xl text-muted-foreground mb-10 max-w-2xl">
          
          Explore the future of web interfaces. A comprehensive demo showcasing
          mobile-first design, fluid gestures, offline capabilities, and rich
          animations.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.5,
            duration: 0.5
          }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          
          <RippleButton
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="w-full sm:w-auto">
            
            Start Dashboard
            <ArrowRight size={18} />
          </RippleButton>
          <RippleButton
            variant="outline"
            size="lg"
            onClick={() => navigate('/demos')}
            className="w-full sm:w-auto">
            
            Explore Demos
          </RippleButton>
        </motion.div>
      </div>

      <div className="bg-muted/30 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-12">
              Core Concepts Explored
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) =>
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
                <div className="bg-card border border-border rounded-2xl p-6 h-full hover:shadow-md transition-shadow">
                  <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                  
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </div>);

}