import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register offline-first service worker for 100% offline usage & Android PWA support
registerSW({immediate: true});

createRoot(document.getElementById('root')!).render(<App />);
