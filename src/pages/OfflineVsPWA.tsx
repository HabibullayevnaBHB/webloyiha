import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wifi,
  WifiOff,
  Download,
  CloudOff,
  CheckCircle2,
  AlertCircle,
  ArrowLeft } from
'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';
import { RippleButton } from '../components/RippleButton';
import { useNavigate } from 'react-router-dom';
export function OfflineVsPWA() {
  const navigate = useNavigate();
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const [actualOffline, setActualOffline] = useState(!navigator.onLine);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const isOffline = simulatedOffline || actualOffline;
  useEffect(() => {
    const handleOnline = () => setActualOffline(false);
    const handleOffline = () => setActualOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    // Listen for PWA install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    });
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  const handleInstall = async () => {
    if (!installPrompt) {
      alert(
        'App is already installed or your browser does not support PWA installation.'
      );
      return;
    }
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-full flex flex-col">
      <button
        onClick={() => navigate('/demos')}
        className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6 w-fit">
        
        <ArrowLeft size={16} /> Back to Demos
      </button>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Offline & PWA</h1>
          <p className="text-muted-foreground mt-2">
            Test network resilience and app installation capabilities.
          </p>
        </div>

        <div className="flex gap-4">
          <div
            className={`px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium border ${actualOffline ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-green-500/10 text-green-500 border-green-500/20'}`}>
            
            {actualOffline ? <WifiOff size={16} /> : <Wifi size={16} />}
            {actualOffline ? 'System Offline' : 'System Online'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Offline Simulation Panel */}
        <div className="bg-card border border-border rounded-3xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold">Offline Simulation</h3>
            <ToggleSwitch
              isOn={simulatedOffline}
              onToggle={() => setSimulatedOffline(!simulatedOffline)}
              label="Force Offline" />
            
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-background h-[300px] flex flex-col">
            {/* Mock App Header */}
            <div className="p-4 border-b border-border flex justify-between items-center bg-muted/30">
              <span className="font-semibold">Live Feed</span>
              {isOffline &&
              <span className="flex items-center gap-1 text-xs font-medium text-amber-500 bg-amber-500/10 px-2 py-1 rounded-full">
                  <CloudOff size={12} /> Cached Mode
                </span>
              }
            </div>

            {/* Mock Content */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 relative">
              {isOffline &&
              <motion.div
                initial={{
                  opacity: 0,
                  y: -10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                className="bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 p-3 rounded-xl text-sm flex items-start gap-2">
                
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <p>
                    You are viewing cached data. New updates will appear when
                    connection is restored.
                  </p>
                </motion.div>
              }

              {[1, 2, 3].map((i) =>
              <div
                key={i}
                className={`p-4 rounded-xl border border-border transition-opacity ${isOffline ? 'opacity-70 grayscale-[0.5]' : 'opacity-100'}`}>
                
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20" />
                    <div>
                      <div className="h-3 w-24 bg-muted rounded mb-1" />
                      <div className="h-2 w-16 bg-muted rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-muted rounded" />
                    <div className="h-2 w-4/5 bg-muted rounded" />
                  </div>
                </div>
              )}

              {/* Overlay when trying to perform online action while offline */}
              {isOffline &&
              <div className="absolute bottom-4 left-4 right-4">
                  <button className="w-full py-3 bg-muted text-muted-foreground rounded-xl font-medium cursor-not-allowed flex items-center justify-center gap-2">
                    <WifiOff size={18} /> Action disabled offline
                  </button>
                </div>
              }
              {!isOffline &&
              <div className="absolute bottom-4 left-4 right-4">
                  <button className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium shadow-lg hover:bg-primary/90 transition-colors">
                    Post Update
                  </button>
                </div>
              }
            </div>
          </div>
        </div>

        {/* PWA Features Panel */}
        <div className="bg-card border border-border rounded-3xl p-6 md:p-8 flex flex-col">
          <h3 className="text-xl font-semibold mb-6">Progressive Web App</h3>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
              <Download size={32} />
            </div>
            <h4 className="font-semibold text-lg mb-2">Install MIWA App</h4>
            <p className="text-sm text-muted-foreground mb-6">
              Install this demo on your home screen for a full-screen, app-like
              experience with offline support.
            </p>
            <RippleButton onClick={handleInstall} className="w-full sm:w-auto">
              Install App
            </RippleButton>
          </div>

          <div className="flex-1">
            <h4 className="font-medium mb-4">PWA Benefits</h4>
            <ul className="space-y-4">
              {[
              {
                title: 'Installable',
                desc: 'Adds to home screen without app store'
              },
              {
                title: 'Offline Capable',
                desc: 'Service workers cache core assets'
              },
              {
                title: 'Native Feel',
                desc: 'Hides browser UI, runs standalone'
              },
              {
                title: 'Background Sync',
                desc: 'Syncs data when connection returns'
              }].
              map((benefit, i) =>
              <li key={i} className="flex items-start gap-3">
                  <CheckCircle2
                  size={18}
                  className="text-green-500 mt-0.5 shrink-0" />
                
                  <div>
                    <p className="font-medium text-sm">{benefit.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {benefit.desc}
                    </p>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>);

}