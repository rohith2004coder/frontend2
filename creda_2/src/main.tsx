import * as React from 'react';
import * as ReactDOM from 'react-dom/client';

import App from './App.tsx';
import './index.css';

// Find the root element in the HTML
const rootElement = document.getElementById('root');

// Ensure the root element exists before rendering the application
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
} else {
  console.error("Failed to find the root element with ID 'root'.");
}

