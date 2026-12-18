import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');

if (container) {
  const hasPrerenderedContent =
    container.hasChildNodes() &&
    container.innerHTML.trim() !== '' &&
    !container.innerHTML.includes('<!--app-html-->');

  if (hasPrerenderedContent) {
    hydrateRoot(
      container,
      <StrictMode>
        <App />
      </StrictMode>
    );
  } else {
    createRoot(container).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }
}
