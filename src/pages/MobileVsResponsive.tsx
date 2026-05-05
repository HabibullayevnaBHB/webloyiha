import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Monitor, CheckCircle2, ArrowLeft } from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';
import { useNavigate } from 'react-router-dom';
export function MobileVsResponsive() {
  const navigate = useNavigate();
  const [isResponsive, setIsResponsive] = useState(false);
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-full flex flex-col">
      <button
        onClick={() => navigate('/demos')}
        className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6 w-fit">
        
        <ArrowLeft size={16} /> Back to Demos
      </button>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Mobile-First vs Responsive
          </h1>
          <p className="text-muted-foreground mt-2">
            Toggle between design approaches to see the structural differences.
          </p>
        </div>

        <div className="bg-card border border-border p-2 rounded-2xl flex items-center gap-4 shadow-sm">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-colors ${!isResponsive ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
            
            <Smartphone size={18} />
            <span className="text-sm font-medium">Mobile-First</span>
          </div>
          <ToggleSwitch
            isOn={isResponsive}
            onToggle={() => setIsResponsive(!isResponsive)} />
          
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-colors ${isResponsive ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
            
            <Monitor size={18} />
            <span className="text-sm font-medium">Responsive</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-[500px]">
        {/* Preview Area */}
        <div className="lg:col-span-2 bg-muted/30 rounded-3xl border border-border p-4 md:p-8 flex items-center justify-center overflow-hidden relative">
          <AnimatePresence mode="wait">
            {!isResponsive ?
            <motion.div
              key="mobile"
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }}
              className="w-full max-w-[375px] h-[600px] bg-background rounded-[2.5rem] border-8 border-foreground shadow-2xl overflow-hidden flex flex-col">
              
                <div className="bg-muted p-4 text-center font-semibold border-b border-border">
                  App Header
                </div>
                <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                  <div className="h-32 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-medium">
                    Hero Banner
                  </div>
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) =>
                  <div
                    key={i}
                    className="h-20 bg-card border border-border rounded-xl p-3 flex items-center gap-3">
                    
                        <div className="w-12 h-12 bg-muted rounded-lg" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 bg-muted rounded w-3/4" />
                          <div className="h-3 bg-muted rounded w-1/2" />
                        </div>
                      </div>
                  )}
                  </div>
                </div>
                <div className="h-16 bg-card border-t border-border flex justify-around items-center px-4">
                  {[1, 2, 3, 4].map((i) =>
                <div key={i} className="w-8 h-8 bg-muted rounded-full" />
                )}
                </div>
              </motion.div> :

            <motion.div
              key="responsive"
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }}
              className="w-full max-w-[800px] h-[500px] bg-background rounded-xl border border-border shadow-2xl overflow-hidden flex flex-col">
              
                <div className="bg-muted p-4 flex justify-between items-center border-b border-border">
                  <span className="font-semibold">App Header</span>
                  <div className="flex gap-4">
                    {[1, 2, 3, 4].map((i) =>
                  <div key={i} className="w-16 h-4 bg-background rounded" />
                  )}
                  </div>
                </div>
                <div className="flex-1 p-6 flex gap-6 overflow-hidden">
                  <div className="w-64 hidden md:flex flex-col gap-3">
                    <div className="h-8 bg-muted rounded w-full" />
                    <div className="h-8 bg-muted rounded w-full" />
                    <div className="h-8 bg-muted rounded w-full" />
                  </div>
                  <div className="flex-1 space-y-6 overflow-y-auto">
                    <div className="h-48 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-medium">
                      Hero Banner
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map((i) =>
                    <div
                      key={i}
                      className="h-32 bg-card border border-border rounded-xl p-4 flex flex-col gap-3">
                      
                          <div className="w-10 h-10 bg-muted rounded-lg" />
                          <div className="h-3 bg-muted rounded w-3/4" />
                          <div className="h-3 bg-muted rounded w-1/2" />
                        </div>
                    )}
                    </div>
                  </div>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>

        {/* Info Panel */}
        <div className="bg-card border border-border rounded-3xl p-6 flex flex-col">
          <h3 className="text-xl font-semibold mb-6">
            {isResponsive ? 'Responsive Design' : 'Mobile-First Design'}
          </h3>

          <div className="space-y-4 flex-1">
            {!isResponsive ?
            <>
                <p className="text-sm text-muted-foreground mb-4">
                  Starts with the smallest screen and scales up. Focuses on core
                  content and touch interactions first.
                </p>
                <ul className="space-y-3">
                  {[
                'Vertical scrolling priority',
                'Large touch targets (min 44px)',
                'Bottom navigation for reachability',
                'Simplified information architecture'].
                map((item, i) =>
                <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                    size={16}
                    className="text-green-500 mt-0.5 shrink-0" />
                  
                      <span>{item}</span>
                    </li>
                )}
                </ul>
              </> :

            <>
                <p className="text-sm text-muted-foreground mb-4">
                  Uses CSS media queries to adapt layout based on screen width.
                  Utilizes available space efficiently.
                </p>
                <ul className="space-y-3">
                  {[
                'Multi-column grid layouts',
                'Top/Side navigation bars',
                'Hover states available',
                'More visible content at once'].
                map((item, i) =>
                <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                    size={16}
                    className="text-blue-500 mt-0.5 shrink-0" />
                  
                      <span>{item}</span>
                    </li>
                )}
                </ul>
              </>
            }
          </div>
        </div>
      </div>
    </div>);

}