import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx';
import { ThemeProvider } from './components/ThemeProvider/ThemeProvider.tsx';
import { BrowserRouter, Routes, Route } from 'react-router';
import DetailedCountry from './components/SiteSections/DetailedCountry.tsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/country/:countryName" element={<DetailedCountry />} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
