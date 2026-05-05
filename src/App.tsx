import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Demos } from './pages/Demos';
import { MobileVsResponsive } from './pages/MobileVsResponsive';
import { TouchVsGesture } from './pages/TouchVsGesture';
import { OfflineVsPWA } from './pages/OfflineVsPWA';
import { Settings } from './pages/Settings';
export function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="demos" element={<Demos />} />
            <Route
              path="demos/mobile-vs-responsive"
              element={<MobileVsResponsive />} />
            
            <Route path="demos/touch-vs-gesture" element={<TouchVsGesture />} />
            <Route path="demos/offline-vs-pwa" element={<OfflineVsPWA />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>);

}