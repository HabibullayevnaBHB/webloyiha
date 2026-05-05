import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Moon,
  Sun,
  Globe,
  Bell,
  Shield,
  MonitorSmartphone,
  Check } from
'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';
import { useTheme } from '../components/ThemeProvider';
export function Settings() {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);
  const [language, setLanguage] = useState('English (US)');
  const sections = [
  {
    title: 'Appearance',
    icon: MonitorSmartphone,
    items: [
    {
      name: 'Dark Mode',
      desc: 'Adjust the visual theme of the application',
      action:
      <div className="flex bg-muted/50 p-1 rounded-xl border border-border/50">
              <button
          onClick={() => setTheme('light')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${theme === 'light' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
          
                <Sun
            size={16}
            className={theme === 'light' ? 'text-amber-500' : ''} />
          {' '}
                Light
              </button>
              <button
          onClick={() => setTheme('dark')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${theme === 'dark' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
          
                <Moon
            size={16}
            className={theme === 'dark' ? 'text-blue-400' : ''} />
          {' '}
                Dark
              </button>
            </div>

    }]

  },
  {
    title: 'Preferences',
    icon: Bell,
    items: [
    {
      name: 'Push Notifications',
      desc: 'Receive alerts for important activity',
      action:
      <ToggleSwitch
        isOn={notifications}
        onToggle={() => setNotifications(!notifications)} />


    },
    {
      name: 'Language',
      desc: 'Select your preferred language',
      action:
      <div className="relative">
              <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="appearance-none bg-muted/50 border border-border/50 text-sm rounded-xl px-4 py-2.5 pr-10 focus:ring-2 focus:ring-primary/50 outline-none font-medium transition-all hover:bg-muted">
          
                <option>English (US)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>Japanese</option>
              </select>
              <Globe
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        
            </div>

    }]

  },
  {
    title: 'Data & Privacy',
    icon: Shield,
    items: [
    {
      name: 'Data Saver Mode',
      desc: 'Reduce image quality and disable auto-play',
      action:
      <ToggleSwitch
        isOn={dataSaver}
        onToggle={() => setDataSaver(!dataSaver)} />


    }]

  }];

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <div className="relative h-48 rounded-3xl overflow-hidden mb-10 border border-border">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"
          alt="Abstract settings background"
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute bottom-6 left-6 md:left-10">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your app preferences and configurations.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {sections.map((section, index) =>
        <motion.div
          key={section.title}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.1,
            type: 'spring',
            stiffness: 300,
            damping: 30
          }}
          className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
          
            <div className="px-6 py-5 border-b border-border bg-muted/20 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <section.icon size={18} />
              </div>
              <h2 className="font-semibold text-lg">{section.title}</h2>
            </div>
            <div className="divide-y divide-border/50">
              {section.items.map((item, i) =>
            <div
              key={i}
              className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-muted/10 transition-colors">
              
                  <div>
                    <h3 className="font-medium text-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.desc}
                    </p>
                  </div>
                  <div className="shrink-0">{item.action}</div>
                </div>
            )}
            </div>
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 0.5
        }}
        className="mt-12 flex flex-col items-center justify-center text-sm text-muted-foreground bg-muted/30 py-6 rounded-2xl border border-border/50">
        
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3">
          <Check size={20} />
        </div>
        <p className="font-medium text-foreground">MIWA Demo App v1.0.0</p>
        <p className="mt-1">All settings are saved automatically</p>
      </motion.div>
    </div>);

}