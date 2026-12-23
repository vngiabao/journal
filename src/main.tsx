import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import '@fontsource/zen-maru-gothic/500.css';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';
import './styles.css';
import './crane/crane.css';
import './crane/painted.css';
import './crane/sakuga-keep';
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
// Installed on the Home Screen: cache the app for offline use, and ask the browser to keep this journal's data.
if(import.meta.env.PROD&&'serviceWorker' in navigator){Promise.all([import('virtual:pwa-register'),import('./sw-update')]).then(([{registerSW},{watchForUpdates}])=>registerSW({immediate:true,onRegisteredSW:watchForUpdates})).catch(()=>{});}
navigator.storage?.persist?.().catch(()=>{});
