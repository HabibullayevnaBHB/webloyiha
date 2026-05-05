import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, LayoutDashboard, Layers, Settings } from 'lucide-react';
const navItems = [
{
  path: '/',
  label: 'Home',
  icon: Home
},
{
  path: '/dashboard',
  label: 'Dashboard',
  icon: LayoutDashboard
},
{
  path: '/demos',
  label: 'Demos',
  icon: Layers
},
{
  path: '/settings',
  label: 'Settings',
  icon: Settings
}];

export function BottomNav() {
  const location = useLocation();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border flex items-center justify-around px-2 z-40 pb-safe">
      {navItems.map((item) => {
        const isActive =
        location.pathname === item.path ||
        item.path !== '/' && location.pathname.startsWith(item.path);
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`relative flex flex-col items-center justify-center w-16 h-full transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
            
            {isActive &&
            <motion.div
              layoutId="bottom-nav-active"
              className="absolute top-1 w-12 h-1 bg-primary rounded-full"
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }} />

            }
            <Icon size={20} className={`mb-1 ${isActive ? 'mt-1' : ''}`} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>);

      })}
    </nav>);

}