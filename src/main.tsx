import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import './index.css'

// Comprehensive error handling and debugging
console.log('=== CRM APP STARTUP ===');
console.log('React version:', React.version);
console.log('main.tsx executing...');

// Global error handler
window.addEventListener('error', (event) => {
  console.error('Global error caught:', event.error);
  console.error('Error details:', {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno
  });
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

const rootElement = document.getElementById("root");
console.log('Root element found:', rootElement);

if (rootElement) {
  try {
    console.log('Creating React root...');
    const root = createRoot(rootElement);
    console.log('Rendering App component with ErrorBoundary...');
    
    root.render(
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    );
    console.log('App component rendered successfully');
  } catch (error) {
    console.error('Critical error rendering App component:', error);
    
    // Fallback UI
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red; background-color: #fee; border: 1px solid red; margin: 20px;">
        <h2>Critical Error:</h2>
        <pre>${error?.toString()}</pre>
        <p>Please check the console for more details.</p>
      </div>
    `;
  }
} else {
  console.error('Root element not found!');
  document.body.innerHTML = '<h1 style="color: red;">Root element not found!</h1>';
}
