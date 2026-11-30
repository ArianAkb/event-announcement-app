import React from 'react';
import ReactDOM from 'react-dom/client';

import './index.css';
import App from './App';
import { API_URL } from './util/api';

// Wake the free-tier backend while the user is on another page so the
// events list does not wait for a cold start.
if (!window.location.pathname.startsWith('/events')) {
  fetch(API_URL + '/events').catch(() => {});
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
