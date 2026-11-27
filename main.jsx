import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppShell from './air/AppShell';
import './styles.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppShell />
  </StrictMode>,
);
