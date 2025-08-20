import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shell from './layout/Shell';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SermonsPage from './pages/SermonsPage';
import MinistriesPage from './pages/MinistriesPage';
import ConnectPage from './pages/ConnectPage';
import NotFound from './pages/NotFound';
import ScrollToHash from './components/ScrollToHash';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Shell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sermons" element={<SermonsPage />} />
          <Route path="/ministries" element={<MinistriesPage />} />
          <Route path="/connect" element={<ConnectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </BrowserRouter>
  );
}