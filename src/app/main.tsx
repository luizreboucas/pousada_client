import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppProviders } from './providers';
import { createServices } from './services';
import { AppRoutes } from './routes';
import '../styles/prototype.css';
import '../styles/application.css';

const services = createServices();
createRoot(document.getElementById('root')!).render(
  <StrictMode><AppProviders services={services}><BrowserRouter><AppRoutes /></BrowserRouter></AppProviders></StrictMode>,
);
