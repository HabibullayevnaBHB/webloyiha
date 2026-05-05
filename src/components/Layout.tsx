import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { NetworkStatus } from './NetworkStatus';
export function Layout() {
  const location = useLocation();
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <NetworkStatus />
      <Sidebar />

      <main className="flex-1 relative overflow-y-auto overflow-x-hidden pb-16 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            transition={{
              duration: 0.3,
              ease: 'easeInOut'
            }}
            className="min-h-full w-full">
            
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />
    </div>);

}