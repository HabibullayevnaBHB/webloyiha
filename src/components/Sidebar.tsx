import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, LayoutDashboard, Layers, Settings, Zap } from 'lucide-react';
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

export function Sidebar() {
  const location = useLocation();
  return (
    <aside className="hidden md:flex flex-col w-64 h-screen border-r border-border bg-card sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
          <Zap size={20} />
        </div>
        <span className="font-bold text-xl tracking-tight">MIWA</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive =
          location.pathname === item.path ||
          item.path !== '/' && location.pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}>
              
              {isActive &&
              <motion.div
                layoutId="sidebar-active"
                className="absolute inset-0 bg-primary/10 rounded-xl"
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30
                }} />

              }
              <Icon size={20} className="relative z-10" />
              <span className="relative z-10 font-medium">{item.label}</span>
            </NavLink>);

        })}
      </nav>

      <div className="p-6 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <span className="font-semibold text-sm">UX</span>
          </div>
          <div>
            <p className="text-sm font-medium">Demo User</p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>);

}