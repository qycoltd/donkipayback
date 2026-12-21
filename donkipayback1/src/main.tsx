import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import NaverWcs from './components/NaverWcs.tsx';
import CouponsPage from './pages/CouponsPage.tsx';
import DrugstorePage from './pages/DrugstorePage.tsx';
import DepartmentPage from './pages/DepartmentPage.tsx';
import ElectronicsPage from './pages/ElectronicsPage.tsx';
import KakaoLandingPage from './pages/KakaoLandingPage.tsx';
import DonkiCopyPage from './pages/DonkiCopyPage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <NaverWcs />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/coupons" element={<CouponsPage />} />
        <Route path="/drugstore" element={<DrugstorePage />} />
        <Route path="/department" element={<DepartmentPage />} />
        <Route path="/electronics" element={<ElectronicsPage />} />
        <Route path="/kakao" element={<KakaoLandingPage />} />
        <Route path="/donki-copy" element={<DonkiCopyPage />} />
        <Route path="/donki-copy/" element={<DonkiCopyPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
