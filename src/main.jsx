import { startLandingMarketing } from "./marketing/landing.js";
import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

startLandingMarketing();
