import React from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from './context/AuthContext'; 
import { Provider } from 'react-redux';
import 'core-js';

import App from './App';
import store from './store';

createRoot(document.getElementById('root')).render(
  <AuthProvider> {/* ✅ Correct usage */}
    <Provider store={store}>
      <App />
    </Provider>
  </AuthProvider>
);
